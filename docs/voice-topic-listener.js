import { heardTopic } from './voice-keywords.js?v=6';

const fillers = /^[嗯恩欸誒诶呃哎唉啊喔哦唔喂]+/u;
const connective = /^(?:但是?|那(?:[麼么])?|[對对]了)/u;
const address = /^(?:(?:[聖圣]?[誕诞旦])?老?公公|[聖圣][誕诞]老人|[爺爷]{2})/u;
const preface = /^(?:[請请][問问])?你(?:知道|[聽听][過过]|猜得到)[嗎吗嘛呢]?$/u;
const questionIntro = /^我有一?[個个]?[問问](?:[題题](?:想[問问]你?)?)?$/u;
const requestIntro = /^(?:我)?想(?:要)?(?:(?:[請请])?[問问](?:你|一下|一[個个][問问][題题])?|(?:跟你)?[說说講讲聽听](?:一下|一[個个段則则件])?)?$/u;
const correctionEnding = /(?:不[對对]|[應应][該该][說说]|我的意思是|我是(?:想[問问]|[問问說说]))$/u;
const shortFollowUp = /^(?:那(?:[麼么])?)?(?:[為为][什甚][麼么麽]|[幾几][隻只])[呢呀啊]$/u;
const spokenLine = (draft) => draft.normalize('NFKC').replace(/[\p{P}\p{Z}\s]/gu, '');

export function repairStoryWords(text) {
  return text.replace(/小[莱來来]姆/gu, '小萊姆')
    .replace(/[聖圣][誕诞旦]老公公/gu, '聖誕老公公')
    .replace(/[迷糜]鹿/gu, '麋鹿')
    .replace(/[馴驯]路(?=(?:在)?[冬夏](?:天|季)(?:都|通常|[會会])?(?:吃|[換换]毛))/gu, '馴鹿')
    .replace(/迷路鹿(?=(?:在)?[冬夏](?:天|季)(?:[會会]|要)?[換换]毛)/gu, '麋鹿')
    .replace(/迷路(?=[們们]|的鹿角|[會会]拉雪橇|在[冬夏](?:天|季)(?:都|通常)?吃)/gu, '麋鹿')
    .replace(/有[積积]份(?=[禮礼]物)/gu, '有幾份');
}

function hasPendingContinuation(line) {
  if (!line) return false;
  const content = line.replace(fillers, '').replace(connective, '').replace(address, '').replace(fillers, '');
  return !content || preface.test(content) || questionIntro.test(content) ||
    requestIntro.test(content) || correctionEnding.test(content);
}

export function speechEnding(draft) {
  const line = spokenLine(draft);
  if (hasPendingContinuation(line)) return 'continuation';
  if (shortFollowUp.test(line)) return 'short';
  if (line.length >= 5 && /(?:[嗎吗呢]|[吃喝](?:什|甚)[麼么麽]|怎[麼么麽][辦办]|哪[裡里]|[誰谁]來)$/u.test(line)) {
    return 'question';
  }
  return 'ordinary';
}

export function hasQuestionEnding(draft) {
  const ending = speechEnding(draft);
  return ending === 'short' || ending === 'question';
}

export function hasContinuationEnding(draft) {
  return speechEnding(draft) === 'continuation';
}

export function hasUsableVoiceText(text) {
  return typeof text === 'string' && /[\p{L}\p{Nd}]/u.test(text) && !hasContinuationEnding(text);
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
    ending() { return speechEnding(draft); },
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
