import assert from 'node:assert/strict';
import test from 'node:test';
import { setImmediate } from 'node:timers/promises';
import { recordSpeech } from '../docs/voice-recorder.js';
import { RECORD_RATE } from '../docs/wav.js';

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

function connectInput(t, device) {
  let port;
  const makeNode = () => ({ connect: (next) => next, disconnect() {} });
  Object.assign(device.context, {
    sampleRate: RECORD_RATE,
    createMediaStreamSource: makeNode,
    createGain: () => ({ ...makeNode(), gain: {} }),
  });
  const original = globalThis.AudioWorkletNode;
  globalThis.AudioWorkletNode = class {
    constructor() {
      this.port = port = { close() {} };
      Object.assign(this, makeNode());
    }
  };
  t.after(() => { globalThis.AudioWorkletNode = original; });
  device.worklet.resolve();
  device.permission.resolve(device.stream);
  return (blocks, level) => {
    for (let index = 0; index < blocks && port.onmessage; index++) {
      const data = Float32Array.from({ length: RECORD_RATE * .04 }, (_, i) => i % 2 ? level : -level);
      port.onmessage({ data });
    }
  };
}

test('a cold microphone waits through empty startup frames and keeps the soft first syllables', async (t) => {
  const device = setup(t);
  const push = connectInput(t, device);
  const controller = new AbortController();
  t.after(() => controller.abort());
  let ready = false;
  const opening = recordSpeech(device.context, controller.signal, 4, { keepSamples: true })
    .then((capture) => { ready = true; return capture; });
  await setImmediate();
  assert.equal(ready, false);
  push(5, 0);
  await setImmediate();
  assert.equal(ready, false);
  push(22, .0012);
  const capture = await opening;

  push(9, .0018);
  push(12, .018);
  push(3, .0016);
  push(28, .0012);

  const samples = await capture.result;
  const softLead = samples.filter((sample) => Math.abs(sample) > .0017 && Math.abs(sample) < .0019);
  assert.equal(softLead.length, 9 * RECORD_RATE * .04);
  // The cloud recording retains a tail for quiet syllables without sending the full pause.
  assert.ok(samples.length < 1.54 * RECORD_RATE);
  assert.ok(samples.some((sample) => Math.abs(sample) > .0015 && Math.abs(sample) < .0017));
  assert.equal(device.stops(), 1);
});

test('the microphone gain ramp cannot submit audio before the first real utterance', async (t) => {
  const device = setup(t);
  const push = connectInput(t, device);
  const controller = new AbortController();
  t.after(() => controller.abort());
  const opening = recordSpeech(device.context, controller.signal, 6, { keepSamples: true });
  await setImmediate();
  for (const level of [0, .0003, .016, .026, .011, .0072, .0059, .006]) push(5, level);
  const capture = await opening;
  let earlyUpload = false;
  void capture.result.then(() => { earlyUpload = true; });
  push(20, .006);
  await setImmediate();
  assert.equal(earlyUpload, false);

  push(9, .0075);
  push(17, .055);
  push(30, .006);
  const samples = await capture.result;
  assert.ok(samples.some((sample) => Math.abs(sample) > .0074 && Math.abs(sample) < .0076));
  assert.ok(samples.some((sample) => Math.abs(sample) > .05));
  assert.equal(device.stops(), 1);
});

test('cancelling while waiting for microphone frames closes the granted stream', async (t) => {
  const device = setup(t);
  connectInput(t, device);
  const controller = new AbortController();
  const opening = recordSpeech(device.context, controller.signal);
  const cancelled = assert.rejects(opening, { name: 'AbortError' });
  await setImmediate();
  controller.abort();
  await cancelled;
  assert.equal(device.stops(), 1);
});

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
