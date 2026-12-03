import { MAX_RECORD_SECONDS, RECORD_RATE } from './wav.js';

const worklets = new WeakMap();
const INITIAL_WAIT_SECONDS = 7;
const END_PAUSE_SECONDS = 1.45;

export function resampleSpeech(blocks, inputRate, maxSeconds = MAX_RECORD_SECONDS) {
  const source = new Float32Array(blocks.reduce((size, chunk) => size + chunk.length, 0));
  let offset = 0;
  for (const chunk of blocks) {
    source.set(chunk, offset);
    offset += chunk.length;
  }
  const ratio = inputRate / RECORD_RATE;
  const samples = Math.min(RECORD_RATE * maxSeconds, Math.floor(source.length / ratio));
  const pcm = new Float32Array(samples);
  for (let i = 0; i < samples; i++) {
    const start = Math.floor(i * ratio);
    const end = Math.max(start + 1, Math.floor((i + 1) * ratio));
    let total = 0;
    for (let j = start; j < end; j++) total += source[j] ?? 0;
    pcm[i] = Math.max(-1, Math.min(1, total / (end - start)));
  }
  return pcm;
}

export async function recordSpeech(context, signal, maxSeconds = MAX_RECORD_SECONDS) {
  if (!navigator.mediaDevices?.getUserMedia || !context?.audioWorklet || signal.aborted) {
    throw new Error('Microphone unavailable');
  }
  let worklet = worklets.get(context);
  if (!worklet) {
    worklet = context.audioWorklet.addModule(new URL('./voice-capture-processor.js', import.meta.url));
    worklets.set(context, worklet);
    worklet.catch(() => worklets.delete(context));
  }

  const stream = await navigator.mediaDevices.getUserMedia({
    audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true, autoGainControl: true }, video: false,
  });
  const stopTracks = () => stream.getTracks().forEach((track) => track.stop());
  let source, recorder, mute;
  try {
    await worklet;
    if (signal.aborted) throw new DOMException('Cancelled', 'AbortError');
    source = context.createMediaStreamSource(stream);
    recorder = new AudioWorkletNode(context, 'santa-microphone');
    mute = context.createGain();
    mute.gain.value = 0;
    source.connect(recorder).connect(mute).connect(context.destination);
  } catch (error) {
    stopTracks();
    source?.disconnect();
    recorder?.disconnect();
    mute?.disconnect();
    throw error;
  }

  const blocks = [];
  let samples = 0;
  let voiceRun = 0;
  let heardSpeech = false;
  let noiseFloor = .004;
  let lastVoice = 0;
  let ended = false;
  let resolveRecording;
  const result = new Promise((resolve) => { resolveRecording = resolve; });
  const timer = setTimeout(() => stop(), maxSeconds * 1000 + 100);
  const abort = () => stop(true);
  const trackEnded = () => stop(true);

  function stop(discard = false) {
    if (ended) return;
    ended = true;
    clearTimeout(timer);
    signal.removeEventListener('abort', abort);
    recorder.port.onmessage = null;
    recorder.port.close();
    stopTracks();
    source.disconnect();
    recorder.disconnect();
    mute.disconnect();
    resolveRecording(!discard && heardSpeech ? resampleSpeech(blocks, context.sampleRate, maxSeconds) : null);
    blocks.length = 0;
  }

  signal.addEventListener('abort', abort, { once: true });
  for (const track of stream.getAudioTracks()) track.addEventListener('ended', trackEnded, { once: true });
  recorder.port.onmessage = ({ data: block }) => {
    blocks.push(block);
    samples += block.length;
    let squareSum = 0;
    for (const sample of block) squareSum += sample * sample;
    const level = Math.sqrt(squareSum / block.length);
    if (level >= Math.max(.008, noiseFloor * 2.25)) {
      voiceRun += block.length;
      if (heardSpeech || voiceRun >= context.sampleRate * .095) {
        heardSpeech = true;
        lastVoice = samples;
      }
    } else {
      // A short tap or other isolated noise should not start the end-of-speech timer.
      voiceRun = Math.max(0, voiceRun - block.length);
      if (!heardSpeech) noiseFloor = .94 * noiseFloor + .06 * level;
    }
    const elapsed = samples / context.sampleRate;
    const quiet = (samples - lastVoice) / context.sampleRate;
    if (elapsed >= maxSeconds || (heardSpeech && quiet >= END_PAUSE_SECONDS) ||
        (!heardSpeech && elapsed >= INITIAL_WAIT_SECONDS)) stop();
  };
  if (signal.aborted) abort();
  return { result };
}
