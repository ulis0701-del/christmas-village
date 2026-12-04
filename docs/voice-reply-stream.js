import { OPEN_CHAT_QUESTION_LIMIT, OPEN_CHAT_REPLY_LIMIT } from './open-chat-turn.js?v=13';

export const VOICE_STREAM_TYPE = 'application/x-ndjson';
export const VOICE_REPLY_AUDIO_LIMIT = 1_500_000;
const LINE_LIMIT = VOICE_REPLY_AUDIO_LIMIT + 4096;

export async function* readVoiceEvents(body, { expectTranscript = false } = {}) {
  if (!body) throw new Error('Voice response stream unavailable');
  const reader = body.getReader();
  const decoder = new TextDecoder('utf-8', { fatal: true });
  let pending = '';
  let parts = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) throw new Error('Voice response stream ended early');
      pending += decoder.decode(value, { stream: true });
      let newline = pending.indexOf('\n');
      while (newline >= 0) {
        if (newline > LINE_LIMIT) throw new Error('Voice response stream is oversized');
        const event = JSON.parse(pending.slice(0, newline));
        pending = pending.slice(newline + 1);
        if (event?.type === 'error' || event?.type === 'done' && !expectTranscript) {
          yield event;
          return;
        }
        if (expectTranscript) {
          if (event?.type !== 'transcript' || typeof event.text !== 'string' ||
              Array.from(event.text).length > OPEN_CHAT_QUESTION_LIMIT) {
            throw new Error('Voice response stream is missing the transcript');
          }
          expectTranscript = false;
          yield event;
          newline = pending.indexOf('\n');
          continue;
        }
        if (event?.type !== 'part' || ++parts > 2 ||
            typeof event.reply !== 'string' || !event.reply.trim() ||
            Array.from(event.reply).length > OPEN_CHAT_REPLY_LIMIT ||
            typeof event.audio !== 'string' || event.audio.length <= 60 || event.audio.length > VOICE_REPLY_AUDIO_LIMIT) {
          throw new Error('Voice response stream contains an invalid part');
        }
        yield event;
        newline = pending.indexOf('\n');
      }
      if (pending.length > LINE_LIMIT) throw new Error('Voice response stream is oversized');
    }
  } finally {
    void reader.cancel().catch(() => {});
    reader.releaseLock();
  }
}
