import test from 'node:test';
import assert from 'node:assert/strict';
import { prepareRealtimeConnection } from '../worker/realtime.mjs';
import * as recorder from '../docs/voice-recorder.js';

const virtual = {kind:'audioinput', deviceId:'v', label:'麥克風 (DeskIn(R) Virtual Audio Device)'};
const array = {kind:'audioinput', deviceId:'a', label:'Microphone Array (Intel)'};
const usb = {kind:'audioinput', deviceId:'u', label:'USB microphone'};
const output = {kind:'audiooutput', deviceId:'q', label:'Intel'};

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
