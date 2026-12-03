import { fromBase64, toBase64, wavFromPcm } from '../docs/wav.js';

const MODEL = 'gpt-live-1.1';
const VOICE = 'cedar';
const RATE = 24_000;
const SAMPLE_BYTES = 2;
const BYTES_PER_MS = RATE * SAMPLE_BYTES / 1_000;
const FRAME_MS = 100;
const TURN_MS = 18_000;
const FINALIZE_MS = 2_000;
const MAX_AUDIO_BYTES = (TURN_MS + FINALIZE_MS) * BYTES_PER_MS;
const QUIET_FRAME = toBase64(new Uint8Array(FRAME_MS * BYTES_PER_MS));
const AUDIBLE_LEVEL = 260;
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

export async function speakWithLive(send, { instructions, input }) {
  const controller = new AbortController();
  const connectTimer = setTimeout(() => controller.abort(), 9_000);
  let upgrade;
  try {
    upgrade = await send('/live/sessions', {
      headers: { Upgrade: 'websocket' }, signal: controller.signal,
    });
  } finally {
    clearTimeout(connectTimer);
  }
  const socket = upgrade.webSocket;
  if (upgrade.status !== 101 || !socket) throw new Error('GPT-Live connection failed');

  return new Promise((resolve, reject) => {
    const pcm = new Uint8Array(MAX_AUDIO_BYTES);
    let written = 0;
    let firstVoice = -1;
    let endVoice = 0;
    let transcript = '';
    let started = false;
    let closing = false;
    let complete = false;
    let ended = false;
    let tick;
    let closeTimer;
    const deadline = setTimeout(() => {
      if (!started) finish(new Error('GPT-Live startup timed out'));
      else requestClose(false);
    }, TURN_MS);

    function finish(error, result) {
      if (ended) return;
      ended = true;
      clearTimeout(deadline);
      clearTimeout(closeTimer);
      clearInterval(tick);
      try { socket.close(1000, 'Voice turn finished'); } catch { /* Transport already closed. */ }
      if (error) reject(error);
      else resolve(result);
    }

    function collected(seconds, blocked = false) {
      const cost = Number.isFinite(seconds) && seconds >= 0 && seconds <= RESERVED_SECONDS
        ? costFor(seconds) : TURN_RESERVATION;
      if (!complete || blocked) return { cost, transcript: '', audio: null, blocked };
      const begin = Math.max(0, firstVoice - 120 * BYTES_PER_MS);
      const end = Math.min(written, endVoice + 220 * BYTES_PER_MS);
      return {
        cost, transcript, blocked,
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
      clearInterval(tick);
      closeTimer = setTimeout(() => finish(null, collected()), FINALIZE_MS);
      try { sendEvent({ type: 'session.close' }); } catch { finish(null, collected()); }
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
        if (Math.abs(samples.getInt16(i, true)) >= AUDIBLE_LEVEL) {
          if (firstVoice < 0) firstVoice = written + i;
          endVoice = written + i + SAMPLE_BYTES;
        }
      }
      written += chunk.length;
      const tailMs = /[。！？.!?]\s*$/u.test(transcript) ? 850 : 1_250;
      if (firstVoice >= 0 && written - endVoice >= tailMs * BYTES_PER_MS) requestClose(true);
    }

    socket.addEventListener('message', ({ data }) => {
      if (ended) return;
      try {
        const event = JSON.parse(data);
        switch (event.type) {
          case 'session.started':
            if (started) break;
            if (event.session?.model !== MODEL || event.session?.audio?.output?.voice !== VOICE) {
              throw new Error('Unexpected GPT-Live model or voice');
            }
            started = true;
            tick = setInterval(clockVoice, FRAME_MS);
            clockVoice();
            break;
          case 'session.output_audio.delta':
            if (!closing || complete) collectAudio(event.delta);
            break;
          case 'session.output_transcript.delta':
            transcript += event.delta;
            if (transcript.length > 512) requestClose(false);
            break;
          case 'session.closed':
            finish(null, collected(event.usage?.seconds, event.reason === 'content'));
            break;
          case 'error':
            throw new Error('GPT-Live event rejected');
        }
      } catch (error) {
        finish(error);
      }
    });
    socket.addEventListener('close', () => {
      if (complete) finish(null, collected());
      else finish(new Error('GPT-Live connection closed'));
    });
    socket.addEventListener('error', () => finish(new Error('GPT-Live connection interrupted')));
    try {
      socket.accept();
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
