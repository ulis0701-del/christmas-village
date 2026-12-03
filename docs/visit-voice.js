import { fromBase64 } from './wav.js?v=7';
import {
  OPEN_CHAT_CAPTURE_SECONDS, OPEN_CHAT_HISTORY_TURNS, OPEN_CHAT_REPLY_LIMIT, readOpenQuestion,
} from './open-chat-turn.js?v=7';
import { recordSpeech } from './voice-recorder.js?v=7';
import { createQuestionListener, createTopicListener } from './voice-topic-listener.js?v=7';
import { isTopic, MAX_RECENT_TOPICS, TOPIC_LABELS } from './voice-topics.js?v=5';
import { createMouthAnimator } from './santa-mouth.js?v=1';

const body = document.body;
const visit = document.getElementById('visit');
const roomStill = document.getElementById('visit-room-still');
const mouth = document.getElementById('santa-mouth');
const mouthMotion = createMouthAnimator(document.getElementById('santa-mouth-motion'), roomStill);
const startChat = document.getElementById('santa-start-chat');
const talkLabel = document.getElementById('santa-talk-label');
const voicePanel = document.getElementById('santa-voice-panel');
const voiceNote = document.getElementById('santa-voice-note');
const openVoiceNote = document.getElementById('santa-open-voice-note');
const status = document.getElementById('santa-voice-status');
const reply = document.getElementById('santa-reply');
const endChat = document.getElementById('santa-stop-chat');
const listenAgain = document.getElementById('santa-play-reply');
const topicChoices = document.getElementById('santa-topic-choices');
const options = document.getElementById('santa-options');
const captions = document.getElementById('santa-captions');
const roomActions = document.getElementById('santa-room-actions');
const hudActions = document.getElementById('hud-actions');
const replayGreeting = document.getElementById('replay');
const returnVillage = document.getElementById('reset-road');
const subtitle = document.getElementById('santa-subtitle');
const api = document.querySelector('meta[name="santa-voice-api"]')?.content.replace(/\/$/, '');

const AUDIO_LIMIT = 1_500_000;
const OPEN_ROUTE = '/open-chat';
const TOPIC_ROUTE = '/public-voice';
const errors = {
  bad_topic: '這一句我還沒聽懂。可以再說一次，或點下面的問題。',
  bad_question: '這一句我還沒聽懂。可以用短短一句再說一次。',
  private_question: '可以直接問想知道的事。名字、電話和地址都用不到喔。',
  budget_limit: '這個試玩版的語音對話已達使用上限，還可以再聽祝福。',
  rate_limit: '老公公現在有點忙，請稍等一下再說。',
  voice_unavailable: '語音聊天暫時沒接上。等一下可以再點一次。',
};
const initialPrompt = '點一下，看到「我在聽」再說話。';
const choosePrompt = '還想聊，點嘴巴或選一個問題。';
const localVoiceError = '語音辨識暫時開不起來。可以點一個問題。';
const micMessage = '麥克風沒開啟。可以點一個問題，或在 Safari 允許麥克風後再試。';
const replayPrompt = '請從更多選項重聽回覆。';
const genericError = '語音連線暫時中斷。可以再試一次。';
const talkLabels = { idle: '跟老公公說話', recording: '我在聽', speaking: '老公公在說話', waiting: '想一想…' };
let readiness = null;
let voiceRoute = null;
let budgetDepleted = false;
let inRoom = false;
let chatActive = false;
let phase = 'idle';
let recentTopics = [];
let recentQuestions = [];
let operation = null;
let speechListener = null;
let audioContext = null;
let speaker = null;
let lastReply = null;
let greetingCues = [];
let captionsShown = false;

function showCopy() {
  const message = status.textContent;
  const notice = phase === 'idle' && message && message !== initialPrompt && message !== choosePrompt;
  status.classList.toggle('sr-only', !notice && !(captionsShown && phase === 'waiting'));
  const needText = phase === 'idle' && message === replayPrompt;
  reply.classList.toggle('sr-only', !needText && !(captionsShown && phase === 'speaking'));
}

function showPhase(next, message, offerTopics = false) {
  phase = next;
  voicePanel.dataset.phase = next;
  status.textContent = message;
  const busy = next !== 'idle';
  mouth.disabled = startChat.disabled = busy || budgetDepleted;
  talkLabel.textContent = talkLabels[next] ?? '準備中…';
  endChat.hidden = !chatActive;
  listenAgain.hidden = !lastReply;
  listenAgain.disabled = busy && next !== 'recording';
  topicChoices.hidden = busy || budgetDepleted || voiceRoute === OPEN_ROUTE || !offerTopics;
  showCopy();
}

function stopSpeaker() {
  mouthMotion.stop();
  if (speaker) {
    const playing = speaker;
    speaker = null;
    playing.stop();
  }
}

function cancelTurn() {
  operation?.abort();
  operation = null;
  stopSpeaker();
}

function clearSession({ keepReply = false } = {}) {
  cancelTurn();
  options.open = false;
  if (!keepReply) lastReply = null;
  chatActive = false;
  recentTopics = [];
  recentQuestions = [];
  speechListener?.dispose();
  speechListener = null;
  reply.textContent = keepReply ? (lastReply?.reply ?? '') : '';
  if (audioContext) {
    audioContext.close().catch(() => {});
    audioContext = null;
  }
}

function getReady() {
  if (!api) return Promise.resolve(null);
  if (readiness) return readiness;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 9_000);
  const available = (route) => fetch(`${api}${route}/status`, { cache: 'no-store', signal: controller.signal })
    .then(async (response) => response.ok && (await response.json()).available === true)
    .catch(() => false);
  readiness = available(OPEN_ROUTE)
    .then(async (open) => open ? OPEN_ROUTE : ((await available(TOPIC_ROUTE)) ? TOPIC_ROUTE : null))
    .finally(() => clearTimeout(timeout))
    .then((route) => {
      if (!route) readiness = null;
      voiceRoute = route;
      if (route === OPEN_ROUTE) {
        voiceNote.textContent = 'AI 語音 · 18+';
        openVoiceNote.hidden = false;
      }
      return route;
    });
  return readiness;
}

async function postTurn(route, turn, signal) {
  const response = await fetch(`${api}${route}/turn`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(turn), signal,
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error ?? 'network');
  return data;
}

function showChatRoomStill() {
  // The player retains the final video frame. The mouth poses are aligned to its matching portrait.
  if (inRoom && roomStill.complete && roomStill.naturalWidth > 0) roomStill.hidden = false;
}

roomStill.addEventListener('load', showChatRoomStill);

function observeRoom() {
  const state = body.dataset.visitState;
  if (state === 'playing' || state === 'ended') void mouthMotion.prepare();
  const next = state === 'ended';
  if (next === inRoom) return;
  inRoom = next;
  mouth.hidden = !inRoom;
  voicePanel.hidden = !inRoom;
  if (!inRoom) {
    hudActions.append(replayGreeting, returnVillage);
    clearSession();
    return;
  }
  showChatRoomStill();
  roomActions.append(replayGreeting, returnVillage);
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
    let onBoundary = null;
    let finished = false;
    const timer = setTimeout(() => {
      if (speaker?.line === line) system.cancel();
      finish(false);
    }, 22_000);
    function finish(played) {
      if (finished) return;
      finished = true;
      if (speaker?.line === line) speaker = null;
      clearTimeout(timer);
      mouthMotion.stop();
      line.onstart = line.onboundary = line.onend = line.onerror = null;
      resolve(played);
    }
    line.onstart = () => { onBoundary = mouthMotion.playSystemVoice(); };
    line.onboundary = () => { onBoundary?.(); };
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
            mouthMotion.stop();
            try { node.stop(); } catch { /* already ended */ }
            node.disconnect();
            if (speaker?.node === node) speaker = null;
            resolve(played);
          }
          speaker = { node, stop: () => stop(false) };
          node.onended = () => stop(true);
          let startsAt = context.currentTime;
          try { startsAt = mouthMotion.playBuffer(buffer, context); } catch { /* Audio can play on its own. */ }
          try { node.start(startsAt); } catch { stop(false); }
        });
      }
    } catch { /* use the device's local voice when available */ }
  }
  return !signal.aborted && (await playLocalVoice(response.reply)) === true;
}

async function readReply(response, controller) {
  if (controller.signal.aborted || !inRoom) return false;
  lastReply = response;
  reply.textContent = response.reply;
  showPhase('speaking', '聖誕老公公正在說話');
  const spoken = await say(response, controller.signal);
  if (controller.signal.aborted || !inRoom) return false;
  if (response.endSession) {
    clearSession();
    reply.textContent = response.reply;
    showPhase('idle', '這次聊天先到這裡。');
    return false;
  }
  return spoken;
}

async function listenForSpeech(context, signal, openChat) {
  if (!context) {
    showPhase('opening', '正在開啟麥克風…');
    throw new Error('microphone');
  }
  if (!speechListener) {
    showPhase('loading', '第一次要準備一下語音，請稍等。');
    speechListener = openChat ? createQuestionListener() : createTopicListener();
  }
  const listener = speechListener;
  await listener.ready;
  if (signal.aborted) return null;

  showPhase('opening', '正在開啟麥克風…');
  const capture = await recordSpeech(context, signal, openChat ? OPEN_CHAT_CAPTURE_SECONDS : undefined);
  if (signal.aborted) return null;
  showPhase('recording', '我在聽。說完停一下就好。');
  const samples = await capture.result;
  if (signal.aborted || !samples) return null;
  showPhase('recognizing', '爺爺聽聽看…');
  return listener.listen(samples, recentTopics);
}

async function doTurn({ topic: chosenTopic = null, automatic = false } = {}) {
  if (!inRoom || operation || budgetDepleted) return;
  if (!automatic) options.open = false;
  chatActive = true;
  if (!automatic) reply.textContent = '';
  operation = new AbortController();
  const controller = operation;
  showPhase('checking', '正在準備聊天…');
  // Unlock playback in the touch handler before any network or model work.
  const context = readyAudio();
  let continueChat = false;
  try {
    const route = await getReady();
    if (!route) throw new Error('voice_unavailable');
    const openChat = route === OPEN_ROUTE;
    if (controller.signal.aborted) return;
    if (openChat && chosenTopic) {
      showPhase('idle', initialPrompt);
      return;
    }
    const heard = chosenTopic ?? await listenForSpeech(context, controller.signal, openChat);
    if (controller.signal.aborted) return;

    let turn, acknowledged;
    if (openChat) {
      const question = readOpenQuestion(heard);
      if (question.error) {
        showPhase('idle', errors[question.error]);
        return;
      }
      turn = { question: question.text, history: recentQuestions };
      const preview = Array.from(question.text).slice(0, 56).join('');
      acknowledged = `我聽到「${preview}${preview === question.text ? '' : '…'}」。老公公想一想…`;
    } else if (isTopic(heard)) {
      turn = { topic: heard, recent: recentTopics };
      acknowledged = chosenTopic ? '聖誕老公公想一想…' : `聽到「${TOPIC_LABELS[heard]}」，爺爺想一想…`;
    } else {
      showPhase('idle', errors.bad_topic, true);
      return;
    }
    reply.textContent = '';
    showPhase('waiting', acknowledged);
    const timeout = setTimeout(() => controller.abort('timeout'), openChat ? 72_000 : 48_000);
    let response;
    try { response = await postTurn(route, turn, controller.signal); }
    finally { clearTimeout(timeout); }
    if (controller.signal.aborted) return;
    if (typeof response.reply !== 'string' || !response.reply) throw new Error('network');
    if (openChat) {
      const safeReply = readOpenQuestion(response.reply, OPEN_CHAT_REPLY_LIMIT);
      if (!safeReply.error && !response.endSession) {
        recentQuestions = [...recentQuestions, { question: turn.question, reply: safeReply.text }].slice(-OPEN_CHAT_HISTORY_TURNS);
      }
    } else {
      recentTopics = [...recentTopics, turn.topic].slice(-MAX_RECENT_TOPICS);
    }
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
      speechListener?.dispose();
      speechListener = null;
      showPhase('idle', voiceRoute === OPEN_ROUTE ? '語音辨識暫時開不起來。你可以再試一次。' : localVoiceError, true);
    } else if (phase === 'opening') {
      showPhase('idle', voiceRoute === OPEN_ROUTE ? '請在 Safari 允許麥克風，再點一下老公公的嘴巴。' : micMessage, true);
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
  clearSession({ keepReply: true });
  showPhase('idle', initialPrompt);
});
listenAgain.addEventListener('click', async () => {
  if (!lastReply || !inRoom || (phase !== 'idle' && phase !== 'recording')) return;
  options.open = false;
  cancelTurn();
  readyAudio();
  chatActive = true;
  const controller = new AbortController();
  operation = controller;
  try {
    const played = await readReply(lastReply, controller);
    if (!controller.signal.aborted) {
      chatActive = false;
      showPhase('idle', played ? initialPrompt : replayPrompt);
    }
  } catch {
    if (operation === controller) {
      chatActive = false;
      showPhase('idle', genericError);
    }
  } finally {
    if (operation === controller) operation = null;
  }
});

captions.addEventListener('click', () => {
  captionsShown = !captionsShown;
  captions.setAttribute('aria-pressed', String(captionsShown));
  captions.textContent = captionsShown ? '隱藏字幕' : '顯示字幕';
  options.open = false;
  showCopy();
});
roomActions.addEventListener('click', ({ target }) => {
  if (target.closest('#replay, #reset-road')) clearSession();
}, { capture: true });
options.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    options.open = false;
    options.querySelector('summary').focus();
  }
});
document.addEventListener('pointerdown', ({ target }) => {
  if (options.open && !options.contains(target)) options.open = false;
});
body.dataset.santaDock = 'ready';

function leaveChat() {
  clearSession();
  if (inRoom) showPhase('idle', budgetDepleted ? errors.budget_limit : initialPrompt);
}

document.addEventListener('visibilitychange', () => {
  if (document.hidden) leaveChat();
});
window.addEventListener('pagehide', leaveChat);
