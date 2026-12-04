import { OPEN_CHAT_REPLY_LIMIT } from './open-chat-turn.js?v=11';

export const VOICE_STREAM_TYPE = 'application/x-ndjson';
export const VOICE_REPLY_AUDIO_LIMIT = 1_500_000;
const LINE_LIMIT = VOICE_REPLY_AUDIO_LIMIT + 4096;

export async function* readVoiceEvents(body) {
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
        if (event?.type === 'done' || event?.type === 'error') {
          yield event;
          return;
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
