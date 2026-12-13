import { fromBase64, wavFromSpeech } from './wav.js?v=10';
import {
  OPEN_CHAT_CAPTURE_SECONDS, OPEN_CHAT_HISTORY_TURNS, VOICE_TURN_ID_HEADER, readOpenQuestion, readSantaReply,
} from './open-chat-turn.js?v=14';
import { recordSpeech } from './voice-recorder.js?v=21';
import { createQuestionListener, createTopicListener } from './voice-topic-listener.js?v=15';
import { hasUsableVoiceText, resolveReindeerHomophone } from './voice-context.js?v=5';
import { readVoiceEvents, VOICE_REPLY_AUDIO_LIMIT, VOICE_STREAM_TYPE } from './voice-reply-stream.js?v=2';
import { isTopic, MAX_RECENT_TOPICS, TOPIC_LABELS } from './voice-topics.js?v=5';
import { createMouthAnimator } from './santa-mouth.js?v=4';
import { matchVoiceLevel } from './voice-level.js?v=3';
import { finishSantaVoice } from './santa-voice.js?v=5';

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
const localVoiceNotice = openVoiceNote.textContent;
const status = document.getElementById('santa-voice-status');
const reply = document.getElementById('santa-reply');
const endChat = document.getElementById('santa-stop-chat');
const listenAgain = document.getElementById('santa-play-reply');
const topicChoices = document.getElementById('santa-topic-choices');
const options = document.getElementById('santa-options');
const captions = document.getElementById('santa-captions');
const roomActions = document.getElementById('santa-room-actions');
const voiceNotice = document.getElementById('voice-notice');
const adultChat = document.getElementById('adult-chat');
const consent = document.getElementById('voice-consent');
const hudActions = document.getElementById('hud-actions');
const replayGreeting = document.getElementById('replay');
const returnVillage = document.getElementById('reset-road');
const subtitle = document.getElementById('santa-subtitle');
const api = document.querySelector('meta[name="santa-voice-api"]')?.content.replace(/\/$/, '');

const OPEN_ROUTE = '/open-chat';
const TOPIC_ROUTE = '/public-voice';
const errors = {
  bad_topic: '這一句我還沒聽懂。可以再說一次，或點下面的問題。',
  bad_question: '這一句我還沒聽懂。可以用短短一句再說一次。',
  private_question: '可以直接問想知道的事。名字、電話和地址都用不到喔。',
  budget_limit: '這個試玩版的語音對話已達使用上限，還可以再聽祝福。',
  budget_unavailable: '語音預算暫時無法確認，稍後可以再試。',
  rate_limit: '老公公現在有點忙，請稍等一下再說。',
  voice_unavailable: '語音聊天暫時沒接上。等一下可以再點一次。',
  microphone_lost: '麥克風已中斷。接好後可以再點一次。',
  turn_already_received: '剛才那句已送出。可以點一下重說。',
};
const initialPrompt = '點一下，看到「我在聽」再說話。';
const choosePrompt = '還想聊，點嘴巴或選一個問題。';
const retryPrompt = '剛才沒聽清楚。可以再說一次。';
const localVoiceError = '語音辨識暫時開不起來。可以點一個問題。';
const micMessage = '麥克風沒開啟。可以點一個問題，或在瀏覽器允許麥克風後再試。';
const replayPrompt = '可以從「更多選項」重聽剛才的回覆。';
const textReply = '點一下麥克風就可以繼續聊。';
const sessionEnded = '這次聊天先到這裡。';
const genericError = '語音連線暫時中斷。可以再試一次。';
const talkLabels = {
  idle: '跟老公公說話', recording: '我在聽', recognizing: '正在辨識…', speaking: '老公公在說話', waiting: '想一想…',
};
let readiness = null;
let voiceRoute = null;
let cloudTranscription = false;
let streamVoiceTurn = false;
let compressVoiceTurn = false;
let budgetDepleted = false;
let inRoom = false;
let chatActive = false;
let phase = 'idle';
let recentTopics = [];
let recentQuestions = [];
let retryQuestion = null;
let operation = null;
let speechListener = null;
let audioContext = null;
let speaker = null;
let lastReply = null;
let greetingCues = [];
let captionsShown = false;

function hasAudio(response) {
  if (response?.parts) return hasAudio(response.parts[0]);
  return typeof response?.audio === 'string' &&
    response.audio.length > 60 && response.audio.length <= VOICE_REPLY_AUDIO_LIMIT;
}
const playbackNotice = (response) => hasAudio(response) ? replayPrompt : textReply;

function showCopy() {
  const message = status.textContent;
  const notice = phase === 'idle' && message && message !== initialPrompt && message !== choosePrompt;
  const showPreview = phase === 'waiting' && (voiceRoute === OPEN_ROUTE || captionsShown);
  status.classList.toggle('sr-only', !notice && !showPreview && message !== retryPrompt);
  const needText = phase === 'idle' && [replayPrompt, textReply, sessionEnded].includes(message);
  reply.classList.toggle('sr-only', !needText && !(captionsShown && phase === 'speaking'));
}

function showPhase(next, message, offerTopics = false) {
  phase = next;
  voicePanel.dataset.phase = next;
  status.textContent = message;
  const busy = next !== 'idle';
  const canRepeat = next === 'waiting' && voiceRoute === OPEN_ROUTE;
  mouth.disabled = busy || budgetDepleted;
  startChat.disabled = (busy && !canRepeat) || budgetDepleted;
  if (canRepeat) talkLabel.textContent = '重說這句';
  else if (!busy && retryQuestion) talkLabel.textContent = '重試回答';
  else talkLabel.textContent = talkLabels[next] ?? '準備中…';
  endChat.hidden = !chatActive;
  if (adultChat) {
    adultChat.hidden = budgetDepleted || chatActive;
    voicePanel.toggleAttribute('data-chat-active', chatActive);
    roomActions.hidden = chatActive && busy;
  }
  listenAgain.hidden = !hasAudio(lastReply);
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

function finishTurn(controller, resume) {
  if (operation !== controller) return;
  operation = null;
  if (resume && inRoom && chatActive && !document.hidden) void doTurn({ automatic: true });
}

function clearSession({ keepReply = false } = {}) {
  if (voiceNotice?.open) voiceNotice.close();
  cancelTurn();
  options.open = false;
  if (!keepReply) lastReply = null;
  chatActive = false;
  recentTopics = [];
  recentQuestions = [];
  retryQuestion = null;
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
  const getStatus = (route) => fetch(`${api}${route}/status`, { cache: 'no-store', signal: controller.signal })
    .then((response) => response.ok ? response.json() : null)
    .catch(() => null);
  readiness = getStatus(OPEN_ROUTE)
    .then(async (open) => {
      cloudTranscription = open?.available === true && open.transcription === true;
      streamVoiceTurn = cloudTranscription && open.voiceTurn === true && supportsVoiceStream();
      compressVoiceTurn = open?.voiceGzip === true && typeof CompressionStream === 'function';
      if (open?.available === true) return OPEN_ROUTE;
      return (await getStatus(TOPIC_ROUTE))?.available === true ? TOPIC_ROUTE : null;
    })
    .finally(() => clearTimeout(timeout))
    .then((route) => {
      if (!route) readiness = null;
      voiceRoute = route;
      voiceNote.textContent = cloudTranscription ? 'AI 語音 · 18+ · 錄音傳給 OpenAI 轉錄' :
        route === OPEN_ROUTE ? 'AI 語音 · 18+' : 'AI 語音';
      openVoiceNote.hidden = route !== OPEN_ROUTE;
      openVoiceNote.textContent = cloudTranscription ?
        '自由聊天供滿 18 歲使用。當句錄音會傳給 OpenAI 轉成文字。問題文字和最近三輪對話也會傳給 OpenAI。雲端辨識暫時無法使用時，會試用裝置辨識。' :
        localVoiceNotice;
      return route;
    });
  return readiness;
}

function warmQuestionListener(route) {
  if (route !== OPEN_ROUTE || speechListener || document.hidden || budgetDepleted) return;
  try {
    const listener = createQuestionListener();
    speechListener = listener;
    void listener.ready.catch(() => {
      if (speechListener === listener) {
        listener.dispose();
        speechListener = null;
      }
    });
  } catch { /* The talk button retries preparation if the browser cannot prewarm it. */ }
}

function voiceRequestId() {
  return Array.from(crypto.getRandomValues(new Uint8Array(16)),
    (byte) => byte.toString(16).padStart(2, '0')).join('');
}

function supportsVoiceStream() {
  return typeof ReadableStream === 'function' && 'body' in Response.prototype;
}

async function postTranscription(samples, signal) {
  if (signal.aborted) return '';
  const controller = new AbortController();
  const cancel = () => controller.abort();
  signal.addEventListener('abort', cancel, { once: true });
  const timeout = setTimeout(cancel, 13_000);
  try {
    const response = await fetch(`${api}${OPEN_ROUTE}/transcribe`, {
      method: 'POST', signal: controller.signal,
      headers: { 'Content-Type': 'audio/wav', [VOICE_TURN_ID_HEADER]: voiceRequestId() },
      body: wavFromSpeech(samples),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error ?? 'transcription_unavailable');
    if (typeof data.text !== 'string') throw new Error('transcription_unavailable');
    return data.text;
  } finally {
    clearTimeout(timeout);
    signal.removeEventListener('abort', cancel);
  }
}

async function postTurn(route, turn, signal) {
  const headers = { 'Content-Type': 'application/json', [VOICE_TURN_ID_HEADER]: voiceRequestId() };
  if (route === OPEN_ROUTE && supportsVoiceStream()) {
    headers.Accept = VOICE_STREAM_TYPE;
  }
  const response = await fetch(`${api}${route}/turn`, {
    method: 'POST', headers, body: JSON.stringify(turn), signal,
  });
  const contentType = response.headers.get('Content-Type')?.split(';')[0].trim().toLowerCase();
  if (response.ok && contentType === VOICE_STREAM_TYPE) {
    return { voiceStream: response.body };
  }
  const data = await response.json();
  if (!response.ok) throw new Error(data.error ?? 'network');
  return data;
}

async function postVoiceTurn(samples, signal) {
  signal.throwIfAborted();
  const controller = new AbortController();
  const cancel = () => controller.abort();
  signal.addEventListener('abort', cancel, { once: true });
  const timeout = setTimeout(cancel, 13_000);
  let events;
  let handedOff = false;
  const release = () => signal.removeEventListener('abort', cancel);
  try {
    const body = new FormData();
    const wav = new Blob([wavFromSpeech(samples)], { type: 'audio/wav' });
    body.set('file', wav, 'question.wav');
    if (compressVoiceTurn) {
      try {
        const gzip = await new Response(wav.stream().pipeThrough(new CompressionStream('gzip'))).blob();
        if (gzip.size < wav.size) body.set('file', new Blob([gzip], { type: 'application/gzip' }), 'question.wav.gz');
      } catch { /* The same turn can send its regular WAV on this browser. */ }
    }
    body.set('history', JSON.stringify(recentQuestions));
    // Keep the same deduplication key in the form to avoid an extra CORS
    // preflight on the first microphone turn.
    body.set('turnId', voiceRequestId());
    const response = await fetch(`${api}${OPEN_ROUTE}/voice-turn`, {
      method: 'POST', signal: controller.signal, body,
      headers: { Accept: VOICE_STREAM_TYPE },
    });
    if (!response.ok) {
      const problem = await response.json();
      throw new Error(problem.error ?? 'transcription_unavailable');
    }
    events = readVoiceEvents(response.body, { expectTranscript: true });
    const first = (await events.next()).value;
    if (first?.type !== 'transcript') throw new Error(first?.error ?? 'transcription_unavailable');
    if (!first.text) return { text: '', cloudTranscript: true };
    const remaining = {
      async *[Symbol.asyncIterator]() {
        try { yield* events; }
        finally { release(); }
      },
      return() {
        release();
        return events.return();
      },
    };
    handedOff = true;
    return { text: first.text, cloudTranscript: true, voiceEvents: remaining };
  } finally {
    clearTimeout(timeout);
    if (!handedOff) {
      release();
      await events?.return();
    }
  }
}

function showChatRoomStill() {
  // The player retains the final video frame. The mouth poses are aligned to its matching portrait.
  if (inRoom && roomStill.complete && roomStill.naturalWidth > 0) roomStill.hidden = false;
}

roomStill.addEventListener('load', showChatRoomStill);

function observeRoom() {
  const state = body.dataset.visitState;
  updateSubtitle();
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
  roomActions.prepend(replayGreeting, returnVillage);
  showPhase('idle', budgetDepleted ? errors.budget_limit : initialPrompt);
  if (adultChat) replayGreeting.focus({ preventScroll: true });
}

const visitObserver = new MutationObserver(observeRoom);
visitObserver.observe(body, { attributes: true, attributeFilter: ['data-visit-state'] });
observeRoom();

function updateSubtitle() {
  const state = body.dataset.visitState;
  // Keep the porch framing until the cut to Santa. Scale his mouth and hit area together.
  body.toggleAttribute('data-closeup', state === 'ended' || (state === 'playing' && visit.currentTime >= 3.57));
  const current = body.dataset.visitState === 'playing' && !visit.ended ?
    greetingCues.find(({ startSec, endSec }) => visit.currentTime >= startSec && visit.currentTime < endSec) : null;
  subtitle.hidden = !current;
  if (current && subtitle.textContent !== current.text) subtitle.textContent = current.text;
}
for (const event of ['timeupdate', 'seeking', 'ended', 'emptied']) visit.addEventListener(event, updateSubtitle);
const visitMedia = body.dataset.visitMedia ?? body.dataset.villageRelease;
async function loadCaptions() {
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const response = await fetch(`assets/${visitMedia}/timing.json`, {
        cache: attempt ? 'reload' : 'default',
      });
      if (!response.ok) continue;
      const timing = await response.json();
      if (!Array.isArray(timing.captions)) return;
      greetingCues = timing.captions;
      updateSubtitle();
      return;
    } catch { /* The video remains available if captions are offline. */ }
  }
}
void loadCaptions();

function readyAudio() {
  const Context = window.AudioContext ?? window.webkitAudioContext;
  if (!Context) return null;
  try {
    audioContext ??= new Context();
    if (audioContext.state !== 'running') audioContext.resume().catch(() => {});
  } catch { return null; }
  return audioContext;
}

async function decodeVoicePart(response, context, signal) {
  if (!context || signal.aborted || !hasAudio(response)) return null;
  try {
    const buffer = await context.decodeAudioData(fromBase64(response.audio).buffer);
    if (signal.aborted) return null;
    // Replay and both parts of a longer answer use the same finished samples
    // for the speaker and mouth animation. An EQ failure cannot mute a reply.
    try { return finishSantaVoice(buffer, response.reply, context, { matchHearth: body.hasAttribute('data-northlight') }); }
    catch { return matchVoiceLevel(buffer); }
  } catch (error) {
    if (!signal.aborted && ['EncodingError', 'InvalidCharacterError', 'NotSupportedError'].includes(error?.name)) {
      response.audio = null;
    }
    return null;
  }
}

async function say(response, signal, prepared) {
  const context = audioContext;
  if (response.parts) {
    const [lead, supplement] = response.parts;
    if (!lead) return false;
    const leadBuffer = decodeVoicePart(lead, context, signal);
    const supplementBuffer = supplement && decodeVoicePart(supplement, context, signal);
    if (!await say(lead, signal, leadBuffer)) return false;
    if (supplement && !signal.aborted) await say(supplement, signal, supplementBuffer);
    return true;
  }
  if (context && !signal.aborted) {
    const buffer = await (prepared ?? decodeVoicePart(response, context, signal));
    if (!buffer || signal.aborted) return false;
    try {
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
          let startsAt = context.currentTime;
          // A delayed onended event is not a failed start. Check the actual
          // audio clock before offering replay or rolling into the next turn.
          const timer = setTimeout(() => stop(!signal.aborted && context.currentTime >= startsAt + buffer.duration),
            (buffer.duration + 3) * 1000);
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
          try { startsAt = mouthMotion.playBuffer(buffer, context); } catch { /* Audio can play on its own. */ }
          try {
            node.start(startsAt);
            showPhase('speaking', '聖誕老公公正在說話');
          } catch { stop(false); }
        });
      }
    } catch { /* Keep the reply available as text if audio cannot play. */ }
  }
  return false;
}

async function readReply(response, controller) {
  if (controller.signal.aborted || !inRoom) return false;
  lastReply = response;
  reply.textContent = response.reply;
  const spoken = await say(response, controller.signal);
  if (controller.signal.aborted || !inRoom) return false;
  if (response.endSession) {
    clearSession();
    reply.textContent = response.reply;
    showPhase('idle', sessionEnded);
    return false;
  }
  return spoken;
}

async function readStreamReply(events, controller) {
  const { signal } = controller;
  const parts = [];
  const playedParts = [];
  let playback = Promise.resolve();
  let completion;
  try {
    for await (const event of events) {
      if (signal.aborted || !inRoom) break;
      if (event.type === 'error') throw new Error(event.error ?? 'network');
      if (event.type === 'done') {
        completion = event;
        break;
      }
      const part = { reply: event.reply, audio: event.audio };
      const first = parts.length === 0;
      parts.push(part);
      const buffer = decodeVoicePart(part, audioContext, signal);
      playback = playback.then(async () => {
        if (!inRoom || signal.aborted || (!first && !playedParts.length)) return;
        const audio = await buffer;
        if (!audio || !inRoom || signal.aborted) return;
        reply.textContent = part.reply;
        if (await say(part, signal, audio)) playedParts.push(part);
      });
    }
  } catch (error) {
    if (!parts.length || signal.aborted) throw error;
  }
  await playback;
  if (signal.aborted || !inRoom) return {};
  if (!parts.length || completion?.endSession) return { response: completion };

  // When nothing plays, keep the full approved text for the visible fallback.
  const spoken = playedParts.length > 0;
  const delivered = spoken ? playedParts : parts;
  const response = { reply: delivered.map((part) => part.reply).join(''), parts: delivered };
  lastReply = response;
  reply.textContent = response.reply;
  return { response, spoken };
}

async function recognizeOpenSpeech(recorded, listener, useCloud, signal) {
  if (!useCloud) return listener.finish();
  let localText;
  const local = listener?.finish().then((text) => { localText = text; return text; }, () => null);
  try {
    const cloud = streamVoiceTurn ? await postVoiceTurn(recorded, signal) :
      { text: await postTranscription(recorded, signal), cloudTranscript: true };
    // A completed local result can recover an empty GPT turn without another wait.
    if (!cloud.text && !signal.aborted && hasUsableVoiceText(localText)) return localText;
    return cloud;
  } catch (error) {
    if (signal.aborted) return null;
    if (Object.hasOwn(errors, error.message)) throw error;
    const fallback = listener ? await local :
      speechListener?.prepared ? await speechListener.listen(recorded) : null;
    if (hasUsableVoiceText(fallback)) return fallback;
    throw error;
  }
}

async function listenForSpeech(context, signal, openChat) {
  if (!context) {
    showPhase('opening', '正在開啟麥克風…');
    throw new Error('microphone');
  }
  showPhase('loading', '正在準備語音…');
  const useCloud = openChat && cloudTranscription;
  let listener;
  let loading;
  if (useCloud) {
    warmQuestionListener(OPEN_ROUTE);
    loading = speechListener;
  } else {
    listener = speechListener ??= openChat ? createQuestionListener() : createTopicListener();
    await listener.ready;
  }
  if (signal.aborted) return null;

  const maxSeconds = openChat ? OPEN_CHAT_CAPTURE_SECONDS : undefined;
  try {
    for (let attempt = 0; attempt < 2; attempt++) {
      if (loading?.prepared) listener = loading;
      listener?.reset?.();
      const earlierSamples = [];
      const streaming = openChat ? {
        onSamples(samples) {
          if (!listener && loading?.prepared) {
            listener = loading;
            listener.reset();
            earlierSamples.forEach((earlier) => listener.append(earlier));
            earlierSamples.length = 0;
          }
          if (listener) listener.append(samples);
          else if (loading && loading === speechListener) earlierSamples.push(samples);
        },
        speechEnding: () => listener?.ending() ?? 'pending',
        keepSamples: useCloud,
        allowOpeningPause: recentQuestions.length === 0,
      } : undefined;
      showPhase('opening', '正在開啟麥克風…');
      const capture = await recordSpeech(context, signal, maxSeconds, streaming);
      if (signal.aborted) return null;
      if (cloudTranscription && capture.inputKind) {
        voiceNote.textContent = 'AI 語音 · 18+ · ' + capture.inputKind + ' · OpenAI 轉錄';
      }
      showPhase('recording', attempt ? retryPrompt : '我在聽。說完停一下就好。');
      const recorded = await capture.result;
      if (signal.aborted || !recorded) return null;
      showPhase('recognizing', '正在辨識…');
      if (!openChat) return await listener.listen(recorded, recentTopics);
      const result = await recognizeOpenSpeech(recorded, listener, useCloud, signal);
      if (signal.aborted || hasUsableVoiceText(result?.cloudTranscript ? result.text : result)) return result;
    }
    return null;
  } finally {
    listener?.reset?.();
  }
}

async function doTurn({ topic: chosenTopic = null, automatic = false, retryAnswer = false } = {}) {
  if (!inRoom || operation || budgetDepleted) return;
  if (!automatic) options.open = false;
  const savedQuestion = retryAnswer ? retryQuestion : null;
  retryQuestion = null;
  chatActive = true;
  if (!automatic) reply.textContent = '';
  operation = new AbortController();
  const controller = operation;
  showPhase('checking', '正在準備聊天…');
  // Unlock playback in the touch handler before any network or model work.
  const context = readyAudio();
  void mouthMotion.prepare();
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
    const heard = chosenTopic ?? (openChat ? savedQuestion : null) ?? await listenForSpeech(context, controller.signal, openChat);
    if (controller.signal.aborted) {
      await heard?.voiceEvents?.return();
      return;
    }

    let turn, acknowledged;
    if (openChat) {
      const cloudTranscript = heard?.cloudTranscript === true;
      const question = readOpenQuestion(cloudTranscript ? heard.text : heard);
      if (question.error) {
        await heard?.voiceEvents?.return();
        showPhase('idle', errors[question.error]);
        return;
      }
      const understood = cloudTranscript ? question.text : resolveReindeerHomophone(question.text, recentQuestions);
      turn = { question: understood, history: recentQuestions, ...(cloudTranscript ? { cloudTranscript } : {}) };
      const preview = Array.from(understood).slice(0, 44).join('');
      acknowledged = `我聽到「${preview}${preview === understood ? '' : '…'}」`;
    } else if (isTopic(heard)) {
      turn = { topic: heard, recent: recentTopics };
      acknowledged = chosenTopic ? '聖誕老公公想一想…' : `聽到「${TOPIC_LABELS[heard]}」，爺爺想一想…`;
    } else {
      showPhase('idle', errors.bad_topic, true);
      return;
    }
    reply.textContent = '';
    showPhase('waiting', acknowledged);
    const timeout = setTimeout(() => {
      if (operation !== controller) return;
      controller.abort('timeout');
      stopSpeaker();
    }, openChat ? 72_000 : 48_000);
    let response, streamedPlayback;
    try {
      if (heard?.voiceEvents) {
        ({ response, spoken: streamedPlayback } = await readStreamReply(heard.voiceEvents, controller));
      } else {
        response = await postTurn(route, turn, controller.signal);
        if (response.voiceStream) {
          ({ response, spoken: streamedPlayback } = await readStreamReply(readVoiceEvents(response.voiceStream), controller));
        }
      }
    } finally { clearTimeout(timeout); }
    if (controller.signal.aborted || !inRoom) return;
    if (typeof response?.reply !== 'string' || !response.reply) throw new Error('network');
    if (openChat && response.retryVoice === true && !response.endSession) {
      retryQuestion = turn.cloudTranscript ? { text: turn.question, cloudTranscript: true } : turn.question;
      showPhase('idle', response.reply);
      return;
    }
    if (openChat) {
      const safeReply = readSantaReply(response.reply);
      if (!safeReply.error && !response.endSession) {
        recentQuestions = [...recentQuestions, { question: turn.question, reply: safeReply.text }].slice(-OPEN_CHAT_HISTORY_TURNS);
      }
    } else {
      recentTopics = [...recentTopics, turn.topic].slice(-MAX_RECENT_TOPICS);
    }
    const spoken = streamedPlayback ?? await readReply(response, controller);
    if (controller.signal.aborted || !inRoom) return;
    continueChat = spoken && !chosenTopic;
    if (!continueChat) showPhase('idle', spoken ? choosePrompt : playbackNotice(response), Boolean(chosenTopic));
  } catch (error) {
    if (controller.signal.aborted && controller.signal.reason !== 'timeout') return;
    if (error.message === 'budget_limit') {
      budgetDepleted = true;
      clearSession();
      showPhase('idle', errors.budget_limit);
      return;
    }
    if (error.message === 'voice_unavailable') {
      readiness = null;
      voiceRoute = null;
      speechListener?.dispose();
      speechListener = null;
    }
    if (phase === 'recognizing' && Object.hasOwn(errors, error.message)) {
      showPhase('idle', errors[error.message]);
    } else if (phase === 'recognizing' || phase === 'loading') {
      speechListener?.dispose();
      speechListener = null;
      showPhase('idle', voiceRoute === OPEN_ROUTE ? '語音辨識暫時開不起來。你可以再試一次。' : localVoiceError, true);
    } else if (phase === 'opening') {
      const permissionNotice = voiceRoute === OPEN_ROUTE ? '麥克風尚未開啟。請在瀏覽器允許麥克風後再試。' : micMessage;
      showPhase('idle', errors[error.message] ?? permissionNotice, true);
    } else {
      showPhase('idle', errors[error.message] ?? genericError, error.message === 'bad_topic');
    }
  } finally {
    finishTurn(controller, continueChat);
  }
}

let consentDelay;
function requestChat(retryAnswer = false) {
  if (!inRoom || budgetDepleted || document.hidden) return;
  if (voiceNotice && !chatActive) {
    if (!voiceNotice.open) {
      // A second tap at the same spot must not also accept the microphone prompt.
      clearTimeout(consentDelay);
      consent.disabled = true;
      voiceNotice.showModal();
      consentDelay = setTimeout(() => { consent.disabled = false; }, 650);
    }
    return;
  }
  void doTurn({ retryAnswer });
}
adultChat?.addEventListener('click', () => requestChat());
consent?.addEventListener('click', () => {
  if (!voiceNotice.open || document.hidden || !inRoom) return;
  voiceNotice.close();
  void doTurn();
});
mouth.addEventListener('click', () => requestChat());
startChat.addEventListener('click', () => {
  if (phase === 'waiting' && voiceRoute === OPEN_ROUTE) cancelTurn();
  requestChat(true);
});
topicChoices.addEventListener('click', ({ target }) => {
  const topic = target.closest('button')?.dataset.santaTopic;
  if (isTopic(topic)) void doTurn({ topic });
});
endChat.addEventListener('click', () => {
  clearSession({ keepReply: true });
  showPhase('idle', initialPrompt);
});
listenAgain.addEventListener('click', async () => {
  if (!hasAudio(lastReply) || !inRoom || (phase !== 'idle' && phase !== 'recording')) return;
  const wasListening = phase === 'recording';
  options.open = false;
  cancelTurn();
  readyAudio();
  chatActive = true;
  const controller = new AbortController();
  operation = controller;
  let resume = false;
  try {
    const played = await readReply(lastReply, controller);
    if (controller.signal.aborted || !inRoom) return;
    resume = wasListening && played;
    if (!resume) {
      chatActive = false;
      showPhase('idle', played ? initialPrompt : playbackNotice(lastReply));
    }
  } catch {
    if (operation === controller) {
      chatActive = false;
      showPhase('idle', genericError);
    }
  } finally {
    finishTurn(controller, resume);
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
  // WebKit can pause or rewind to zero when repeatedly seeking from EOF.
  // Reset its decoder inside the tap, before the player seeks and calls play().
  // The current room portrait stays visible until the first valid replay frame.
  if (adultChat && target.closest('#replay') && visit.ended && roomStill.naturalWidth &&
      /AppleWebKit/.test(navigator.userAgent) && !/Chrome\/|Chromium\//.test(navigator.userAgent)) {
    visit.load();
  }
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
