import { fromBase64, toBase64, wavFromPcm } from '../docs/wav.js';
import { prepareLiveConnection, TURN_RESERVATION } from './live.mjs';

const MODEL = 'gpt-realtime-2.1-mini';
const SAMPLE_RATE = 24_000;
const MAX_PCM_BYTES = SAMPLE_RATE * 2 * 14;
const MAX_TRANSCRIPT_LENGTH = 512;
const RESPONSE_TIMEOUT = 12_000;
const MAX_OUTPUT_TOKENS = 640;
const quietReply = (cost, extra) => ({ cost, transcript: '', audio: null, ...extra });

export function prepareRealtimeConnection(send, { signal, onTiming }) {
  const stop = new AbortController();
  const lifetime = signal ? AbortSignal.any([signal, stop.signal]) : stop.signal;
  const link = prepareLiveConnection(send, {
    signal: lifetime, onTiming, path: '/realtime?model=' + MODEL, timingName: 'realtime-connect',
  });
  // Overlap the voice-only handshake with transcription. No user input or
  // response request is sent until the caller finishes input moderation.
  const ready = link.take().then(socket => socket ? configure(socket, lifetime, onTiming) : null);
  let taken = false;
  let closing;
  return {
    async take() {
      const socket = await ready;
      if (taken || !socket || lifetime.aborted || socket.readyState >= 2) return null;
      taken = true;
      return socket;
    },
    close() {
      if (closing) return closing;
      stop.abort();
      closing = Promise.all([link.close(), ready.then(socket => {
        if (socket && !taken) {
          try { socket.close(1000, 'Unused voice session'); } catch { /* Closed upstream. */ }
        }
      })]);
      return closing;
    },
  };
}

function configure(socket, signal, onTiming) {
  const handshakeAt = performance.now();
  return new Promise(resolve => {
    const timer = setTimeout(fail, 6000);
    function finish(ok) {
      clearTimeout(timer);
      socket.removeEventListener('message', receive);
      socket.removeEventListener('error', fail);
      socket.removeEventListener('close', fail);
      signal.removeEventListener('abort', fail);
      if (!ok) {
        try { socket.close(1000, 'Voice setup cancelled'); } catch { /* Closed upstream. */ }
      }
      onTiming?.('realtime-configure', handshakeAt);
      resolve(ok ? socket : null);
    }
    function fail() { finish(false); }
    function receive(message) {
      try {
        const event = JSON.parse(message.data);
        if (event.type === 'session.updated') finish(true);
        else if (event.type === 'error') fail();
      } catch { fail(); }
    }
    try {
      socket.addEventListener('message', receive);
      socket.addEventListener('error', fail);
      socket.addEventListener('close', fail);
      signal.addEventListener('abort', fail, { once:true });
      socket.accept();
      if (signal.aborted) return fail();
      socket.send(JSON.stringify({
        type: 'session.update',
        session: {
          type: 'realtime', output_modalities: ['audio'],
          audio: {
            input: { turn_detection: null },
            output: { format: { type: 'audio/pcm', rate: SAMPLE_RATE }, voice: 'ash', speed: 1 },
          },
        },
      }));
    } catch { fail(); }
  });
}

function responseCost({ input_tokens: input, output_tokens: output, output_token_details: details } = {}) {
  if (!Number.isSafeInteger(input) || input < 0 || !Number.isSafeInteger(output) || output < 0) {
    return TURN_RESERVATION;
  }
  // Input is exclusively text. Charge uncached rates, in microdollars per token.
  const audio = details?.audio_tokens ?? output;
  if (!Number.isSafeInteger(audio) || audio < 0 || audio > output) return TURN_RESERVATION;
  const cost = Math.ceil(input * 0.6 + (output - audio) * 2.4 + audio * 20);
  return Math.min(cost, TURN_RESERVATION);
}

function readyAudio(pcm, written) {
  const samples = new DataView(pcm.buffer, 0, written);
  for (let offset = 0; offset < written; offset += 2) {
    if (Math.abs(samples.getInt16(offset, true)) < 260) continue;
    const start = Math.max(0, offset - SAMPLE_RATE * 2 * 0.06);
    return toBase64(wavFromPcm(pcm.subarray(start, written), SAMPLE_RATE));
  }
  return null;
}

// Only after the complete transcript passes review. A duplicated printed
// particle alone is not evidence of an extra spoken syllable. Require a
// separate short final sound after at least 220 ms of quiet in our mono WAV.
export function finishReviewedReply(reply, audio) {
  const original = { reply, audio };
  const duplicate = /([呀啊啦喔哦呢嘛唷])[\s，、,。…！!]+\1([。！!？?…]*)$/u.exec(reply);
  if (!audio || !duplicate || duplicate.index < 3) return original;
  const wav = fromBase64(audio);
  if (wav.length <= 44 || wav.length % 2) return original;
  const pcm = new Int16Array(wav.buffer, 44);
  const frame = SAMPLE_RATE / 100;
  let last = -1, gap = 0;
  for (let i = Math.floor(pcm.length / frame) - 1; i >= 0; i--) {
    let power = 0;
    for (let j = i * frame; j < (i + 1) * frame; j++) power += pcm[j] ** 2;
    if (power < 120 ** 2 * frame) {
      if (last >= 0) gap++;
      continue;
    }
    if (last < 0) last = i;
    if (gap >= 22) {
      const tail = last - i - gap;
      if (i < 60 || tail < 8 || tail > 38) return original;
      const end = (i + 1 + 10) * frame * 2;
      return {
        reply: reply.slice(0, duplicate.index + 1) + duplicate[2],
        audio: toBase64(wavFromPcm(wav.subarray(44, 44 + end), SAMPLE_RATE)),
      };
    }
    if (last - i > 38) return original;
    gap = 0;
  }
  return original;
}

export async function speakWithRealtime(send, {
  instructions, input, onTiming, signal, onTranscriptReady, connection, onBegin,
}) {
  const available = connection ?? prepareRealtimeConnection(send, { signal, onTiming });
  const socket = await available.take();
  if (!socket) {
    if (signal?.aborted) return quietReply(0);
    throw new Error('Realtime voice connection unavailable');
  }

  return new Promise((resolve, reject) => {
    const pcm = new Uint8Array(MAX_PCM_BYTES);
    let written = 0;
    let startedAt;
    let responseId;
    let itemId;
    let partIndex;
    let reviewedText;
    let ended = false;
    const deadline = setTimeout(() => {
      finish(null, quietReply(startedAt === undefined ? 0 : TURN_RESERVATION, { startTimedOut: true }));
    }, RESPONSE_TIMEOUT);

    function finish(error, result) {
      if (ended) return;
      ended = true;
      clearTimeout(deadline);
      signal?.removeEventListener('abort', cancel);
      socket.removeEventListener('message', receive);
      socket.removeEventListener('error', disconnected);
      socket.removeEventListener('close', disconnected);
      try { socket.close(1000, 'Voice turn finished'); } catch { /* Transport already closed. */ }
      if (error) reject(error);
      else resolve(result);
    }

    function cancel() {
      finish(null, quietReply(startedAt === undefined ? 0 : TURN_RESERVATION));
    }

    function disconnected() {
      finish(new Error('Realtime voice connection closed'));
    }

    function begin() {
      startedAt = performance.now();
      onBegin?.();
      socket.send(JSON.stringify({
        type: 'response.create',
        response: {
          conversation: 'none',
          output_modalities: ['audio'],
          instructions,
          input,
          reasoning: { effort: 'minimal' },
          max_output_tokens: MAX_OUTPUT_TOKENS,
          tool_choice: 'none',
        },
      }));
    }

    function identifyPart(event) {
      if (typeof event.item_id !== 'string' || event.item_id.length > 512 ||
          !Number.isSafeInteger(event.content_index) || event.content_index < 0) {
        throw new Error('Invalid Realtime audio identity');
      }
      itemId ??= event.item_id;
      partIndex ??= event.content_index;
      if (event.item_id !== itemId || event.content_index !== partIndex) {
        throw new Error('Mixed Realtime audio parts');
      }
    }

    function appendAudio(event) {
      identifyPart(event);
      if (typeof event.delta !== 'string' || event.delta.length > MAX_PCM_BYTES * 2) {
        throw new Error('Invalid Realtime audio packet');
      }
      const bytes = fromBase64(event.delta);
      if (bytes.length % 2 || written + bytes.length > pcm.length) throw new Error('Invalid Realtime audio length');
      pcm.set(bytes, written);
      written += bytes.length;
    }

    function complete(response) {
      onTiming?.('realtime-output', startedAt);
      const cost = responseCost(response.usage ?? undefined);
      if (response.status_details?.reason === 'content_filter') return finish(null, quietReply(cost, { blocked: true }));
      if (response.status !== 'completed') {
        const reason = response.status_details?.reason;
        const code = response.status_details?.error?.code;
        const marker = reason ?? code ?? response.status;
        if (typeof marker === 'string' && /^[a-z_]{1,48}$/u.test(marker)) {
          onTiming?.('realtime-' + marker.replaceAll('_', '-'), performance.now());
        }
        return finish(null, quietReply(cost, { startTimedOut: true }));
      }
      const item = response.output?.find((entry) => entry.id === itemId && entry.role === 'assistant');
      const part = item?.content?.[partIndex];
      const transcript = part?.transcript;
      if (part?.type !== 'output_audio' || typeof transcript !== 'string' || !transcript.trim() ||
          transcript.length > MAX_TRANSCRIPT_LENGTH) return finish(null, quietReply(cost));
      return finish(null, { cost, transcript, audio: readyAudio(pcm, written), finalized: true });
    }

    function receive(message) {
      try {
        const event = JSON.parse(message.data);
        if (event.type === 'error') throw new Error('Realtime rejected voice request');
        if (startedAt === undefined) return;
        if (event.type === 'response.created' && responseId === undefined) {
          responseId = event.response?.id;
          if (typeof responseId !== 'string' || responseId.length > 512) throw new Error('Invalid Realtime response');
          return;
        }
        if (!responseId) return;
        if (event.type === 'response.done' && event.response?.id === responseId) return complete(event.response);
        if (event.response_id !== responseId) return;
        if (event.type === 'response.output_audio.delta') appendAudio(event);
        if (event.type === 'response.output_audio_transcript.done') {
          identifyPart(event);
          if (!reviewedText && typeof event.transcript === 'string' &&
              event.transcript.trim() && event.transcript.length <= MAX_TRANSCRIPT_LENGTH) {
            reviewedText = event.transcript;
            onTranscriptReady?.(reviewedText);
          }
        }
      } catch (error) {
        finish(error);
      }
    }

    try {
      socket.addEventListener('message', receive);
      socket.addEventListener('error', disconnected);
      socket.addEventListener('close', disconnected);
      signal?.addEventListener('abort', cancel, { once: true });
      if (signal?.aborted) return cancel();
      begin();
    } catch (error) {
      finish(error);
    }
  });
}
