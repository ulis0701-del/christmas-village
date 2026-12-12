import { heardTopic } from './voice-keywords.js?v=6';
import { speechEnding } from './voice-context.js?v=5';
export { speechEnding, hasUsableVoiceText } from './voice-context.js?v=5';

export function repairStoryWords(text) {
  return text.replace(/小[莱來来]姆/gu, '小萊姆')
    .replace(/[聖圣][誕诞旦]老公公/gu, '聖誕老公公')
    .replace(/[迷糜]鹿/gu, '麋鹿')
    .replace(/[馴驯]路(?=(?:在)?[冬夏](?:天|季)(?:都|通常|[會会])?(?:吃|[換换]毛))/gu, '馴鹿')
    .replace(/迷路鹿(?=(?:在)?[冬夏](?:天|季)(?:[會会]|要)?[換换]毛)/gu, '麋鹿')
    .replace(/迷路(?=[們们]|的鹿角|[會会]拉雪橇|在[冬夏](?:天|季)(?:都|通常)?吃)/gu, '麋鹿')
    .replace(/有[積积]份(?=[禮礼]物)/gu, '有幾份');
}

export function hasQuestionEnding(draft) {
  const ending = speechEnding(draft);
  return ending === 'short' || ending === 'question';
}

export function hasContinuationEnding(draft) {
  return speechEnding(draft) === 'continuation';
}

function createListener(url, loadTimeout, decodeTimeout, result, streaming = false) {
  const worker = new Worker(url, { type: 'module' });
  let pending = null;
  let disposed = false;
  let prepared = false;
  let draft = '';
  let utterance = 0;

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
    if (typeof data.draft === 'string') {
      if (data.utterance === utterance) draft = data.draft;
    } else if (data.ok) pending?.resolve(data);
    else dispose();
  };
  worker.onerror = worker.onmessageerror = dispose;

  const listener = {
    ready: request({ type: 'prepare' }, loadTimeout).then(() => { prepared = true; }),
    get prepared() { return prepared && !disposed; },
    async listen(samples, recent) {
      const data = await request({ type: 'detect', samples }, decodeTimeout, [samples.buffer]);
      return result(data, recent);
    },
    dispose,
  };
  if (!streaming) return listener;

  function send(data, transfer) {
    if (disposed) return;
    try { worker.postMessage(data, transfer); }
    catch { dispose(); }
  }

  return {
    ...listener,
    get prepared() { return listener.prepared; },
    append(samples) { send({ type: 'append', samples, utterance }, [samples.buffer]); },
    ending() { return draft ? speechEnding(draft) : 'pending'; },
    async finish() { return result(await request({ type: 'finish' }, decodeTimeout)); },
    reset() {
      draft = '';
      utterance++;
      send({ type: 'reset' }, []);
    },
  };
}

export function createTopicListener() {
  return createListener(new URL('./voice-topic-worker.js?v=7', import.meta.url), 45_000, 9_000,
    (data, recent) => heardTopic(data.labels, recent));
}

export function createQuestionListener() {
  return createListener(new URL('./voice-open-worker.js?v=8', import.meta.url), 80_000, 18_000,
    (data) => repairStoryWords(data.text), true);
}
