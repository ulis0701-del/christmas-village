import { MAX_RECORD_SECONDS, RECORD_RATE, trimInitialSilence } from './wav.js?v=8';

const worklets = new WeakMap();
const INITIAL_WAIT_SECONDS = 7;
const END_PAUSE_SECONDS = 1.12;
const QUESTION_PAUSE_SECONDS = .76;
const LEAD_IN_SECONDS = .64;
const STREAM_BATCH_SECONDS = .12;

export function createSpeechResampler(inputRate) {
  const ratio = inputRate / RECORD_RATE;
  let remainder = new Float32Array(0);
  let sourceStart = 0;
  let emitted = 0;

  return (blocks) => {
    const length = blocks.reduce((size, chunk) => size + chunk.length, remainder.length);
    const source = new Float32Array(length);
    source.set(remainder);
    let offset = remainder.length;
    for (const chunk of blocks) {
      source.set(chunk, offset);
      offset += chunk.length;
    }
    const limit = Math.floor((sourceStart + length) / ratio);
    const pcm = new Float32Array(limit - emitted);
    for (let i = emitted; i < limit; i++) {
      const start = Math.floor(i * ratio) - sourceStart;
      const end = Math.max(start + 1, Math.floor((i + 1) * ratio) - sourceStart);
      let total = 0;
      for (let j = start; j < end; j++) total += source[j];
      pcm[i - emitted] = Math.max(-1, Math.min(1, total / (end - start)));
    }
    emitted = limit;
    const consumed = Math.floor(emitted * ratio) - sourceStart;
    remainder = source.slice(consumed);
    sourceStart += consumed;
    return pcm;
  };
}

export function resampleSpeech(blocks, inputRate, maxSeconds = MAX_RECORD_SECONDS) {
  return createSpeechResampler(inputRate)(blocks).subarray(0, RECORD_RATE * maxSeconds);
}

export function createSpeechWindow(rate, maxSeconds, questionComplete = () => false) {
  const calibrationFrames = .16 * rate;
  let frames = 0;
  let firstVoice = -1;
  let lastVoice = 0;
  let voiceRun = 0;
  let noiseFloor = .0015;
  let startupLow = Infinity;
  let startupHigh = 0;

  return {
    quietSpeechLevel: () => Math.max(.0022, noiseFloor * 1.3),
    push(block) {
      let sum = 0;
      let squares = 0;
      for (const sample of block) {
        sum += sample;
        squares += sample * sample;
      }
      const level = Math.sqrt(Math.max(0, squares / block.length - (sum / block.length) ** 2));
      if (frames < calibrationFrames) {
        startupLow = Math.min(startupLow, level);
        startupHigh = Math.max(startupHigh, level);
        if (frames + block.length >= calibrationFrames && startupLow >= startupHigh * .72 && startupLow <= .012) {
          noiseFloor = startupLow;
          voiceRun = 0;
        }
      }
      frames += block.length;

      const threshold = firstVoice < 0 ? Math.max(.0034, noiseFloor * 1.9) : Math.max(.0026, noiseFloor * 1.45);
      if (level >= threshold) {
        voiceRun += block.length;
        if (firstVoice < 0 && frames >= calibrationFrames && voiceRun >= .075 * rate) firstVoice = frames - voiceRun;
        if (firstVoice >= 0) lastVoice = frames;
      } else {
        voiceRun = 0;
        noiseFloor = .94 * noiseFloor + .06 * level;
      }

      const heard = firstVoice >= 0;
      const pause = heard && questionComplete() ? QUESTION_PAUSE_SECONDS : END_PAUSE_SECONDS;
      const done = heard ? (frames - lastVoice) >= pause * rate || (frames - firstVoice) >= maxSeconds * rate
        : frames >= INITIAL_WAIT_SECONDS * rate;
      return { heard, done };
    },
  };
}

export async function recordSpeech(context, signal, maxSeconds = MAX_RECORD_SECONDS, { onSamples, questionComplete } = {}) {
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

  const inputRate = context.sampleRate;
  const speech = createSpeechWindow(inputRate, maxSeconds, questionComplete);
  const resample = onSamples && createSpeechResampler(inputRate);
  const blocks = [];
  let buffered = 0;
  let emitted = 0;
  let heardSpeech = false;
  let ended = false;
  let resolveRecording;
  const result = new Promise((resolve) => { resolveRecording = resolve; });
  let timer = setTimeout(() => stop(), INITIAL_WAIT_SECONDS * 1000 + 300);
  const abort = () => stop(true);

  function flush() {
    let pcm = resample(blocks);
    if (!emitted) pcm = trimInitialSilence(pcm, { minRms: speech.quietSpeechLevel(), leadInSeconds: .2 });
    pcm = pcm.subarray(0, RECORD_RATE * maxSeconds - emitted);
    buffered = 0;
    blocks.length = 0;
    emitted += pcm.length;
    if (pcm.length) onSamples(pcm);
  }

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
    if (!discard && heardSpeech) {
      if (onSamples) flush();
      resolveRecording(onSamples ? true : resampleSpeech(blocks, inputRate, maxSeconds));
    } else {
      resolveRecording(null);
    }
    blocks.length = 0;
  }

  signal.addEventListener('abort', abort, { once: true });
  for (const track of stream.getAudioTracks()) track.addEventListener('ended', abort, { once: true });
  recorder.port.onmessage = ({ data: block }) => {
    const { heard, done } = speech.push(block);
    if (heard && !heardSpeech) {
      heardSpeech = true;
      clearTimeout(timer);
      timer = setTimeout(() => stop(), maxSeconds * 1000 + 300);
    }
    blocks.push(block);
    buffered += block.length;
    // Preserve the beginning of quiet syllables before the microphone gate opens.
    if (!heardSpeech && buffered - blocks[0].length >= inputRate * LEAD_IN_SECONDS) {
      buffered -= blocks.shift().length;
    }
    if (onSamples && heardSpeech && buffered >= inputRate * STREAM_BATCH_SECONDS) flush();
    if (done || emitted >= RECORD_RATE * maxSeconds) stop();
  };
  if (signal.aborted) abort();
  return { result };
}
