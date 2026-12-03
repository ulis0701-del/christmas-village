import { createKeywordSpotter, initKWSModule, loadData } from './assets/voice-topics-v1/recognizer.js';
import { KEYWORDS } from './voice-keywords.js?v=6';
import { MAX_RECORD_SECONDS, RECORD_RATE } from './wav.js';

const modelDirectory = new URL('./assets/voice-topics-v1/', import.meta.url);
const frameSamples = RECORD_RATE / 100;
const leadInSamples = RECORD_RATE * .15;
const onsetEnergy = frameSamples * .009 ** 2;

async function asset(name) {
  const response = await fetch(new URL(name, modelDirectory), { mode: 'same-origin' });
  if (!response.ok) throw new Error('Recognizer asset unavailable');
  return response;
}

async function prepare() {
  const [module, data, metadata] = await Promise.all([
    initKWSModule(),
    asset('preload.data').then((response) => response.arrayBuffer()),
    asset('preload.json').then((response) => response.json()),
  ]);
  loadData({ module, data, metadata });
  return createKeywordSpotter(module, {
    keywords: KEYWORDS,
    // Keep short question words in the search when they run into the preceding noun.
    maxActivePaths: 8,
    model: { encoder: '/encoder.onnx', decoder: '/decoder.onnx', joiner: '/joiner.onnx', tokens: '/tokens.txt' },
  });
}

function trimInitialSilence(samples) {
  // Start decoding near the voice onset while retaining soft sounds at the start.
  for (let start = 0; start + frameSamples <= samples.length; start += frameSamples) {
    let energy = 0;
    for (let i = start; i < start + frameSamples; i++) energy += samples[i] * samples[i];
    if (energy > onsetEnergy) return samples.subarray(Math.max(0, start - leadInSamples));
  }
  return samples;
}

let spotter;
self.onmessage = async ({ data }) => {
  try {
    if (data.type === 'prepare') {
      spotter ??= await prepare();
      self.postMessage({ ok: true });
    } else if (data.type === 'detect' && spotter && data.samples instanceof Float32Array &&
        data.samples.length <= RECORD_RATE * MAX_RECORD_SECONDS) {
      const speech = trimInitialSilence(data.samples);
      // The decoder needs trailing frames to finalize the last keyword.
      const padded = new Float32Array(speech.length + RECORD_RATE);
      padded.set(speech);
      spotter.reset();
      const labels = spotter.processAudio(padded, RECORD_RATE).map(({ label }) => label);
      self.postMessage({ ok: true, labels });
    } else {
      self.postMessage({ ok: false });
    }
  } catch {
    self.postMessage({ ok: false });
  }
};
