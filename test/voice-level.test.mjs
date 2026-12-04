import assert from 'node:assert/strict';
import test from 'node:test';
import { matchVoiceLevel } from '../docs/voice-level.js';

function buffer(...channels) {
  return {
    numberOfChannels: channels.length,
    length: channels[0].length,
    sampleRate: 24_000,
    getChannelData: (index) => channels[index],
  };
}

test('voice leveling matches quiet and loud speech without lifting silence or extending playback', () => {
  for (const level of [0.06, 0.24]) {
    const samples = new Float32Array(1_440);
    samples.fill(level, 480, 960);
    const input = buffer(samples);
    assert.equal(matchVoiceLevel(input), input);
    assert.ok(Math.abs(samples[700] - 0.115) < 0.001);
    assert.equal(samples[120], 0);
    assert.equal(samples[1_200], 0);
    assert.equal(input.length, 1_440);
  }
});

test('a short peak stays below the ceiling without pulling the rest of the voice down', () => {
  const left = new Float32Array(960).fill(0.05);
  const right = new Float32Array(left.length).fill(0.03);
  left[600] = -0.52;
  matchVoiceLevel(buffer(left, right));
  assert.ok(left[600] < -0.55 && left[600] > -0.77);
  assert.ok(left[599] > 0.10);
  assert.ok(Math.abs(left[599] / right[599] - 5 / 3) < 0.001);

  const tone = new Float32Array(480).fill(0.002);
  const original = tone.slice();
  matchVoiceLevel(buffer(tone));
  assert.deepEqual(tone, original);
});
