import { fromBase64 } from './wav.js';
import { recordSpeech } from './voice-recorder.js?v=4';
import { createTopicListener } from './voice-topic-listener.js?v=6';
import { isTopic, MAX_RECENT_TOPICS, TOPIC_LABELS } from './voice-topics.js?v=5';

const body = document.body;
const visit = document.getElementById('visit');
const mouth = document.getElementById('santa-mouth');
const startChat = document.getElementById('santa-start-chat');
const voicePanel = document.getElementById('santa-voice-panel');
const status = document.getElementById('santa-voice-status');
const reply = document.getElementById('santa-reply');
const endChat = document.getElementById('santa-stop-chat');
const listenAgain = document.getElementById('santa-play-reply');
const topicChoices = document.getElementById('santa-topic-choices');
const subtitle = document.getElementById('santa-subtitle');
const api = document.querySelector('meta[name="santa-voice-api"]')?.content.replace(/\/$/, '');

const AUDIO_LIMIT = 1_500_000;
const errors = {
  bad_topic: '這一句我還沒聽懂。可以再說一次，或點下面的問題。',
  budget_limit: '這個試玩版的語音對話已達使用上限，還可以再聽祝福。',
  rate_limit: '老公公現在有點忙，請稍等一下再說。',
  voice_unavailable: '語音聊天暫時沒接上。等一下可以再點一次。',
};
const initialPrompt = '點一下，看到「我在聽」再說話。';
const choosePrompt = '還想聊，點嘴巴或選一個問題。';
const localVoiceError = '語音辨識暫時開不起來。可以點一個問題。';
const micMessage = '麥克風沒開啟。可以點一個問題，或在 Safari 允許麥克風後再試。';
const replayPrompt = '回覆已經準備好。點「聽這句」播放。';
const genericError = '語音連線暫時中斷。可以再試一次。';
let readiness = null;
let budgetDepleted = false;
let inRoom = false;
let chatActive = false;
let phase = 'idle';
let recentTopics = [];
let operation = null;
let topicListener = null;
let audioContext = null;
let speaker = null;
let lastReply = null;
let greetingCues = [];

function showPhase(next, message, offerTopics = false) {
  phase = next;
  voicePanel.dataset.phase = next;
  status.textContent = message;
  const listening = next === 'recording';
  const busy = next !== 'idle';
  mouth.dataset.listening = String(listening);
  mouth.disabled = startChat.disabled = busy || budgetDepleted;
  startChat.textContent = listening ? '我在聽' : busy ? '請等一下' : '跟老公公說話';
  endChat.hidden = !chatActive;
  listenAgain.hidden = busy || !lastReply;
  topicChoices.hidden = busy || budgetDepleted || !offerTopics;
}

function stopSpeaker() {
  if (speaker) {
    const playing = speaker;
    speaker = null;
    playing.stop();
  }
}

function clearSession() {
  operation?.abort();
  operation = null;
  stopSpeaker();
  lastReply = null;
  chatActive = false;
  recentTopics = [];
  topicListener?.dispose();
  topicListener = null;
  reply.textContent = '';
  if (audioContext) {
    audioContext.close().catch(() => {});
    audioContext = null;
  }
}

function getReady() {
  if (!api) return Promise.resolve(false);
  if (readiness) return readiness;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 9_000);
  readiness = fetch(`${api}/public-voice/status`, { cache: 'no-store', signal: controller.signal })
    .then(async (response) => response.ok && (await response.json()).available === true)
    .catch(() => false)
    .finally(() => clearTimeout(timeout))
    .then((ready) => {
      if (!ready) readiness = null;
      return ready;
    });
  return readiness;
}

async function postTopic(bodyValue, signal) {
  const response = await fetch(`${api}/public-voice/turn`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(bodyValue), signal,
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error ?? 'network');
  return data;
}

function observeRoom() {
  const next = body.dataset.visitState === 'ended';
  if (next === inRoom) return;
  inRoom = next;
  mouth.hidden = !inRoom;
  voicePanel.hidden = !inRoom;
  if (!inRoom) {
    clearSession();
    return;
  }
  showPhase('idle', budgetDepleted ? errors.budget_limit : initialPrompt);
  getReady().then((ready) => {
    if (!ready && inRoom && phase === 'idle' && !chatActive && !budgetDepleted) {
      showPhase('idle', errors.voice_unavailable);
    }
  });
}

const visitObserver = new MutationObserver(observeRoom);
visitObserver.observe(body, { attributes: true, attributeFilter: ['data-visit-state'] });
observeRoom();

function updateSubtitle() {
  const current = body.dataset.visitState === 'playing' && !visit.ended ?
    greetingCues.find(({ startSec, endSec }) => visit.currentTime >= startSec && visit.currentTime <= endSec + .12) : null;
  subtitle.hidden = !current;
  if (current && subtitle.textContent !== current.text) subtitle.textContent = current.text;
}
for (const event of ['timeupdate', 'seeking', 'ended', 'emptied']) visit.addEventListener(event, updateSubtitle);
fetch('assets/v9-r52/timing.json').then((response) => response.json()).then(({ captions }) => {
  if (Array.isArray(captions)) greetingCues = captions;
  updateSubtitle();
}).catch(() => {});

function readyAudio() {
  const Context = window.AudioContext ?? window.webkitAudioContext;
  if (!Context) return null;
  try {
    audioContext ??= new Context();
    if (audioContext.state !== 'running') audioContext.resume().catch(() => {});
  } catch { return null; }
  return audioContext;
}

function playLocalVoice(text) {
  const system = window.speechSynthesis;
  const voices = system?.getVoices().filter((voice) => voice.localService && /^zh-(?:TW|CN|HK)/i.test(voice.lang));
  const voice = voices?.find((candidate) => /zhiwei/i.test(candidate.name)) ??
    voices?.find((candidate) => /^zh-TW/i.test(candidate.lang)) ?? voices?.[0];
  if (!voice) return null;
  const line = new SpeechSynthesisUtterance(text);
  line.voice = voice;
  line.lang = voice.lang;
  line.rate = .86;
  line.pitch = .86;
  return new Promise((resolve) => {
    const timer = setTimeout(() => {
      if (speaker?.line === line) system.cancel();
      finish(false);
    }, 22_000);
    function finish(played) {
      if (speaker?.line === line) speaker = null;
      clearTimeout(timer);
      line.onend = line.onerror = null;
      resolve(played);
    }
    line.onend = () => finish(true);
    line.onerror = () => finish(false);
    speaker = { line, stop: () => { system.cancel(); finish(false); } };
    system.speak(line);
  });
}

async function say(response, signal) {
  const context = audioContext;
  if (context && typeof response.audio === 'string' && response.audio.length <= AUDIO_LIMIT) {
    try {
      const buffer = await context.decodeAudioData(fromBase64(response.audio).buffer);
      if (!signal.aborted && context.state !== 'running') {
        await Promise.race([context.resume().catch(() => {}), new Promise((resolve) => setTimeout(resolve, 600))]);
      }
      if (signal.aborted) return false;
      if (context.state === 'running') {
        const node = context.createBufferSource();
        node.buffer = buffer;
        node.connect(context.destination);
        return await new Promise((resolve) => {
          let ended = false;
          const timer = setTimeout(() => stop(false), (buffer.duration + 3) * 1000);
          function stop(played) {
            if (ended) return;
            ended = true;
            clearTimeout(timer);
            node.onended = null;
            try { node.stop(); } catch { /* already ended */ }
            node.disconnect();
            if (speaker?.node === node) speaker = null;
            resolve(played);
          }
          speaker = { node, stop: () => stop(false) };
          node.onended = () => stop(true);
          try { node.start(); } catch { stop(false); }
        });
      }
    } catch { /* use the device's local voice when available */ }
  }
  return !signal.aborted && (await playLocalVoice(response.reply)) === true;
}

async function readReply(response, controller) {
  if (controller.signal.aborted || !inRoom) return false;
  lastReply = response;
  showPhase('speaking', '聖誕老公公正在說話');
  reply.textContent = response.reply;
  const spoken = await say(response, controller.signal);
  if (controller.signal.aborted || !inRoom) return false;
  if (response.endSession) {
    clearSession();
    reply.textContent = response.reply;
    showPhase('idle', '請家長一起來看看');
    return false;
  }
  return spoken;
}

async function listenForTopic(context, signal) {
  if (!context) {
    showPhase('opening', '正在開啟麥克風…');
    throw new Error('microphone');
  }
  if (!topicListener) {
    showPhase('loading', '第一次要準備一下語音，請稍等。');
    topicListener = createTopicListener();
  }
  const listener = topicListener;
  await listener.ready;
  if (signal.aborted) return null;

  showPhase('opening', '正在開啟麥克風…');
  const capture = await recordSpeech(context, signal);
  if (signal.aborted) return null;
  showPhase('recording', '我在聽。說完停一下就好。');
  const samples = await capture.result;
  if (signal.aborted || !samples) return null;
  showPhase('recognizing', '爺爺聽聽看…');
  return listener.listen(samples, recentTopics);
}

async function doTurn({ topic: chosenTopic = null, automatic = false } = {}) {
  if (!inRoom || operation || budgetDepleted) return;
  chatActive = true;
  if (!automatic) reply.textContent = '';
  operation = new AbortController();
  const controller = operation;
  showPhase('checking', '正在準備聊天…');
  // Unlock playback in the touch handler before any network or model work.
  const context = readyAudio();
  let continueChat = false;
  try {
    if (!await getReady()) throw new Error('voice_unavailable');
    if (controller.signal.aborted) return;
    const topic = chosenTopic ?? await listenForTopic(context, controller.signal);
    if (controller.signal.aborted) return;
    if (!isTopic(topic)) {
      showPhase('idle', errors.bad_topic, true);
      return;
    }
    reply.textContent = '';
    showPhase('waiting', chosenTopic ? '聖誕老公公想一想…' : `聽到「${TOPIC_LABELS[topic]}」，爺爺想一想…`);
    const timeout = setTimeout(() => controller.abort('timeout'), 48_000);
    let response;
    try { response = await postTopic({ topic, recent: recentTopics }, controller.signal); }
    finally { clearTimeout(timeout); }
    if (controller.signal.aborted) return;
    if (typeof response.reply !== 'string' || !response.reply) throw new Error('network');
    recentTopics = [...recentTopics, topic].slice(-MAX_RECENT_TOPICS);
    const spoken = await readReply(response, controller);
    if (controller.signal.aborted || !inRoom) return;
    continueChat = spoken && !chosenTopic;
    if (!continueChat) showPhase('idle', spoken ? choosePrompt : replayPrompt, Boolean(chosenTopic));
  } catch (error) {
    if (controller.signal.aborted && controller.signal.reason !== 'timeout') return;
    if (error.message === 'budget_limit') {
      budgetDepleted = true;
      clearSession();
      showPhase('idle', errors.budget_limit);
      return;
    }
    if (phase === 'recognizing' || phase === 'loading') {
      topicListener?.dispose();
      topicListener = null;
      showPhase('idle', localVoiceError, true);
    } else if (phase === 'opening') {
      showPhase('idle', micMessage, true);
    } else {
      showPhase('idle', errors[error.message] ?? genericError, error.message === 'bad_topic');
    }
  } finally {
    if (operation === controller) {
      operation = null;
      if (continueChat && inRoom && chatActive && !document.hidden) void doTurn({ automatic: true });
    }
  }
}

mouth.addEventListener('click', () => { void doTurn(); });
startChat.addEventListener('click', () => { void doTurn(); });
topicChoices.addEventListener('click', ({ target }) => {
  const topic = target.closest('button')?.dataset.santaTopic;
  if (isTopic(topic)) void doTurn({ topic });
});
endChat.addEventListener('click', () => {
  clearSession();
  showPhase('idle', '聊天結束了。還可以再聽祝福');
});
listenAgain.addEventListener('click', async () => {
  if (!lastReply || operation || !inRoom) return;
  readyAudio();
  const controller = new AbortController();
  operation = controller;
  try {
    const played = await readReply(lastReply, controller);
    if (!controller.signal.aborted) showPhase('idle', played ? initialPrompt : replayPrompt);
  } catch {
    if (operation === controller) showPhase('idle', genericError);
  } finally {
    if (operation === controller) operation = null;
  }
});

function leaveChat() {
  clearSession();
  if (inRoom) showPhase('idle', budgetDepleted ? errors.budget_limit : initialPrompt);
}

document.addEventListener('visibilitychange', () => {
  if (document.hidden) leaveChat();
});
window.addEventListener('pagehide', leaveChat);
