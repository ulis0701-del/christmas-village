import assert from 'node:assert/strict';
import test from 'node:test';
import { analyzeSpeech, mouthAt } from '../docs/santa-mouth.js';

const rate = 24_000;
const total = (pose) => pose.reduce((sum, weight) => sum + weight, 0);

function speechClip(rate) {
  return Float32Array.from({ length: rate * 1.5 }, (_, i) => {
    const time = i / rate;
    if (time >= .2 && time < .5) return .19 * Math.sin(2 * Math.PI * 215 * time);
    if (time >= .8 && time < 1.2) return .19 * Math.sin(2 * Math.PI * 1_880 * time);
    return 0;
  });
}

test('mouth animation follows the voice and comes back to rest during pauses', () => {
  const track = analyzeSpeech(speechClip(rate), rate);
  assert.equal(total(mouthAt(track, .08)), 0);
  assert.ok(total(mouthAt(track, .33)) > .7);
  assert.ok(total(mouthAt(track, .72)) < .02);
  assert.ok(total(mouthAt(track, 1)) > .5);
  assert.equal(total(mouthAt(track, 1.5)), 0);
  assert.equal(total(mouthAt(track, -1)), 0);
});

test('rounded and spread vowels blend between different Blender poses', () => {
  const track = analyzeSpeech(speechClip(rate), rate);
  const round = mouthAt(track, .34);
  const wide = mouthAt(track, .97);
  assert.ok(round[2] > wide[2] + .15);
  assert.ok(wide[1] > round[1] + .15);
  for (let time = 0; time < 1.5; time += .007) {
    const pose = mouthAt(track, time);
    assert.ok(pose.every((weight) => weight >= 0));
    assert.ok(total(pose) <= 1.00001);
  }
});

test('silence and near-silence do not animate a reply', () => {
  const soft = Float32Array.from({ length: rate }, (_, i) => .0008 * Math.sin(i));
  assert.ok(analyzeSpeech(soft, rate).frames.every((weight) => weight === 0));
});
