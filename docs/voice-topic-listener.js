import { heardTopic } from './voice-keywords.js?v=6';

function createListener(url, loadTimeout, decodeTimeout, result) {
  const worker = new Worker(url, { type: 'module' });
  let pending = null;
  let disposed = false;

  function dispose() {
    if (disposed) return;
    disposed = true;
    worker.terminate();
    pending?.reject(new Error('Local voice recognition unavailable'));
  }

  function request(data, timeout, transfer = []) {
    if (disposed || pending) return Promise.reject(new Error('Local voice recognition unavailable'));
    const timer = setTimeout(dispose, timeout);
    return new Promise((resolve, reject) => {
      pending = { resolve, reject };
      try { worker.postMessage(data, transfer); }
      catch (error) { reject(error); }
    }).finally(() => {
      clearTimeout(timer);
      pending = null;
    });
  }

  worker.onmessage = ({ data }) => {
    if (data.ok) pending?.resolve(data);
    else dispose();
  };
  worker.onerror = worker.onmessageerror = dispose;

  return {
    ready: request({ type: 'prepare' }, loadTimeout),
    async listen(samples, recent) {
      const data = await request({ type: 'detect', samples }, decodeTimeout, [samples.buffer]);
      return result(data, recent);
    },
    dispose,
  };
}

export function createTopicListener() {
  return createListener(new URL('./voice-topic-worker.js?v=7', import.meta.url), 45_000, 9_000,
    (data, recent) => heardTopic(data.labels, recent));
}

export function createQuestionListener() {
  return createListener(new URL('./voice-open-worker.js?v=7', import.meta.url), 80_000, 18_000,
    (data) => data.text);
}
