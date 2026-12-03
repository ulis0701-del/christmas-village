import { createKeywordSpotter, initKWSModule, loadData } from './assets/voice-topics-v1/recognizer.js';
import { KEYWORDS } from './voice-keywords.js?v=5';
import { MAX_RECORD_SECONDS, RECORD_RATE } from './wav.js';

const modelDirectory = new URL('./assets/voice-topics-v1/', import.meta.url);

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
    maxActivePaths: 6,
    model: { encoder: '/encoder.onnx', decoder: '/decoder.onnx', joiner: '/joiner.onnx', tokens: '/tokens.txt' },
  });
}

let spotter;
self.onmessage = async ({ data }) => {
  try {
    if (data.type === 'prepare') {
      spotter ??= await prepare();
      self.postMessage({ ok: true });
    } else if (data.type === 'detect' && spotter && data.samples instanceof Float32Array &&
        data.samples.length <= RECORD_RATE * MAX_RECORD_SECONDS) {
      // The decoder needs trailing frames to finalize the last keyword.
      const padded = new Float32Array(data.samples.length + RECORD_RATE);
      padded.set(data.samples);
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
