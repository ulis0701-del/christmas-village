import { createOnlineRecognizer, initASRModule, OnlineRecognizerTypes } from './assets/voice-open-zh-v1/recognizer.js';
import { OPEN_CHAT_CAPTURE_SECONDS } from './open-chat-turn.js?v=7';
import { RECORD_RATE, trimInitialSilence } from './wav.js?v=7';

const directory = new URL('./assets/voice-open-zh-v1/', import.meta.url);
const modelFiles = ['model.onnx', 'tokens.txt'];
const trailingFrames = new Float32Array(RECORD_RATE / 2);
let recognizer;

async function prepare() {
  const module = await initASRModule();
  await Promise.all(modelFiles.map(async (name) => {
    const response = await fetch(new URL(name, directory), { mode: 'same-origin' });
    if (!response.ok) throw new Error('Speech recognition asset unavailable');
    module.FS_createDataFile('/', name, new Uint8Array(await response.arrayBuffer()), true, false, true);
  }));
  return createOnlineRecognizer(module, {
    type: OnlineRecognizerTypes.Zipformer2CTC,
    featConfig: { sampleRate: RECORD_RATE, featureDim: 80 },
    modelConfig: {
      zipformer2Ctc: { model: '/model.onnx' },
      tokens: '/tokens.txt', modelType: 'zipformer2_ctc', provider: 'cpu', numThreads: 1, debug: 0,
    },
    decodingMethod: 'greedy_search',
    enableEndpoint: 0,
  });
}

function recognize(samples) {
  const stream = recognizer.createStream();
  try {
    stream.acceptWaveform(RECORD_RATE, trimInitialSilence(samples));
    stream.acceptWaveform(RECORD_RATE, trailingFrames);
    stream.inputFinished();
    while (recognizer.isReady(stream)) recognizer.decode(stream);
    return recognizer.getResult(stream).text ?? '';
  } finally {
    stream.free();
  }
}

self.onmessage = async ({ data }) => {
  try {
    if (data.type === 'prepare') {
      recognizer ??= await prepare();
      self.postMessage({ ok: true });
    } else if (data.type === 'detect' && recognizer && data.samples instanceof Float32Array &&
        data.samples.length > 0 && data.samples.length <= RECORD_RATE * OPEN_CHAT_CAPTURE_SECONDS) {
      self.postMessage({ ok: true, text: recognize(data.samples) });
    } else {
      self.postMessage({ ok: false });
    }
  } catch {
    self.postMessage({ ok: false });
  }
};
