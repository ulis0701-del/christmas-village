import { MAX_RECORD_SECONDS, RECORD_RATE, toBase64, wavFromPcm } from './wav.js';

const worklets = new WeakMap();

export function encodeSpeech(blocks, inputRate) {
  const source = new Float32Array(blocks.reduce((size, chunk) => size + chunk.length, 0));
  let offset = 0;
  for (const chunk of blocks) {
    source.set(chunk, offset);
    offset += chunk.length;
  }
  const ratio = inputRate / RECORD_RATE;
  const samples = Math.min(RECORD_RATE * MAX_RECORD_SECONDS, Math.floor(source.length / ratio));
  const pcm = new Uint8Array(samples * 2);
  const view = new DataView(pcm.buffer);
  for (let i = 0; i < samples; i++) {
    const start = Math.floor(i * ratio);
    const end = Math.max(start + 1, Math.floor((i + 1) * ratio));
    let total = 0;
    for (let j = start; j < end; j++) total += source[j] ?? 0;
    view.setInt16(i * 2, Math.round(Math.max(-1, Math.min(1, total / (end - start))) * 32767), true);
  }
  return toBase64(wavFromPcm(pcm, RECORD_RATE));
}

export async function recordSpeech(context, signal) {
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
    audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true }, video: false,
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
  let speechSamples = 0;
  let lastVoice = 0;
  let ended = false;
  let resolveRecording;
  const result = new Promise((resolve) => { resolveRecording = resolve; });
  const timer = setTimeout(() => stop(), MAX_RECORD_SECONDS * 1000 + 100);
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
    const heard = !discard && speechSamples >= context.sampleRate * .09;
    resolveRecording(heard ? encodeSpeech(blocks, context.sampleRate) : null);
  }

  signal.addEventListener('abort', abort, { once: true });
  for (const track of stream.getAudioTracks()) track.addEventListener('ended', trackEnded, { once: true });
  recorder.port.onmessage = ({ data: block }) => {
    blocks.push(block);
    samples += block.length;
    let squareSum = 0;
    for (const sample of block) squareSum += sample * sample;
    if (Math.sqrt(squareSum / block.length) >= .017) {
      speechSamples += block.length;
      lastVoice = samples;
    }
    const elapsed = samples / context.sampleRate;
    const quiet = (samples - lastVoice) / context.sampleRate;
    if (elapsed >= MAX_RECORD_SECONDS || (speechSamples >= context.sampleRate * .09 && quiet >= 1.05) ||
        (speechSamples < context.sampleRate * .09 && elapsed >= 4.5)) stop();
  };
  if (signal.aborted) abort();
  return { result, stop };
}
