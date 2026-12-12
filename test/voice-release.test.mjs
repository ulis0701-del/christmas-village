import test from 'node:test';
import assert from 'node:assert/strict';
import { prepareRealtimeConnection, finishReviewedReply } from '../worker/realtime.mjs';
import { fromBase64, toBase64, wavFromPcm } from '../docs/wav.js';
import * as recorder from '../docs/voice-recorder.js';

const virtual = {kind:'audioinput', deviceId:'v', label:'麥克風 (DeskIn(R) Virtual Audio Device)'};
const array = {kind:'audioinput', deviceId:'a', label:'Microphone Array (Intel)'};
const usb = {kind:'audioinput', deviceId:'u', label:'USB microphone'};
const output = {kind:'audiooutput', deviceId:'q', label:'Intel'};

test('shorten only an isolated duplicate final particle, with matching approved text and audio', () => {
  const samples = new Int16Array(24000 * 2);
  samples.fill(4200, 0, 30000);
  samples.fill(3000, 39000, 44400);
  const encode = () => toBase64(wavFromPcm(new Uint8Array(samples.buffer), 24000));
  const audio = encode();
  const reply = '我喝熱可可呀、呀。';
  const fixed = finishReviewedReply(reply, audio);
  assert.equal(fixed.reply, '我喝熱可可呀。');
  const bytes = fromBase64(fixed.audio);
  assert.ok(bytes.length > 60044 && bytes.length < 78044);
  assert.equal(new DataView(bytes.buffer).getUint32(40, true), bytes.length - 44);
  for (const line of ['我喝熱可可呀。', '小鈴鐺，叮、叮。', '呀、呀。', '好呀，明天去呀。']) {
    assert.deepEqual(finishReviewedReply(line, audio), { reply:line, audio });
  }
  samples.fill(1500);
  const continuous = encode();
  assert.deepEqual(finishReviewedReply(reply, continuous), { reply, audio:continuous });
  assert.deepEqual(finishReviewedReply(reply, null), { reply, audio:null });
});

test('avoid DeskIn, keep selected real mics and never guess between unrelated devices', () => {
  const pick = recorder.preferredMicrophone;
  assert.equal(pick(virtual.label, [virtual, output, array]), 'a');
  assert.equal(pick(virtual.label, [usb, array, {...array, deviceId:'default'}]), 'default');
  assert.equal(pick(usb.label, [array, usb]), null);
  assert.equal(pick(virtual.label, [virtual, output]), null);
  assert.equal(pick(virtual.label, [virtual, {...usb}, {...usb, deviceId:'other'}]), null);
  assert.equal(pick('', [array]), null);
});

test('preconfigure voice while waiting for transcription, without sending a question or starting a reply', async () => {
  const messages = [];
  let closed = 0;
  const socket = Object.assign(new EventTarget(), {
    accept() {}, close() { closed++; },
    send(raw) {
      messages.push(JSON.parse(raw));
      queueMicrotask(() => socket.dispatchEvent(new MessageEvent('message', {data:'{"type":"session.updated"}'})));
    },
  });
  const connection = prepareRealtimeConnection(async () => ({status:101,webSocket:socket}), {});
  await new Promise(resolve => setImmediate(resolve));
  await connection.close();
  assert.equal(closed, 1);
  assert.deepEqual(messages.map(event => event.type), ['session.update']);
  assert.equal(messages[0].session.audio.output.voice, 'ash');
  assert.equal(messages[0].session.audio.output.speed, 1);
  assert.equal(messages[0].session.instructions, undefined);
});
