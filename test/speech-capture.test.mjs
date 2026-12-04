import { strict as assert } from 'node:assert';
import test from 'node:test';
import { createSpeechResampler, createSpeechWindow, resampleSpeech } from '../docs/voice-recorder.js';
import { hasContinuationEnding, hasQuestionEnding, repairStoryWords } from '../docs/voice-topic-listener.js';
import { readOpenQuestion } from '../docs/open-chat-turn.js';
import { RECORD_RATE, trimInitialSilence } from '../docs/wav.js';

const frameSeconds = .04;
const wave = (level) => Float32Array.from({ length: RECORD_RATE * frameSeconds },
  (_, i) => (i % 2 ? level : -level));

function feed(window, seconds, level) {
  let state;
  for (let i = 0; i < Math.round(seconds / frameSeconds); i++) state = window.push(wave(level));
  return state;
}

test('soft speech starts after a long wait and survives a pause inside the sentence', () => {
  const window = createSpeechWindow(RECORD_RATE, 4);
  assert.deepEqual(feed(window, 5.8, .0012), { heard: false, done: false });
  assert.deepEqual(feed(window, .5, .0045), { heard: true, done: false });
  assert.equal(feed(window, .88, .0012).done, false);
  assert.equal(feed(window, .2, .0031).done, false);
  assert.equal(feed(window, 1.16, .0012).done, true);
});

test('a back-to-back question marker permits an earlier endpoint', () => {
  let questionComplete = false;
  const window = createSpeechWindow(RECORD_RATE, 18, () => questionComplete);
  assert.equal(feed(window, .8, .018).heard, true);
  questionComplete = true;
  assert.equal(feed(window, .56, 0).done, false);
  assert.equal(feed(window, .12, 0).done, true);
});

test('a clear question ending can be recognized without a question particle', () => {
  for (const question of ['麋鹿在冬天都吃什么', '那牠現在在做什麼呢', '我在雪地迷路了怎麼辦']) {
    assert.equal(hasQuestionEnding(question), true, question);
  }
  for (const unfinished of ['我想請問麋鹿', '我想知道，牠吃什麼的時候', '那個呢']) {
    assert.equal(hasQuestionEnding(unfinished), false, unfinished);
  }
});

test('a conversational opener leaves time to finish the actual question', () => {
  let draft = '聖誕老公公，你知道吗';
  const window = createSpeechWindow(RECORD_RATE, 18, () => hasQuestionEnding(draft));
  assert.equal(feed(window, .8, .018).heard, true);
  assert.equal(feed(window, .8, 0).done, false);
  draft = '聖誕老公公你知道嗎麋鹿每年都會換鹿角嗎';
  assert.equal(feed(window, .6, .018).done, false);
  assert.equal(feed(window, .68, 0).done, true);
});

test('a lead-in or correction can continue after a longer mid-sentence pause', () => {
  for (const lead of ['我想問一下', '雪橇会飞妈不对我是想问', '聖誕老公公你知道嗎']) {
    let draft = lead;
    const window = createSpeechWindow(RECORD_RATE, 18,
      () => hasQuestionEnding(draft), () => hasContinuationEnding(draft));
    assert.equal(feed(window, .8, .018).heard, true);
    assert.equal(feed(window, 1.44, 0).done, false, lead);
    draft = '麋鹿喜歡吃草';
    assert.equal(feed(window, .6, .018).done, false);
    assert.equal(feed(window, 1.08, 0).done, true);
  }
  const unfinished = createSpeechWindow(RECORD_RATE, 18, () => false, () => hasContinuationEnding('我想問一下'));
  assert.equal(feed(unfinished, .8, .018).heard, true);
  assert.equal(feed(unfinished, 1.6, 0).done, false);
  assert.equal(feed(unfinished, .08, 0).done, true);
});

test('clear short follow-up questions can use the quick end of speech', () => {
  for (const question of ['為什麼呢', '为什么呢', '那幾隻呢', '几只呀']) {
    const window = createSpeechWindow(RECORD_RATE, 18, () => hasQuestionEnding(question));
    assert.equal(feed(window, .8, .018).heard, true);
    assert.equal(feed(window, .6, 0).done, false, question);
    assert.equal(feed(window, .08, 0).done, true, question);
  }
});

test('an interrogative stem can still continue into a longer question', () => {
  for (const stem of ['為什麼', '为什么', '那幾隻', '几只']) {
    assert.equal(hasQuestionEnding(stem), false, stem);
  }
});

test('a short tap and a steady background at microphone startup do not count as speech', () => {
  const window = createSpeechWindow(RECORD_RATE, 18);
  assert.equal(feed(window, .48, .006).heard, false);
  assert.equal(feed(window, .04, .024).heard, false);
  assert.equal(feed(window, .2, .006).heard, false);
  assert.equal(feed(window, .32, .018).heard, true);
});

test('chunked recognition input matches the same complete waveform at common microphone rates', () => {
  for (const inputRate of [8_000, 44_100, 48_000]) {
    const source = Float32Array.from({ length: inputRate }, (_, i) => Math.sin(i * .045));
    const stream = createSpeechResampler(inputRate);
    const parts = [];
    for (let start = 0; start < source.length; start += 2048) parts.push(...stream([source.subarray(start, start + 2048)]));
    assert.equal(parts.length, RECORD_RATE);
    assert.deepEqual(Float32Array.from(parts), resampleSpeech([source], inputRate));
  }
});

test('a quiet first syllable is kept while excess microphone lead-in is trimmed', () => {
  const audio = new Float32Array(RECORD_RATE);
  audio.set(wave(.004), 9_600);
  audio.set(wave(.02), 12_960);
  const trimmed = trimInitialSilence(audio, { minRms: .0022, leadInSeconds: .2 });
  assert.equal(trimmed.byteOffset, 6_400 * Float32Array.BYTES_PER_ELEMENT);
  assert.equal(trimmed[3_200], wave(.004)[0]);
});

test('local corrections cover story vocabulary without changing ordinary words or bypassing privacy checks', () => {
  assert.equal(repairStoryWords('聖旦老公公，小来姆的迷鹿會迷路嗎'), '聖誕老公公，小萊姆的麋鹿會迷路嗎');
  assert.equal(repairStoryWords('我來自鹿港'), '我來自鹿港');
  assert.equal(repairStoryWords('迷路在冬天都吃什麼'), '麋鹿在冬天都吃什麼');
  assert.equal(repairStoryWords('不对我是想问迷路鹿冬天会换毛吗'), '不对我是想问麋鹿冬天会换毛吗');
  assert.equal(repairStoryWords('迷路的鹿冬天會換毛嗎'), '迷路的鹿冬天會換毛嗎');
  assert.equal(repairStoryWords('在雪地迷路怎麼辦'), '在雪地迷路怎麼辦');
  assert.equal(repairStoryWords('可以講迷路的故事嗎'), '可以講迷路的故事嗎');
  assert.equal(readOpenQuestion(repairStoryWords('我叫小莱姆')).text, '我叫小萊姆');
  assert.equal(readOpenQuestion(repairStoryWords('我叫小莱姆，我家住在北極')).error, 'private_question');
});
