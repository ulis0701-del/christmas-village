import { MAX_RECORD_SECONDS, RECORD_RATE } from './wav.js?v=8';

const worklets = new WeakMap();
const MICROPHONE_READY_TIMEOUT_MS = 2_200;
const MIN_INPUT_LEVEL = .0002;
const INITIAL_WAIT_SECONDS = 7;
const END_PAUSE_SECONDS = { short: .52, question: .92, ordinary: .98, continuation: 2.3 };
const OPENING_PAUSE_SECONDS = 1.28;
const LEAD_IN_SECONDS = .88;
const STARTUP_LEAD_IN_SECONDS = .22;
const CLOUD_TAIL_SECONDS = .3;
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

function inputLevel(block) {
  let sum = 0;
  let squares = 0;
  for (const sample of block) {
    sum += sample;
    squares += sample * sample;
  }
  return Math.sqrt(Math.max(0, squares / block.length - (sum / block.length) ** 2));
}

function warmMicrophone(rate) {
  let frames = 0;
  let firstSignal;
  const recent = [];
  return (block) => {
    const level = inputLevel(block);
    if (level >= MIN_INPUT_LEVEL) firstSignal ??= frames;
    frames += block.length;
    recent.push({ frame: frames, level });
    while (recent[0].frame <= frames - .24 * rate) recent.shift();
    // Chrome may begin with zeros followed by a rise and fall in microphone gain.
    if (frames < 1.2 * rate && (firstSignal === undefined || frames - firstSignal < .76 * rate)) return;
    const levels = recent.map((entry) => entry.level).sort((a, b) => a - b);
    return Math.min(.018, levels[Math.floor(levels.length * .35)]);
  };
}

export function createSpeechWindow(rate, maxSeconds, speechEnding = () => 'ordinary', {
  initialNoiseFloor = 0, allowOpeningPause = false,
} = {}) {
  const calibrationFrames = .16 * rate;
  const backgroundFrames = .32 * rate;
  let frames = 0;
  let firstVoice = -1;
  let lastVoice = 0;
  let voiceRun = 0;
  let noiseFloor = Math.max(.0015, initialNoiseFloor);
  let startupFrames = 0;
  let startupLow = Infinity;
  let startupHigh = 0;
  let calibrated = initialNoiseFloor >= MIN_INPUT_LEVEL;
  let voicePeak = 0;
  let background;

  return {
    get trailingSeconds() { return (frames - lastVoice) / rate; },
    push(block) {
      const level = inputLevel(block);
      frames += block.length;
      if (!calibrated) {
        // A quiet device may not provide enough sound to set a floor during startup.
        if (level >= MIN_INPUT_LEVEL) {
          startupFrames += block.length;
          startupLow = Math.min(startupLow, level);
          startupHigh = Math.max(startupHigh, level);
        }
        calibrated = startupFrames >= calibrationFrames;
        if (calibrated && startupLow >= startupHigh * .64 && startupLow <= .012) {
          noiseFloor = Math.max(noiseFloor, startupLow);
          voiceRun = 0;
        }
      }

      if (firstVoice >= 0 && level >= .003 && level <= Math.min(.012, voicePeak * .28)) {
        // Learn a sustained, low band below the speaker's peaks even when it
        // sits above the initial gate. A single weak syllable cannot set it.
        background ??= { from: frames - block.length, low: level, high: level, energy: 0 };
        background.low = Math.min(background.low, level);
        background.high = Math.max(background.high, level);
        background.energy += level * block.length;
        const span = frames - background.from;
        if (span >= backgroundFrames) {
          const average = background.energy / span;
          if (average > noiseFloor && background.high <= background.low * 2.4) {
            noiseFloor = average;
            if (background.high < noiseFloor * 1.7) lastVoice = Math.min(lastVoice, background.from);
          }
          background = undefined;
        }
      } else {
        background = undefined;
      }

      const threshold = firstVoice < 0 ? Math.max(.0034, noiseFloor * 1.9) : Math.max(.0026, noiseFloor * 1.7);
      if (level >= threshold) {
        voiceRun += block.length;
        if (firstVoice < 0 && calibrated && voiceRun >= .12 * rate) firstVoice = frames - voiceRun;
        if (firstVoice >= 0) {
          lastVoice = frames;
          voicePeak = Math.max(voicePeak, level);
        }
      } else {
        voiceRun = 0;
        noiseFloor = .94 * noiseFloor + .06 * level;
      }

      const heard = firstVoice >= 0;
      const quietFrames = frames - lastVoice;
      let pause = END_PAUSE_SECONDS.ordinary;
      if (heard && quietFrames >= END_PAUSE_SECONDS.short * rate) {
        const ending = speechEnding();
        const voicedFrames = lastVoice - firstVoice;
        pause = END_PAUSE_SECONDS[ending] ?? pause;
        if (ending === 'question' && voicedFrames >= 3.2 * rate) pause = .78;
        if (allowOpeningPause && ending !== 'short' && voicedFrames < 2.0 * rate) {
          pause = Math.max(pause, OPENING_PAUSE_SECONDS);
        }
      }
      const done = heard ? quietFrames >= pause * rate || (frames - firstVoice) >= maxSeconds * rate
        : frames >= INITIAL_WAIT_SECONDS * rate;
      return { heard, done };
    },
  };
}

function waitWhileActive(promise, signal) {
  let cancel;
  const stopped = new Promise((_, reject) => {
    cancel = () => reject(new DOMException('Cancelled', 'AbortError'));
    if (signal.aborted) cancel();
    else signal.addEventListener('abort', cancel, { once: true });
  });
  return Promise.race([stopped, promise]).finally(() => signal.removeEventListener('abort', cancel));
}

export async function recordSpeech(context, signal, maxSeconds = MAX_RECORD_SECONDS, {
  onSamples, speechEnding, keepSamples = false, allowOpeningPause = false,
} = {}) {
  if (!navigator.mediaDevices?.getUserMedia || !context?.audioWorklet || signal.aborted) {
    throw new Error('Microphone unavailable');
  }
  let worklet = worklets.get(context);
  if (!worklet) {
    worklet = context.audioWorklet.addModule(new URL('./voice-capture-processor.js', import.meta.url));
    worklets.set(context, worklet);
    worklet.catch(() => worklets.delete(context));
  }

  let stream, audioTracks, source, recorder, mute;
  const stopTracks = () => stream?.getTracks().forEach((track) => track.stop());
  try {
    await waitWhileActive(worklet, signal);
    if (signal.aborted) throw new DOMException('Cancelled', 'AbortError');
    const permission = navigator.mediaDevices.getUserMedia({
      audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true, autoGainControl: true }, video: false,
    }).then((opened) => {
      // The permission prompt can resolve after the caller has left the room.
      if (signal.aborted) opened.getTracks().forEach((track) => track.stop());
      else stream = opened;
    });
    await waitWhileActive(permission, signal);
    if (signal.aborted) throw new DOMException('Cancelled', 'AbortError');
    audioTracks = stream.getAudioTracks().filter((track) => track.readyState === 'live');
    if (!audioTracks.length) throw new Error('microphone_lost');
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
  const warmup = warmMicrophone(inputRate);
  let speech;
  const resample = (onSamples || keepSamples) && createSpeechResampler(inputRate);
  const retained = keepSamples ? new Float32Array(RECORD_RATE * maxSeconds) : null;
  const blocks = [];
  let buffered = 0;
  let emitted = 0;
  let heardSpeech = false;
  let ended = false;
  let resolveInput;
  let resolveRecording;
  const inputReady = new Promise((resolve) => { resolveInput = resolve; });
  const result = new Promise((resolve) => { resolveRecording = resolve; });
  let timer = setTimeout(() => stop(true), MICROPHONE_READY_TIMEOUT_MS);
  const abort = () => stop(true);

  function flush() {
    const pcm = resample(blocks).subarray(0, RECORD_RATE * maxSeconds - emitted);
    buffered = 0;
    blocks.length = 0;
    retained?.set(pcm, emitted);
    emitted += pcm.length;
    if (pcm.length) onSamples?.(pcm);
  }

  function stop(discard = false) {
    if (ended) return;
    ended = true;
    resolveInput(false);
    clearTimeout(timer);
    signal.removeEventListener('abort', abort);
    for (const track of audioTracks) track.removeEventListener('ended', abort);
    recorder.port.onmessage = null;
    recorder.port.close();
    stopTracks();
    source.disconnect();
    recorder.disconnect();
    mute.disconnect();
    if (!discard && heardSpeech) {
      if (resample) flush();
      const extraTail = Math.round(RECORD_RATE * Math.max(0, speech.trailingSeconds - CLOUD_TAIL_SECONDS));
      resolveRecording(retained ? retained.subarray(0, Math.max(0, emitted - extraTail)) :
        onSamples ? true : resampleSpeech(blocks, inputRate, maxSeconds));
    } else {
      resolveRecording(null);
    }
    blocks.length = 0;
  }

  signal.addEventListener('abort', abort, { once: true });
  for (const track of audioTracks) track.addEventListener('ended', abort, { once: true });
  recorder.port.onmessage = ({ data: block }) => {
    blocks.push(block);
    buffered += block.length;
    if (!speech) {
      const initialNoiseFloor = warmup(block);
      // Keep the sound at the listening cue, but do not use startup to start a turn.
      if (buffered - blocks[0].length >= inputRate * STARTUP_LEAD_IN_SECONDS) buffered -= blocks.shift().length;
      if (initialNoiseFloor === undefined) return;
      speech = createSpeechWindow(inputRate, maxSeconds, speechEnding, { initialNoiseFloor, allowOpeningPause });
      clearTimeout(timer);
      timer = setTimeout(() => stop(), INITIAL_WAIT_SECONDS * 1000 + 300);
      resolveInput(true);
      return;
    }
    const { heard, done } = speech.push(block);
    if (heard && !heardSpeech) {
      heardSpeech = true;
      clearTimeout(timer);
      timer = setTimeout(() => stop(), maxSeconds * 1000 + 300);
    }
    // Preserve the beginning of quiet syllables before the microphone gate opens.
    if (!heardSpeech && buffered - blocks[0].length >= inputRate * LEAD_IN_SECONDS) {
      buffered -= blocks.shift().length;
    }
    if (resample && heardSpeech && buffered >= inputRate * STREAM_BATCH_SECONDS) flush();
    if (done || emitted >= RECORD_RATE * maxSeconds) stop();
  };
  if (signal.aborted) abort();
  // Report listening only after the audio graph has processed its startup frames.
  const ready = await inputReady;
  signal.throwIfAborted();
  if (!ready) throw new Error('microphone_lost');
  return { result };
}
