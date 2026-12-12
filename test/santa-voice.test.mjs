import test from 'node:test';
import assert from 'node:assert/strict';
import { finishSantaVoice } from '../docs/santa-voice.js';

function createBuffer(numberOfChannels, length, sampleRate) {
  const samples = new Float32Array(length);
  return { sampleRate, length, numberOfChannels, getChannelData: () => samples };
}
function clip(rate, seconds, hz, tail = 0.2) {
  const buffer = createBuffer(1, Math.round((seconds + tail) * rate), rate);
  const x = buffer.getChannelData(0);
  for (let i = 0; i < seconds * rate; i++) x[i] = .12 * Math.sin(2 * Math.PI * hz * i / rate);
  return buffer;
}
const text = '我的木屋在北極呀。';
const process = (clip, reply = text) => finishSantaVoice(clip, reply, { createBuffer });
function hz(buffer) {
  const x = buffer.getChannelData(0);
  // Count complete cycles using a noise gate on the preceding half cycle.
  let ready = false;
  const hits = [];
  for (let i = 0; i < x.length; i++) {
    if (x[i] < -.03) ready = true;
    if (ready && x[i] > .03) { hits.push(i); ready = false; }
  }
  return (hits.length - 1) * buffer.sampleRate / (hits.at(-1) - hits[0]);
}
test('short and stretched Mandarin replies approach the greeting cadence without raising grandpa’s pitch', () => {
  for (const rate of [16000, 24000, 44100, 48000]) {
    const slow = process(clip(rate, 2.05, 95));
    const fast = process(clip(rate, 1.3, 95));
    assert.ok(slow.length / rate < 2.12 && slow.length / rate > 1.8);
    assert.ok(fast.length / rate > 1.53 && fast.length / rate < 1.8);
    for (const out of [fast, slow]) {
      assert.ok(Math.abs(hz(out) - 95) < 2);
      assert.equal(out.sampleRate, rate);
      assert.equal(out.numberOfChannels, 1);
      assert.ok(out.getChannelData(0).every(x => Math.abs(x) <= .77));
    }
  }
});
test('high registers settle gently without flattening the whole voice, replay is deterministic', () => {
  const raw = clip(24000, 1.62, 109);
  const before = raw.getChannelData(0).slice();
  const out = process(raw);
  assert.ok(hz(out) < 106 && hz(out) > 99);
  assert.deepEqual(process(raw).getChannelData(0), out.getChannelData(0));
  assert.deepEqual(raw.getChannelData(0), before);
});

test('a very drawn out ten-syllable line still gets cadence correction at phone and desktop rates', () => {
  for (const rate of [44100, 48000]) {
    const line = process(clip(rate, 3.66, 95, .32), '像兩片並排的小葉子呀。');
    assert.ok(line.length / rate >= 2.35 && line.length / rate <= 2.65);
    assert.ok(Math.abs(hz(line) - 95) < 2);
    // A drawn-out word or a pause without a full line has no reliable rate.
    const call = clip(rate, 3.66, 95, .32);
    assert.equal(process(call, '小萊姆！').length, call.length);
  }
});

test('avoid rushing the words on either side of a long pause, and retain the breath', () => {
  const two = clip(24000, 2.2, 95);
  two.getChannelData(0).fill(0, 19200, 33600);
  const samples = process(two, '我的木屋，在北極呀。').getChannelData(0);
  let silence = 0, longest = 0;
  for (let i = 100; i < samples.length - 4800; i++) {
    silence = Math.abs(samples[i]) < .0005 ? silence + 1 : 0;
    longest = Math.max(longest, silence);
  }
  assert.ok(longest >= .10 * 24000 && longest < .26 * 24000);
  assert.ok(samples.length / 24000 > 1.72);
});

test('two mid-sentence breaths keep the words close to the greeting pace without a click at the end', () => {
  const raw = clip(24000, 3.2, 95, .28);
  const x = raw.getChannelData(0);
  x.fill(0, 12000, 21600);
  x.fill(0, 43200, 48720);
  x.fill(.018, x.length - 240);
  const result = process(raw, '因為牠的腳尖分成兩瓣呀。');
  assert.ok(result.length / 24000 < 2.7);
  assert.equal(result.getChannelData(0).at(-1), 0);
  assert.ok(Math.abs(hz(result) - 95) < 20);
});
test('keep silence silent, keep soft final consonants, and avoid guessing the pace of non-Mandarin replies', () => {
  const quiet = process(clip(24000, 1, 0));
  assert.ok(quiet.getChannelData(0).every(x => x === 0));
  const whisper = clip(24000, 1.8, 96, .65);
  whisper.getChannelData(0).fill(.006, 48000, 50400);
  const result = process(whisper);
  assert.ok(result.length / 24000 >= 2);
  assert.ok(result.length / 24000 < 2.4);
  const foreign = clip(24000, 3, 96, .15);
  assert.equal(process(foreign, 'Merry Christmas!').length, foreign.length);
});
