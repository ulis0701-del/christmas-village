import { heardTopic } from './voice-keywords.js?v=6';

const conversationalOpener = /^(?:(?:[聖圣][誕诞])?老公公|[爺爷]{2})?[，、,\s]*(?:[請请][問问])?你(?:知道|[聽听][過过]|猜得到)[嗎吗呢]$/u;
const continuationEnding = /(?:想(?:要)?(?:[請请])?[問问](?:一下|一[個个][問问][題题])?|不[對对]|[應应][該该][說说]|我的意思是)$/u;
const shortFollowUp = /^(?:那[，、,]?)?(?:[為为][什甚][麼么麽]|[幾几][隻只])[呢呀啊]$/u;

export function repairStoryWords(text) {
  return text.replace(/小[莱來来]姆/gu, '小萊姆')
    .replace(/[聖圣][誕诞旦]老公公/gu, '聖誕老公公')
    .replace(/[迷糜]鹿/gu, '麋鹿')
    .replace(/迷路鹿(?=(?:在)?[冬夏](?:天|季)(?:[會会]|要)?[換换]毛)/gu, '麋鹿')
    .replace(/迷路(?=[們们]|的鹿角|[會会]拉雪橇|在[冬夏](?:天|季)(?:都|通常)?吃)/gu, '麋鹿');
}

export function hasQuestionEnding(draft) {
  const line = draft.trim().replace(/[。？！!?]+$/u, '');
  if (shortFollowUp.test(line)) return true;
  return line.length >= 5 && !conversationalOpener.test(line) &&
    /(?:[嗎吗呢]|[吃喝](?:什|甚)[麼么麽]|怎[麼么麽][辦办]|哪[裡里]|[誰谁]來)$/u.test(line);
}

export function hasContinuationEnding(draft) {
  const line = draft.trim().replace(/[，、,。？！!?…]+$/u, '');
  return conversationalOpener.test(line) || continuationEnding.test(line);
}

function createListener(url, loadTimeout, decodeTimeout, result, streaming = false) {
  const worker = new Worker(url, { type: 'module' });
  let pending = null;
  let disposed = false;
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
    ready: request({ type: 'prepare' }, loadTimeout),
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
    append(samples) { send({ type: 'append', samples, utterance }, [samples.buffer]); },
    questionComplete() { return hasQuestionEnding(draft); },
    expectsContinuation() { return hasContinuationEnding(draft); },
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
