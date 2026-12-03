import { fromBase64 } from './wav.js';
import { recordSpeech } from './voice-recorder.js?v=3';
import { createTopicListener } from './voice-topic-listener.js';
import { isTopic, MAX_RECENT_TOPICS } from './voice-topics.js';

const body = document.body;
const visit = document.getElementById('visit');
const mouth = document.getElementById('santa-mouth');
const voicePanel = document.getElementById('santa-voice-panel');
const status = document.getElementById('santa-voice-status');
const reply = document.getElementById('santa-reply');
const endChat = document.getElementById('santa-stop-chat');
const listenAgain = document.getElementById('santa-play-reply');
const subtitle = document.getElementById('santa-subtitle');
const consent = document.getElementById('santa-consent');
const form = document.getElementById('santa-consent-form');
const formError = document.getElementById('santa-consent-error');
const accessInput = document.getElementById('santa-family-code');
const approve = document.getElementById('santa-consent-submit');
const api = document.querySelector('meta[name="santa-voice-api"]')?.content.replace(/\/$/, '');

const AUDIO_LIMIT = 1_500_000;
const errors = {
  bad_topic: '爺爺想聽你說「麋鹿」或「雪橇」。點嘴巴再試一次。',
  family_code: '家長通行碼不正確，請再確認。',
  budget_limit: '這個試玩版的語音對話已達使用上限，還可以再聽祝福。',
  voice_unavailable: '語音聊天準備中，祝福可以再聽一次。',
};
const localVoiceError = '這次沒能開啟語音辨識。請家長確認 Safari 和網路後，再點一次嘴巴。';
const genericError = '語音連線暫時中斷。可以再試一次。';
let available = false;
let budgetDepleted = false;
let inRoom = false;
let familyCode = '';
let phase = 'idle';
let recentTopics = [];
let operation = null;
let recording = null;
let topicListener = null;
let audioContext = null;
let speaker = null;
let pendingReply = null;
let greetingCues = [];
let approval = null;

function showPhase(next, message) {
  phase = next;
  voicePanel.dataset.phase = next;
  status.textContent = message;
  const listening = next === 'recording';
  mouth.setAttribute('aria-label', listening ? '說完了，送給聖誕老公公' : '點嘴巴跟聖誕老公公說話');
  mouth.setAttribute('aria-pressed', String(listening));
  mouth.disabled = ['loading', 'opening', 'recognizing', 'waiting', 'speaking'].includes(next);
  endChat.hidden = !familyCode;
}

function stopSpeaker() {
  if (speaker) {
    const playing = speaker;
    speaker = null;
    playing.stop();
  }
}

function cancelTurn() {
  operation?.abort();
  operation = null;
  recording = null;
  stopSpeaker();
  pendingReply = null;
  listenAgain.hidden = true;
}

function closeConsent() {
  approval?.abort();
  if (consent.open) consent.close();
  accessInput.value = '';
  formError.textContent = '';
}

function clearSession() {
  cancelTurn();
  closeConsent();
  familyCode = '';
  recentTopics = [];
  topicListener?.dispose();
  topicListener = null;
  reply.textContent = '';
  if (audioContext) {
    audioContext.close().catch(() => {});
    audioContext = null;
  }
}

async function getReady() {
  if (!api) return false;
  try {
    const response = await fetch(`${api}/topics/status`, { cache: 'no-store' });
    return response.ok && (await response.json()).available === true;
  } catch {
    return false;
  }
}

async function post(path, code, bodyValue, signal) {
  const response = await fetch(`${api}/topics/${path}`, {
    method: 'POST', headers: { Authorization: `Bearer ${code}`, 'Content-Type': 'application/json' },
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
    cancelTurn();
    closeConsent();
    reply.textContent = '';
    if (body.dataset.visitState === 'exterior') clearSession();
    return;
  }
  available = false;
  showPhase('idle', '點聖誕老公公的嘴巴');
  getReady().then((ready) => {
    available = ready;
    if (inRoom && phase === 'idle') {
      showPhase('idle', budgetDepleted ? errors.budget_limit : ready ? '點嘴巴說一句話' : errors.voice_unavailable);
    }
  });
}

const visitObserver = new MutationObserver(() => {
  if (body.dataset.visitState === 'exterior' && familyCode) clearSession();
  observeRoom();
});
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
  if (!Context) throw new Error('Missing audio context');
  audioContext ??= new Context();
  if (audioContext.state !== 'running') audioContext.resume().catch(() => {});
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
  showPhase('speaking', '聖誕老公公正在說話');
  reply.textContent = response.reply;
  listenAgain.hidden = true;
  const spoken = await say(response, controller.signal);
  if (controller.signal.aborted || !inRoom) return false;
  if (response.endSession) {
    clearSession();
    reply.textContent = response.reply;
    showPhase('idle', '請家長一起來看看');
    return false;
  }
  pendingReply = spoken ? null : response;
  listenAgain.hidden = spoken;
  showPhase('idle', '想再聊，點一下嘴巴');
  return spoken;
}

async function doTurn(automatic = false) {
  cancelTurn();
  if (!automatic) reply.textContent = '';
  operation = new AbortController();
  const controller = operation;
  let continueChat = false;
  try {
    showPhase('opening', '正在開啟麥克風…');
    const capture = await recordSpeech(readyAudio(), controller.signal);
    if (controller.signal.aborted) return;
    recording = capture;
    showPhase('recording', '我在聽。說完停一下，或再點嘴巴');
    const samples = await capture.result;
    if (recording === capture) recording = null;
    if (controller.signal.aborted) return;
    showPhase('recognizing', '爺爺聽聽看…');
    const topic = samples ? await topicListener.listen(samples, recentTopics) : null;
    if (controller.signal.aborted) return;
    if (!isTopic(topic)) {
      showPhase('idle', errors.bad_topic);
      return;
    }
    reply.textContent = '';
    showPhase('waiting', '聖誕老公公想一想…');
    const timeout = setTimeout(() => controller.abort('timeout'), 48_000);
    let response;
    try { response = await post('turn', familyCode, { topic, recent: recentTopics }, controller.signal); }
    finally { clearTimeout(timeout); }
    if (controller.signal.aborted) return;
    if (typeof response.reply !== 'string' || !response.reply) throw new Error('network');
    recentTopics = [...recentTopics, topic].slice(-MAX_RECENT_TOPICS);
    continueChat = await readReply(response, controller);
  } catch (error) {
    if (controller.signal.aborted && controller.signal.reason !== 'timeout') return;
    const micFailed = phase === 'opening';
    if (error.message === 'budget_limit') budgetDepleted = true;
    if (error.message === 'family_code' || budgetDepleted) clearSession();
    if (phase === 'recognizing') {
      clearSession();
      showPhase('idle', localVoiceError);
      return;
    }
    const micMessage = automatic ? '點嘴巴繼續聊天' : '麥克風沒開啟。請家長確認瀏覽器權限。';
    showPhase('idle', micFailed ? micMessage : errors[error.message] ?? genericError);
  } finally {
    if (operation === controller) {
      operation = null;
      if (continueChat && inRoom && familyCode && !document.hidden) void doTurn(true);
    }
  }
}

mouth.addEventListener('click', () => {
  if (phase === 'recording') {
    recording?.stop();
    return;
  }
  if (phase !== 'idle') return;
  if (budgetDepleted) {
    showPhase('idle', errors.budget_limit);
    return;
  }
  if (!available) {
    showPhase('idle', errors.voice_unavailable);
    getReady().then((ready) => {
      available = ready;
      if (inRoom && ready && phase === 'idle') showPhase('idle', '點嘴巴說一句話');
    });
    return;
  }
  if (!familyCode) {
    consent.showModal();
    return;
  }
  void doTurn();
});

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (approve.disabled) return;
  const code = accessInput.value.trim();
  const turn = new AbortController();
  approval = turn;
  const timeout = setTimeout(() => turn.abort(), 12_000);
  approve.disabled = true;
  formError.textContent = '';
  let listener;
  try {
    await post('access', code, {}, turn.signal);
    if (turn.signal.aborted || !inRoom || !consent.open) return;
    familyCode = code;
    closeConsent();
    showPhase('loading', '正在準備裝置上的語音辨識…');
    listener = createTopicListener();
    topicListener = listener;
    await listener.ready;
    if (inRoom && topicListener === listener) {
      showPhase('idle', '現在可以點嘴巴說話。試試「麋鹿」或「聖誕樹」');
    }
  } catch (error) {
    if (consent.open) formError.textContent = errors[error.message] ?? genericError;
    else if (inRoom && familyCode && (!listener || topicListener === listener)) {
      clearSession();
      showPhase('idle', localVoiceError);
    }
  } finally {
    clearTimeout(timeout);
    if (approval === turn) approval = null;
    approve.disabled = false;
  }
});

document.getElementById('santa-consent-cancel').addEventListener('click', closeConsent);
consent.addEventListener('close', () => {
  approval?.abort();
  accessInput.value = '';
});
endChat.addEventListener('click', () => {
  clearSession();
  showPhase('idle', '聊天結束了。還可以再聽祝福');
});
listenAgain.addEventListener('click', async () => {
  if (!pendingReply || phase !== 'idle') return;
  readyAudio();
  const controller = new AbortController();
  operation = controller;
  let played = false;
  try {
    played = await readReply(pendingReply, controller);
  } catch {
    if (operation === controller) showPhase('idle', genericError);
  } finally {
    if (operation === controller) {
      operation = null;
      if (played && inRoom && familyCode && !document.hidden) void doTurn(true);
    }
  }
});

document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    clearSession();
    if (inRoom) showPhase('idle', '想聊聊天，再點一次嘴巴');
  }
});
window.addEventListener('pagehide', clearSession);
