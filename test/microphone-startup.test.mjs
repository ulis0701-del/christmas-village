import assert from 'node:assert/strict';
import test from 'node:test';
import { setImmediate } from 'node:timers/promises';
import { recordSpeech } from '../docs/voice-recorder.js';

function setup(t) {
  const permission = Promise.withResolvers();
  const worklet = Promise.withResolvers();
  let requested = 0;
  let stops = 0;
  const track = new EventTarget();
  track.readyState = 'live';
  track.stop = () => {
    stops++;
    track.readyState = 'ended';
  };
  const stream = { getTracks: () => [track], getAudioTracks: () => [track] };
  const actual = Object.getOwnPropertyDescriptor(globalThis, 'navigator');
  Object.defineProperty(globalThis, 'navigator', {
    configurable: true,
    value: { mediaDevices: { getUserMedia: () => { requested++; return permission.promise; } } },
  });
  t.after(() => Object.defineProperty(globalThis, 'navigator', actual));
  const context = {
    audioWorklet: { addModule: () => worklet.promise },
    createMediaStreamSource: () => assert.fail('A cancelled or lost microphone must never start recording'),
  };
  return { context, permission, worklet, stream, track, requested: () => requested, stops: () => stops };
}

test('cancelling while the recorder module loads never leaves the microphone open', async (t) => {
  const device = setup(t);
  const signal = new AbortController();
  const opening = recordSpeech(device.context, signal.signal);
  let done = false;
  const cancelled = assert.rejects(opening, { name: 'AbortError' }).then(() => { done = true; });
  device.permission.resolve(device.stream);
  await setImmediate();
  signal.abort();
  await setImmediate();
  const pending = { done, requested: device.requested() };
  device.worklet.resolve();
  await cancelled;
  assert.deepEqual(pending, { done: true, requested: 0 });
  assert.equal(device.stops(), 0);
});

test('a permission grant that arrives after cancellation immediately stops its stream', async (t) => {
  const device = setup(t);
  const signal = new AbortController();
  device.worklet.resolve();
  const opening = recordSpeech(device.context, signal.signal);
  let done = false;
  const cancelled = assert.rejects(opening, { name: 'AbortError' }).then(() => { done = true; });
  await setImmediate();
  assert.equal(device.requested(), 1);
  signal.abort();
  await setImmediate();
  const settledBeforeGrant = done;
  device.permission.resolve(device.stream);
  await cancelled;
  await setImmediate();
  assert.equal(settledBeforeGrant, true);
  assert.equal(device.track.readyState, 'ended');
  assert.equal(device.stops(), 1);
});

test('a microphone disconnected during permission does not start a silent recording', async (t) => {
  const device = setup(t);
  device.worklet.resolve();
  device.track.readyState = 'ended';
  device.permission.resolve(device.stream);
  await assert.rejects(recordSpeech(device.context, new AbortController().signal), { message: 'microphone_lost' });
  assert.equal(device.stops(), 1);
});

test('near-simultaneous grant and cancellation release exactly one microphone', async (t) => {
  for (const grantFirst of [true, false]) {
    await t.test(grantFirst ? 'grant then cancel' : 'cancel then grant', async (scenario) => {
      const device = setup(scenario);
      const signal = new AbortController();
      device.worklet.resolve();
      const opening = recordSpeech(device.context, signal.signal);
      const cancelled = assert.rejects(opening, { name: 'AbortError' });
      await setImmediate();
      assert.equal(device.requested(), 1);
      if (grantFirst) {
        device.permission.resolve(device.stream);
        await Promise.resolve();
        signal.abort();
      } else {
        signal.abort();
        device.permission.resolve(device.stream);
      }
      await cancelled;
      await setImmediate();
      assert.equal(device.stops(), 1);
    });
  }
});
