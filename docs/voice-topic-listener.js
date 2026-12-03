import { heardTopic } from './voice-keywords.js?v=5';

export function createTopicListener() {
  const worker = new Worker(new URL('./voice-topic-worker.js?v=5', import.meta.url), { type: 'module' });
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
    ready: request({ type: 'prepare' }, 45_000),
    async listen(samples, recent) {
      const { labels } = await request({ type: 'detect', samples }, 9_000, [samples.buffer]);
      return heardTopic(labels, recent);
    },
    dispose,
  };
}
