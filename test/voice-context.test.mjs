import assert from 'node:assert/strict';
import test from 'node:test';
import { prepareVoiceQuestion, resolveReindeerHomophone } from '../docs/voice-context.js';

test('a plain reindeer story has clear wording while questions with extra instructions stay intact', () => {
  const story = '可以說一件麋鹿的小故事嗎？';
  assert.equal(prepareVoiceQuestion('你可以讲一个麋鹿的故事吗'), story);
  assert.equal(prepareVoiceQuestion('請再講一個麋鹿的故事。'), '可以再說一件麋鹿的小故事嗎？');
  for (const question of ['我想聽迷路的故事', '講麋鹿的故事，還有幫我做別的事', '我想講麋鹿的故事給你聽']) {
    assert.equal(prepareVoiceQuestion(question), question);
  }
});

const reindeerTurn = { question: '麋鹿有角嗎？', reply: '牠們有漂亮的角。' };
const story = '你可以講一個迷路的故事嗎？';
const reindeerStory = '你可以講一個麋鹿的故事嗎？';

test('an explicit reindeer turn resolves a story request and preserves its formatting', () => {
  const question = '老公公，請講一個 迷路 的故事好嗎？';
  assert.equal(resolveReindeerHomophone(question, [reindeerTurn]), '老公公，請講一個 麋鹿 的故事好嗎？');
});

test('simplified unpunctuated recognition can use a simplified reindeer turn', () => {
  const history = [{ question: '驯鹿会飞吗', reply: '故事里的驯鹿会拉雪橇飞' }];
  assert.equal(resolveReindeerHomophone('你可以讲一个迷路的故事吗', history), '你可以讲一个麋鹿的故事吗');
});

test('natural fillers in a follow-up keep its context without changing a different subject', () => {
  const rows = [
    ['那你可以讲一个迷路的故事吗', '那你可以讲一个麋鹿的故事吗'],
    ['那你可以降一个迷路的故事吗', '那你可以講一个麋鹿的故事吗'],
    ['嗯，聖誕老公公，那你能講個迷路的小故事嗎？', '嗯，聖誕老公公，那你能講個麋鹿的小故事嗎？'],
    ['換個話題，那你可以講一個迷路的故事嗎？', '換個話題，那你可以講一個迷路的故事嗎？'],
    ['欸，那我在雪地迷路了怎麼辦？', '欸，那我在雪地迷路了怎麼辦？'],
  ];
  for (const [question, expected] of rows) {
    assert.equal(resolveReindeerHomophone(question, [reindeerTurn]), expected);
  }
  assert.equal(prepareVoiceQuestion(rows[0][1]), '可以說一件麋鹿的小故事嗎？');
  assert.equal(prepareVoiceQuestion('那你可以降一个麋鹿的故事吗'), '可以說一件麋鹿的小故事嗎？');
});

test('tracks in a corrected sleigh question keep the animal name, while a real lost person keeps theirs', () => {
  const correction = '雪橇可以飞吗喂不对我是说迷路的脚印长什么样子';
  const tracks = '那迷路的腳印長什麼樣子？';
  assert.equal(resolveReindeerHomophone(correction, []), correction.replace('迷路', '麋鹿'));
  assert.equal(resolveReindeerHomophone(tracks, [reindeerTurn]), tracks.replace('迷路', '麋鹿'));
  assert.equal(resolveReindeerHomophone(tracks, []), tracks);
  for (const literal of [
    '我迷路的腳印長什麼樣子？',
    '可以飛嗎？不對我是說迷路的小孩留下什麼腳印？',
    '雪橇可以飛嗎？不對，我是說我剛剛迷路的腳印長什麼樣子？',
  ]) {
    assert.equal(resolveReindeerHomophone(literal, [reindeerTurn]), literal);
  }
});

test('a reply that directly introduces the reindeer establishes the topic', () => {
  const history = [{ question: '誰拉你的雪橇？', reply: '是麋鹿幫我拉雪橇。' }];
  assert.equal(resolveReindeerHomophone('我想聽聽迷路的故事。', history), '我想聽聽麋鹿的故事。');
  assert.equal(resolveReindeerHomophone('迷路的故事？', history), '麋鹿的故事？');
});

test('successive questions about the animal keep a known reindeer topic active', () => {
  const history = [
    reindeerTurn,
    { question: '那牠們的冬毛有多厚呢？', reply: '牠們的冬毛很暖。' },
    { question: '它们冬天吃什么？', reply: '它们会吃苔藓。' },
  ];
  assert.equal(resolveReindeerHomophone(story, history), reindeerStory);
});

test('an answer that names the animal makes an otherwise ambiguous trait question clear', () => {
  const history = [{ question: '牠冬天吃什麼？', reply: '麋鹿冬天會吃樹皮。' }];
  assert.equal(resolveReindeerHomophone('再講個迷路故事吧。', history), '再講個麋鹿故事吧。');
});

test('a story has no inferred animal without enough context', () => {
  assert.equal(resolveReindeerHomophone(story, []), story);
  const history = [{ question: '牠有角嗎？', reply: '牠也有厚厚的冬毛。' }];
  assert.equal(resolveReindeerHomophone(story, history), story);
});

test('literal directions and stories about a person getting lost survive an animal topic', () => {
  const literal = [
    '我迷路了。',
    '牠也會迷路嗎？',
    '在雪地迷路怎麼辦？',
    '在雪地迷路怎么办',
    '請講我在雪地迷路的故事。',
    '可以講一個小孩迷路的故事嗎？',
    '剛剛我在森林裡迷路了，請講一個迷路的故事。',
  ];
  for (const question of literal) {
    assert.equal(resolveReindeerHomophone(question, [reindeerTurn]), question);
  }
});

test('a recent new subject displaces the older animal topic', () => {
  const history = [reindeerTurn, { question: '你最喜歡什麼禮物？', reply: '我最喜歡麋鹿木偶！' }];
  assert.equal(resolveReindeerHomophone(story, history), story);
  const newAnimal = [reindeerTurn, { question: '兔子吃什麼？', reply: '牠們喜歡吃草。' }];
  assert.equal(resolveReindeerHomophone(story, newAnimal), story);
  const puppet = [{ question: '麋鹿木偶是怎麼做的？', reply: '麋鹿木偶是用木頭做的。' }];
  assert.equal(resolveReindeerHomophone(story, puppet), story);
});

test('a recent discussion about losing the way excludes an older animal topic', () => {
  const history = [reindeerTurn, { question: '牠在雪地會迷路嗎？', reply: '麋鹿也有可能迷路。' }];
  assert.equal(resolveReindeerHomophone(story, history), story);
});

test('explicit corrections in the current utterance remain verbatim', () => {
  for (const question of ['我是說有人迷路，不是麋鹿。', '我说的是麋鹿，不是迷路。']) {
    assert.equal(resolveReindeerHomophone(question, [reindeerTurn]), question);
  }
});

test('an explicit correction in the previous turn takes precedence over earlier context', () => {
  const lost = { question: '不是麋鹿，是迷路。', reply: '好，我懂了。' };
  assert.equal(resolveReindeerHomophone(story, [reindeerTurn, lost]), story);
  const deer = { question: '我說的是麋鹿，不是迷路。', reply: '好，我懂了。' };
  assert.equal(resolveReindeerHomophone(story, [lost, deer]), reindeerStory);
});

test('a reply asking the user to clarify does not decide the intended homophone', () => {
  const history = [{ question: story, reply: '你想聽麋鹿的故事，還是有人迷路的故事呢？' }];
  assert.equal(resolveReindeerHomophone(story, history), story);
});

test('utterances without the homophone and history are untouched', () => {
  const history = Object.freeze([Object.freeze({ ...reindeerTurn })]);
  assert.equal(resolveReindeerHomophone(reindeerStory, history), reindeerStory);
  assert.equal(resolveReindeerHomophone('那牠的腳印像什麼？', history), '那牠的腳印像什麼？');
  assert.deepEqual(history, [reindeerTurn]);
});
