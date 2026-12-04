import { fromBase64, toBase64, wavFromPcm } from '../docs/wav.js';

const MODEL = 'gpt-live-1.1';
const VOICE = 'cedar';
const RATE = 24_000;
const SAMPLE_BYTES = 2;
const BYTES_PER_MS = RATE * SAMPLE_BYTES / 1_000;
const FRAME_MS = 100;
const TURN_MS = 18_000;
const FIRST_VOICE_MS = 6_000;
const FINALIZE_MS = 2_000;
const MAX_AUDIO_BYTES = (TURN_MS + FINALIZE_MS) * BYTES_PER_MS;
const MAX_TRANSCRIPT_LENGTH = 512;
const MAX_EVENT_ID_LENGTH = 512;
const QUIET_FRAME = toBase64(new Uint8Array(FRAME_MS * BYTES_PER_MS));
const AUDIBLE_LEVEL = 260;
const SHORT_TAIL_MS = 600;
const SENTENCE_TAIL_MS = 850;
const OTHER_TAIL_MS = 1_250;
const TRANSCRIPT_STABLE_MS = 400;
const PHRASE_PAUSE_MS = 340;
const SENTENCE_END = /[。！？.!?][」』）”’"')]*\s*$/u;
const ONE_SENTENCE = /^[^。！？.!?]+[。！？.!?][」』）”’"')]*\s*$/u;
const SPOKEN_TEXT = /[^\p{P}\p{Z}\s]/u;
const ACTIVE_RATE_PER_MINUTE = 50_000; // USD $0.05, in microdollars.
const RESERVED_SECONDS = (TURN_MS + FINALIZE_MS) / 1_000 + 3;
const costFor = (seconds) => Math.ceil(seconds * ACTIVE_RATE_PER_MINUTE / 60);
export const TURN_RESERVATION = costFor(RESERVED_SECONDS);

export function liveMessage(role, text) {
  return {
    type: 'message', role,
    content: [{ type: role === 'assistant' ? 'output_text' : 'input_text', text }],
  };
}

const noVoice = (cost, blocked = false) => ({ cost, transcript: '', audio: null, blocked });

async function connectLive(send, signal, onTiming, path = '/live/sessions', timingName = 'live-connect') {
  if (signal?.aborted) return null;
  const connectAt = performance.now();
  const controller = new AbortController();
  const connectTimer = setTimeout(() => controller.abort(), 9_000);
  const cancelConnect = () => controller.abort(signal.reason);
  let upgrade;
  signal?.addEventListener('abort', cancelConnect, { once: true });
  try {
    upgrade = await send(path, {
      headers: { Upgrade: 'websocket' }, signal: controller.signal,
    });
  } catch (error) {
    if (signal?.aborted) return null;
    throw error;
  } finally {
    clearTimeout(connectTimer);
    // Once upgraded, the established socket needs its own close handshake.
    signal?.removeEventListener('abort', cancelConnect);
    onTiming?.(timingName, connectAt);
  }
  const socket = upgrade.webSocket;
  if (upgrade.status !== 101 || !socket) {
    if (signal?.aborted) return null;
    throw new Error('Voice connection failed');
  }
  return socket;
}

function closeUnusedSocket(socket) {
  if (!socket || socket.readyState >= 2) return;
  try {
    socket.accept();
    socket.close(1000, 'Unused voice connection');
  } catch { /* The transport may already have closed. */ }
}

export function prepareLiveConnection(send, { signal, onTiming, path, timingName }) {
  // Upgrade while input is checked. The conversation is supplied only once the socket is taken.
  const preparation = new AbortController();
  const lifetime = signal ? AbortSignal.any([signal, preparation.signal]) : preparation.signal;
  const pending = connectLive(send, lifetime, onTiming, path, timingName).catch(() => null);
  let taken = false;
  let closing;
  return {
    async take() {
      if (taken) return null;
      taken = true;
      const socket = await pending;
      if (lifetime.aborted || socket?.readyState >= 2) {
        closeUnusedSocket(socket);
        return null;
      }
      return socket;
    },
    close() {
      if (closing) return closing;
      preparation.abort();
      closing = pending.then((socket) => {
        if (taken) return;
        taken = true;
        closeUnusedSocket(socket);
      });
      return closing;
    },
  };
}

export async function speakWithLive(send, {
  instructions, input, onTiming, onTranscriptReady, signal, connection, shortReplyTail = true,
}) {
  if (signal?.aborted) return noVoice(0);
  const socket = (await connection?.take()) ?? await connectLive(send, signal, onTiming);
  if (!socket) return noVoice(0);

  return new Promise((resolve, reject) => {
    const handshakeAt = performance.now();
    const pcm = new Uint8Array(MAX_AUDIO_BYTES);
    let written = 0;
    let firstVoice = -1;
    let endVoice = 0;
    let transcript = '';
    const transcriptEvents = new Map();
    let lastTextByte = 0;
    let lastTextEnd = 0;
    let timedTranscript = true;
    let awaitingWords = false;
    let reviewStarted = false;
    let startTimedOut = false;
    let startedAt;
    let closingAt;
    let closing = false;
    let complete = false;
    let ended = false;
    let tick;
    let firstVoiceTimer;
    let closeTimer;
    const deadline = setTimeout(() => {
      if (startedAt === undefined) finish(new Error('GPT-Live startup timed out'));
      else requestClose(false);
    }, TURN_MS);

    function finish(error, result) {
      if (ended) return;
      ended = true;
      clearTimeout(deadline);
      clearTimeout(firstVoiceTimer);
      clearTimeout(closeTimer);
      clearInterval(tick);
      signal?.removeEventListener('abort', cancelTurn);
      if (closingAt !== undefined) onTiming?.('live-finalize', closingAt);
      try { socket.close(1000, 'Voice turn finished'); } catch { /* Transport already closed. */ }
      if (error) reject(error);
      else resolve(result);
    }

    function collected(seconds, blocked = false, finalized = false) {
      const cost = Number.isFinite(seconds) && seconds >= 0 && seconds <= RESERVED_SECONDS
        ? costFor(seconds) : TURN_RESERVATION;
      if (startTimedOut && !blocked) return { ...noVoice(cost), startTimedOut: true };
      if (!complete || blocked) return noVoice(cost, blocked);
      const begin = Math.max(0, firstVoice - 120 * BYTES_PER_MS);
      const end = Math.min(written, endVoice + 220 * BYTES_PER_MS);
      return {
        cost, transcript, blocked, finalized,
        audio: firstVoice < 0 ? null : toBase64(wavFromPcm(pcm.subarray(begin, end), RATE)),
      };
    }

    function sendEvent(event) {
      socket.send(JSON.stringify(event));
    }

    function requestClose(hasCompleteReply) {
      if (closing || ended) return;
      closing = true;
      complete = hasCompleteReply;
      clearTimeout(deadline);
      clearTimeout(firstVoiceTimer);
      clearInterval(tick);
      clearTimeout(closeTimer);
      closingAt = performance.now();
      if (startedAt !== undefined) onTiming?.('live-output', startedAt);
      closeTimer = setTimeout(() => finish(null, collected()), FINALIZE_MS);
      try { sendEvent({ type: 'session.close' }); } catch { finish(null, collected()); }
    }

    function cancelTurn() {
      // The response is abandoned, but final usage is still needed. During the
      // startup handshake wait briefly for session.started before sending close.
      complete = false;
      if (closing || ended) return;
      if (startedAt !== undefined) {
        requestClose(false);
      } else {
        clearTimeout(deadline);
        closeTimer = setTimeout(() => finish(null, collected()), FINALIZE_MS);
      }
    }

    function clockVoice() {
      // The Live WebSocket advances on PCM frames. These are synthetic zeroes, not captured speech.
      if (closing || ended) return;
      try { sendEvent({ type: 'session.input_audio.append', audio: QUIET_FRAME }); }
      catch (error) { finish(error); }
    }

    function collectAudio(delta) {
      if (delta.length > MAX_AUDIO_BYTES * 2) throw new Error('Oversize GPT-Live packet');
      const chunk = fromBase64(delta);
      if (chunk.length % SAMPLE_BYTES || written + chunk.length > pcm.length) {
        throw new Error('Invalid GPT-Live audio length');
      }
      pcm.set(chunk, written);
      const samples = new DataView(chunk.buffer, chunk.byteOffset, chunk.byteLength);
      for (let i = 0; i < chunk.length; i += SAMPLE_BYTES) {
        if (Math.abs(samples.getInt16(i, true)) < AUDIBLE_LEVEL) continue;
        const offset = written + i;
        if (firstVoice < 0) {
          firstVoice = offset;
          clearTimeout(firstVoiceTimer);
          if (startedAt !== undefined) onTiming?.('live-first-voice', startedAt);
        } else if (offset - endVoice >= PHRASE_PAUSE_MS * BYTES_PER_MS &&
                   offset - lastTextByte >= TRANSCRIPT_STABLE_MS * BYTES_PER_MS && SENTENCE_END.test(transcript)) {
          awaitingWords = true;
        }
        if (closing && complete) {
          onTiming?.('live-audio-after-close', closingAt);
          complete = false;
        }
        endVoice = offset + SAMPLE_BYTES;
      }
      written += chunk.length;
      considerReview();
      considerClose();
    }

    function collectTranscript({ delta, event_id: id, start_ms: start, end_ms: end }) {
      if (typeof delta !== 'string') throw new Error('Invalid GPT-Live transcript delta');
      if (!delta) return;
      const startMs = Number.isSafeInteger(start) ? start : null;
      const endMs = Number.isSafeInteger(end) ? end : null;
      const key = typeof id === 'string' && id.length > 0 && id.length <= MAX_EVENT_ID_LENGTH ? id : null;
      const previous = key && transcriptEvents.get(key);
      if (previous?.delta === delta && previous.startMs === startMs && previous.endMs === endMs) return;
      if (previous || transcript.length + delta.length > MAX_TRANSCRIPT_LENGTH) {
        complete = false;
        requestClose(false);
        return;
      }
      // Only nonempty deltas within the transcript budget can add an ID.
      if (key) transcriptEvents.set(key, { delta, startMs, endMs });
      transcript += delta;
      if (!delta.trim()) return;
      lastTextByte = written;
      timedTranscript &&= startMs !== null && endMs !== null &&
        startMs >= 0 && endMs >= startMs && endMs >= lastTextEnd;
      if (timedTranscript) lastTextEnd = endMs;
      if (SPOKEN_TEXT.test(delta)) {
        awaitingWords = false;
        if (closing && complete) {
          onTiming?.('live-transcript-after-close', closingAt);
          complete = false;
        }
      }
      considerReview();
    }

    function isShortSentence() {
      return timedTranscript && ONE_SENTENCE.test(transcript) && SPOKEN_TEXT.test(transcript);
    }

    function considerReview() {
      if (!onTranscriptReady || reviewStarted || firstVoice < 0 || closing || !isShortSentence()) return;
      reviewStarted = true;
      onTranscriptReady(transcript);
    }

    function considerClose() {
      if (closing || firstVoice < 0) return;
      const quietMs = (written - endVoice) / BYTES_PER_MS;
      if (awaitingWords) {
        if (quietMs >= OTHER_TAIL_MS) {
          onTiming?.('live-missing-words', startedAt);
          requestClose(false);
        }
        return;
      }

      // Primary WebSocket PCM has no session timestamps or done event. Establish
      // silence in the audio stream and caption stability on the received PCM clock.
      const punctuated = SENTENCE_END.test(transcript);
      const transcriptAgeMs = (written - lastTextByte) / BYTES_PER_MS;
      const stable = transcriptAgeMs >= TRANSCRIPT_STABLE_MS;
      let tailMs = punctuated ? SENTENCE_TAIL_MS : OTHER_TAIL_MS;
      if (shortReplyTail && stable && isShortSentence()) tailMs = SHORT_TAIL_MS;
      if (quietMs >= tailMs && stable) requestClose(true);
    }

    socket.addEventListener('message', ({ data }) => {
      if (ended) return;
      try {
        const event = JSON.parse(data);
        switch (event.type) {
          case 'session.started':
            if (startedAt !== undefined) break;
            if (event.session?.model !== MODEL || event.session?.audio?.output?.voice !== VOICE) {
              throw new Error('Unexpected GPT-Live model or voice');
            }
            startedAt = performance.now();
            onTiming?.('live-start', handshakeAt);
            if (signal?.aborted) requestClose(false);
            else {
              firstVoiceTimer = setTimeout(() => {
                startTimedOut = true;
                onTiming?.('live-voice-start-timeout', startedAt);
                requestClose(false);
              }, FIRST_VOICE_MS);
              tick = setInterval(clockVoice, FRAME_MS);
              clockVoice();
            }
            break;
          case 'session.output_audio.delta':
            if (!signal?.aborted && (!closing || complete)) collectAudio(event.delta);
            break;
          case 'session.output_transcript.delta':
            if (!signal?.aborted && (!closing || complete)) collectTranscript(event);
            break;
          case 'session.closed':
            finish(null, collected(event.usage?.seconds, event.reason === 'content', event.reason === 'close_requested'));
            break;
          case 'error':
            if (!signal?.aborted) throw new Error('GPT-Live event rejected');
            break;
        }
      } catch (error) {
        finish(error);
      }
    });
    socket.addEventListener('close', () => {
      if (complete || signal?.aborted) finish(null, collected());
      else finish(new Error('GPT-Live connection closed'));
    });
    socket.addEventListener('error', () => finish(new Error('GPT-Live connection interrupted')));
    try {
      socket.accept();
      if (signal?.aborted) return finish(null, noVoice(0));
      signal?.addEventListener('abort', cancelTurn, { once: true });
      sendEvent({ type: 'session.start', session: {
        model: MODEL, instructions, input, store: false,
        audio: { format: { type: 'audio/pcm', rate: RATE }, output: { voice: VOICE } },
        delegation: { type: 'client' },
      } });
    } catch (error) {
      finish(error);
    }
  });
}
