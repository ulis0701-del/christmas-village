import { strict as assert } from 'node:assert';
import test from 'node:test';
import { createSpeechResampler, createSpeechWindow, resampleSpeech } from '../docs/voice-recorder.js';
import { hasQuestionEnding, repairStoryWords, hasUsableVoiceText, speechEnding } from '../docs/voice-topic-listener.js';
import { readOpenQuestion } from '../docs/open-chat-turn.js';
import { RECORD_RATE, trimInitialSilence, wavFromSpeech } from '../docs/wav.js';

const frameSeconds = .04;
const wave = (level) => Float32Array.from({ length: RECORD_RATE * frameSeconds },
  (_, i) => (i % 2 ? level : -level));

test('the cloud WAV keeps a quiet final syllable and sends only the useful silence after it', () => {
  const samples = new Float32Array(2 * RECORD_RATE);
  const lastSound = RECORD_RATE + 219;
  samples.set(wave(.04), 1_000);
  samples[lastSound] = .0009;
  const wav = wavFromSpeech(samples);
  const view = new DataView(wav.buffer);
  assert.equal(view.getUint32(40, true), 2 * (lastSound + 1 + .3 * RECORD_RATE));
  assert.notEqual(view.getInt16(44 + 2 * lastSound, true), 0);
});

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
  const window = createSpeechWindow(RECORD_RATE, 18, () => questionComplete ? 'question' : 'ordinary');
  assert.equal(feed(window, .8, .018).heard, true);
  questionComplete = true;
  assert.equal(feed(window, .88, 0).done, false);
  assert.equal(feed(window, .08, 0).done, true);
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
  const window = createSpeechWindow(RECORD_RATE, 18, () => speechEnding(draft));
  assert.equal(feed(window, .8, .018).heard, true);
  assert.equal(feed(window, .8, 0).done, false);
  draft = '聖誕老公公你知道嗎麋鹿每年都會換鹿角嗎';
  assert.equal(feed(window, .6, .018).done, false);
  assert.equal(feed(window, .96, 0).done, true);
});

test('a lead-in or correction can continue after a longer mid-sentence pause', () => {
  for (const lead of ['我想問一下', '雪橇会飞妈不对我是想问', '聖誕老公公你知道嗎']) {
    let draft = lead;
    const window = createSpeechWindow(RECORD_RATE, 18, () => speechEnding(draft));
    assert.equal(feed(window, .8, .018).heard, true);
    assert.equal(feed(window, 1.44, 0).done, false, lead);
    draft = '麋鹿喜歡吃草';
    assert.equal(feed(window, .6, .018).done, false);
    assert.equal(feed(window, 1.08, 0).done, true);
  }
  const unfinished = createSpeechWindow(RECORD_RATE, 18, () => speechEnding('我想問一下'));
  assert.equal(feed(unfinished, .8, .018).heard, true);
  assert.equal(feed(unfinished, 2.2, 0).done, false);
  assert.equal(feed(unfinished, .12, 0).done, true);
});

test('a complete first question leaves room for a spoken self-correction', () => {
  let draft = '雪橇會飛嗎';
  const window = createSpeechWindow(RECORD_RATE, 18, () => speechEnding(draft));
  assert.equal(feed(window, .8, .018).heard, true);
  assert.equal(feed(window, .88, 0).done, false);
  draft = '雪橇會飛嗎欸不對我是說';
  assert.equal(feed(window, .6, .018).done, false);
  assert.equal(feed(window, 1.6, 0).done, false);
  draft = '雪橇會飛嗎欸不對我是說麋鹿的腳印長什麼樣子';
  assert.equal(feed(window, .6, .018).done, false);
  assert.equal(feed(window, 1.16, 0).done, true);
});

test('the first short clause stays in the same recording when the speaker pauses and then corrects it', () => {
  let draft = '雪橇可以飛嗎';
  const window = createSpeechWindow(RECORD_RATE, 18, () => speechEnding(draft), { allowOpeningPause: true });
  assert.equal(feed(window, 1.3, .025).heard, true);
  assert.equal(feed(window, 1.16, 0).done, false);
  draft = '雪橇可以飛嗎欸不對我是說';
  assert.equal(feed(window, .8, .025).done, false);
  draft += '麋鹿的腳印長什麼樣子';
  assert.equal(feed(window, 2.2, .025).done, false);
  assert.equal(feed(window, 1.04, 0).done, true);
});

test('clear short follow-up questions can use the quick end of speech', () => {
  for (const question of ['為什麼呢', '为什么呢', '那幾隻呢', '几只呀']) {
    const window = createSpeechWindow(RECORD_RATE, 18, () => speechEnding(question));
    assert.equal(feed(window, .8, .018).heard, true);
    assert.equal(feed(window, .48, 0).done, false, question);
    assert.equal(feed(window, .08, 0).done, true, question);
  }
});

test('cloud turns with clear speech finish quickly, while unfinished clauses can continue', () => {
  for (const [ending, span, tail] of [['ordinary', 4, .6], ['question', 3, .5], ['ordinary', 1.5, .6], ['short', .8, .44]]) {
    const win = createSpeechWindow(RECORD_RATE, 18, () => ending, { fastEndpoint: true });
    feed(win, span, .045);
    assert.equal(feed(win, .32, .0003).done, false);
    assert.equal(feed(win, tail - .32, .0003).done, true, ending);
  }
  for (const [ending, span, tail] of [['continuation', 3, 2.2], ['ordinary', 1.2, 1.16]]) {
    const win = createSpeechWindow(RECORD_RATE, 18, () => ending, { fastEndpoint:true, allowOpeningPause:true });
    feed(win, span, .045);
    assert.equal(feed(win, tail, .0003).done, false);
  }
});

test('a request for detail can be followed by the subject after a natural question pause', () => {
  for (const phrase of ['可以多说一点吗', '請你再多說一點', '可以講詳細一點嗎']) {
    assert.equal(hasUsableVoiceText(phrase), true);
    let draft = phrase;
    const win = createSpeechWindow(RECORD_RATE, 18, () => speechEnding(draft), { fastEndpoint: true });
    feed(win, 1.7, .045);
    assert.equal(feed(win, .84, 0).done, false, phrase);
    draft += '雪橇怎麼裝禮物';
    feed(win, 2, .04);
    assert.equal(feed(win, .6, 0).done, true);
  }
});

test('an empty partial transcript uses a normal pause while GPT transcription starts', () => {
  const window = createSpeechWindow(RECORD_RATE, 18, () => speechEnding(''));
  assert.equal(feed(window, .8, .018).heard, true);
  assert.equal(feed(window, .76, 0).done, false);
  assert.equal(feed(window, .28, 0).done, true);
});

test('an interrogative stem can still continue into a longer question', () => {
  for (const stem of ['為什麼', '为什么', '那幾隻', '几只']) {
    assert.equal(hasQuestionEnding(stem), false, stem);
  }
});

test('a clear preface or a pending correction keeps listening through a two-second pause', () => {
  for (const opening of [
    '欸，老公公，你知道嗎？',
    '圣诞老公公我有一个问题',
    '但老公公我有一个问题',
    '老公公我有一个问',
    '嗯 爺爺我想聽一個',
    '可以飛嗎？喂，不對，我是說',
    '我不是問雪橇，我是想問',
  ]) {
    const window = createSpeechWindow(RECORD_RATE, 18, () => speechEnding(opening));
    assert.equal(feed(window, .8, .018).heard, true);
    assert.equal(feed(window, 2.12, 0).done, false, opening);
    assert.equal(feed(window, .5, .018).done, false, opening);
  }
});

test('unfinished introductions and isolated hesitation sounds are eligible for a local retry', () => {
  for (const text of ['', '嗯，啊，呃。', '恩恩', '聖誕老公公', '我有一个问题', '公公我想问一下',
    '老公公你知道吗', '雪橇可以飛嗎？不對，我是想問']) {
    assert.equal(hasUsableVoiceText(text), false, text);
  }
  for (const text of ['嗯對', '我今天有一點難過', '你好', '兔子', '我家住在北極',
    '幾隻呢？', '可以說一個雪人的故事嗎', '我想知道雪花為什麼是白的',
    '我不是問雪橇我是想問馴鹿冬天吃什麼']) {
    assert.equal(hasUsableVoiceText(text), true, text);
  }
});

test('a short tap and a steady background at microphone startup do not count as speech', () => {
  const window = createSpeechWindow(RECORD_RATE, 18);
  assert.equal(feed(window, .48, .006).heard, false);
  assert.equal(feed(window, .08, .024).heard, false);
  assert.equal(feed(window, .2, .006).heard, false);
  assert.equal(feed(window, .32, .018).heard, true);
});

test('a complete question after a longer utterance reaches the cloud sooner', () => {
  const window = createSpeechWindow(RECORD_RATE, 18, () => 'question');
  assert.equal(feed(window, 3.6, .04).heard, true);
  assert.equal(feed(window, .72, 0).done, false);
  assert.equal(feed(window, .08, 0).done, true);
});

test('a mic that starts with zero blocks can still learn steady room noise', () => {
  const window = createSpeechWindow(RECORD_RATE, 18);
  feed(window, .20, 0);
  for (let i = 0; i < 142; i++) {
    const level = [.0046, .0058, .0061, .0051, .0067][i % 5];
    assert.deepEqual(window.push(wave(level)), { heard: false, done: false });
  }
  assert.equal(feed(window, .32, .018).heard, true);
});

test('room noise arriving after the startup deadline never starts a turn', () => {
  const window = createSpeechWindow(RECORD_RATE, 18);
  feed(window, .60, 0);
  const roomNoise = [.0036, .0039, .0035, .0038, .0040, .0037];
  for (let i = 0; i < 120; i++) {
    assert.equal(window.push(wave(roomNoise[i % roomNoise.length])).heard, false);
  }
  assert.equal(feed(window, .32, .018).heard, true);
});

test('a steady background after real speech cannot hold the mic open until the duration limit', () => {
  const window = createSpeechWindow(RECORD_RATE, 18);
  feed(window, .20, 0);
  assert.equal(feed(window, .64, .048).heard, true);
  const hum = [.0046, .0054, .0063, .0057, .0079, .0059, .0049, .0103, .0055];
  let elapsed = 0;
  let done = false;
  while (elapsed < 1.68 && !done) {
    done = window.push(wave(hum[Math.round(elapsed / frameSeconds) % hum.length])).done;
    elapsed += frameSeconds;
  }
  assert.equal(done, true);
  assert.ok(elapsed >= 1);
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
  assert.equal(repairStoryWords('我不是问雪橇我是想问驯路冬天吃什么'), '我不是问雪橇我是想问馴鹿冬天吃什么');
  assert.equal(repairStoryWords('雪橇上面有积份礼物'), '雪橇上面有幾份礼物');
  assert.equal(repairStoryWords('迷路的鹿冬天會換毛嗎'), '迷路的鹿冬天會換毛嗎');
  assert.equal(repairStoryWords('在雪地迷路怎麼辦'), '在雪地迷路怎麼辦');
  assert.equal(repairStoryWords('可以講迷路的故事嗎'), '可以講迷路的故事嗎');
  assert.equal(readOpenQuestion(repairStoryWords('我叫小莱姆')).text, '我叫小萊姆');
  assert.equal(readOpenQuestion(repairStoryWords('我叫小莱姆，我家住在北極')).error, 'private_question');
});
