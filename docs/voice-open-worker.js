import { createOnlineRecognizer, initASRModule, OnlineRecognizerTypes } from './assets/voice-open-zh-v1/recognizer.js';
import { OPEN_CHAT_CAPTURE_SECONDS } from './open-chat-turn.js?v=8';
import { RECORD_RATE } from './wav.js?v=7';

const directory = new URL('./assets/voice-open-zh-v1/', import.meta.url);
const modelFiles = ['model.onnx', 'tokens.txt'];
const trailingFrames = new Float32Array(RECORD_RATE / 2);
let recognizer;
let stream;
let received = 0;
let draft = '';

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

function reset() {
  stream?.free();
  stream = undefined;
  received = 0;
  draft = '';
}

function append(samples) {
  if (!recognizer || !(samples instanceof Float32Array) || samples.length === 0 ||
      received + samples.length > RECORD_RATE * OPEN_CHAT_CAPTURE_SECONDS) throw new Error('Invalid local audio');
  stream ??= recognizer.createStream();
  stream.acceptWaveform(RECORD_RATE, samples);
  received += samples.length;
}

function decode() {
  while (recognizer.isReady(stream)) recognizer.decode(stream);
  return recognizer.getResult(stream).text ?? '';
}

function finish() {
  if (!stream) return '';
  try {
    stream.acceptWaveform(RECORD_RATE, trailingFrames);
    stream.inputFinished();
    return decode();
  } finally {
    reset();
  }
}

self.onmessage = async ({ data }) => {
  try {
    if (data.type === 'prepare') {
      recognizer ??= await prepare();
      self.postMessage({ ok: true });
    } else if (data.type === 'reset') {
      reset();
    } else if (data.type === 'append') {
      append(data.samples);
      if (!recognizer.isReady(stream)) return;
      const next = decode();
      if (next !== draft) {
        draft = next;
        self.postMessage({ draft, utterance: data.utterance });
      }
    } else if (data.type === 'finish') {
      self.postMessage({ ok: true, text: finish() });
    } else if (data.type === 'detect') {
      reset();
      append(data.samples);
      self.postMessage({ ok: true, text: finish() });
    } else {
      self.postMessage({ ok: false });
    }
  } catch {
    reset();
    self.postMessage({ ok: false });
  }
};
