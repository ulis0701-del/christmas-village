// Each pronunciation uses the Mandarin model's initial/final tokens.
const pronunciations = {
  reindeer: ['m í l ù', 'x ún l ù'],
  reindeer_food: ['ch ī sh én m e', 'ch ī sh èn m e', 'ch ī c ǎo'],
  reindeer_flight: ['h uì f ēi', 'k ě y ǐ f ēi', 'k é y ǐ f ēi', 'f ēi m a', 'f ēi m ā'],
  reindeer_antlers: ['y ǒu j iǎo', 'l ù j iǎo', 'zh ǎng j iǎo', 'zh áng j iǎo'],
  snow: ['x ià x uě', 'x uě d ì', 'x uě h uā', 'x uě r én'],
  sleigh: ['x uě q iāo'],
  sleigh_team: ['sh éi l ā', 'sh uí l ā', 'sh éi z ài l ā', 'sh uí z ài l ā', 'b āng n ǐ l ā'],
  santa_home: [
    'n ǐ zh ù z ài n ǎ l ǐ', 'n ǐ zh ù z ài n á l ǐ',
    'n ǐ zh ù n ǎ l ǐ', 'n ǐ zh ù n á l ǐ',
    'n ǐ j iā z ài n ǎ l ǐ', 'n ǐ j iā z ài n á l ǐ',
  ],
  christmas: ['sh èng d àn j ié', 'y ē d àn j ié'],
  date_question: [
    'n ǎ y ì t iān', 'n ǎ y ī t iān', 'n ǎ t iān',
    'sh én m e sh í h òu', 'sh én m e sh í h ou',
    'j ǐ y uè j ǐ h ào', 'j ǐ y uè j ǐ r ì',
  ],
  question: ['w èi sh én m e', 'w èi sh èn m e', 'z ěn m e', 'd uō sh ǎo q ián',
    'j ǐ zh ī', 'h uì y óu y ǒng', 'h uì y óu y óng'],
  tree: ['sh èng d àn sh ù', 'y ē d àn sh ù'],
  gifts: ['l ǐ w ù'],
  hello: ['n ǐ h ǎo', 'n í h ǎo', 'sh èng d àn k uài l è'],
  thanks: ['x iè x iè'],
  private: ['w ǒ j iào', 'w ǒ zh ù z ài', 'w ǒ j iā zh ù', 'd iàn h uà h ào m ǎ',
    'd ì zh ǐ sh ì', 'w ǒ d e m íng z ì', 'w ǒ d e x ué x iào'],
};

export const KEYWORDS = Object.entries(pronunciations).map(([label, variants]) => ({
  label, matches: variants.map((variant) => ({ tokens: variant.split(' ') })),
}));

const reindeerQuestions = ['reindeer_food', 'reindeer_flight', 'reindeer_antlers'];
const reindeerTopics = new Set(['reindeer', ...reindeerQuestions]);
const sleighTopics = new Set(['sleigh', 'sleigh_team']);
const namedSubjects = new Set(['reindeer', 'sleigh', 'tree', 'gifts', 'christmas']);
const generalTopics = new Set(['reindeer', 'snow', 'sleigh', 'tree', 'gifts']);
const questionLabels = new Set(['question', 'date_question', 'sleigh_team', ...reindeerQuestions]);

export function heardTopic(labels, recent) {
  if (labels.includes('private')) return null;
  if (labels.includes('santa_home')) return 'santa_home';
  if (labels.includes('christmas') && labels.includes('date_question')) return 'christmas_date';

  const subject = labels.find((label) => namedSubjects.has(label)) ?? recent.at(-1);
  if (labels.includes('sleigh_team') && (labels.includes('sleigh') || sleighTopics.has(subject))) {
    return 'sleigh_team';
  }
  if (labels.includes('reindeer') || reindeerTopics.has(subject)) {
    const question = labels.find((label) => reindeerQuestions.includes(label));
    if (question) return question;
  }
  if (labels.some((label) => questionLabels.has(label))) return null;
  return labels.find((label) => generalTopics.has(label)) ??
    labels.find((label) => label === 'hello' || label === 'thanks') ?? null;
}
