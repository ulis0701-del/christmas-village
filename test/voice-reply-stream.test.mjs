import assert from 'node:assert/strict';
import test from 'node:test';
import { readVoiceEvents } from '../docs/voice-reply-stream.js';

const encode = new TextEncoder();
const part = { type: 'part', reply: '麋鹿會長冬毛喔。', audio: 'a'.repeat(64) };
const line = (event) => encode.encode(JSON.stringify(event) + '\n');

function fixture() {
  let source;
  let cancelled = false;
  const body = new ReadableStream({
    start(controller) { source = controller; },
    cancel() { cancelled = true; },
  });
  return { body, source, cancelled: () => cancelled };
}

test('starts handling the first complete voice part before the stream finishes', async () => {
  const input = fixture();
  const events = readVoiceEvents(input.body);
  const first = events.next();
  const bytes = line(part);
  const split = bytes.findIndex((byte) => byte > 127) + 1;
  input.source.enqueue(bytes.slice(0, split));
  input.source.enqueue(bytes.slice(split));
  assert.deepEqual(await first, { done: false, value: part });

  input.source.enqueue(line({ type: 'done' }));
  input.source.close();
  assert.deepEqual(await events.next(), { done: false, value: { type: 'done' } });
  assert.equal((await events.next()).done, true);
});

test('rejects a stream that finishes mid-record after a delivered part', async () => {
  const input = fixture();
  input.source.enqueue(line(part));
  input.source.enqueue(encode.encode('{"type":"par'));
  input.source.close();
  const events = readVoiceEvents(input.body);
  assert.deepEqual((await events.next()).value, part);
  await assert.rejects(events.next(), /Voice response stream/);
});

test('stops reading unbounded or excess voice parts', async () => {
  const input = fixture();
  input.source.enqueue(line(part));
  input.source.enqueue(line(part));
  input.source.enqueue(line(part));
  const events = readVoiceEvents(input.body);
  assert.deepEqual((await events.next()).value, part);
  assert.deepEqual((await events.next()).value, part);
  await assert.rejects(events.next(), /Voice response stream/);
  assert.equal(input.cancelled(), true);
});

test('dropping the reader after a part cancels further audio delivery', async () => {
  const input = fixture();
  input.source.enqueue(line(part));
  const events = readVoiceEvents(input.body);
  assert.deepEqual((await events.next()).value, part);
  await events.return();
  assert.equal(input.cancelled(), true);
});

test('a combined turn requires the transcript exactly once before any audio', async () => {
  for (const frames of [
    [part],
    [{ type: 'transcript', text: '麋鹿吃什麼？' }, { type: 'transcript', text: '其他文字' }],
  ]) {
    const input = fixture();
    for (const frame of frames) input.source.enqueue(line(frame));
    const events = readVoiceEvents(input.body, { expectTranscript: true });
    if (frames.length === 2) assert.equal((await events.next()).value.type, 'transcript');
    await assert.rejects(events.next(), /Voice response stream/);
    assert.equal(input.cancelled(), true);
  }
});
