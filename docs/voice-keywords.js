import { isTopic } from './voice-topics.js';

// Each pronunciation uses the Mandarin model's initial/final tokens.
const pronunciations = {
  reindeer: ['m í l ù'],
  reindeer_food: ['ch ī sh én m e', 'ch ī sh èn m e', 'ch ī c ǎo'],
  snow: ['x ià x uě', 'x uě d ì', 'x uě h uā', 'x uě r én'],
  sleigh: ['x uě q iāo'],
  tree: ['sh èng d àn sh ù', 'y ē d àn sh ù'],
  gifts: ['l ǐ w ù'],
  hello: ['n ǐ h ǎo', 'n í h ǎo', 'sh èng d àn l ǎo g ōng g ōng'],
  thanks: ['x iè x iè'],
  private: ['w ǒ j iào', 'w ǒ zh ù z ài', 'w ǒ j iā zh ù', 'd iàn h uà h ào m ǎ',
    'd ì zh ǐ sh ì', 'w ǒ d e m íng z ì', 'w ǒ d e x ué x iào'],
};

export const KEYWORDS = Object.entries(pronunciations).map(([label, variants]) => ({
  label, matches: variants.map((variant) => ({ tokens: variant.split(' ') })),
}));

export function heardTopic(labels, recent) {
  if (labels.includes('private')) return null;
  const lastTopic = recent.at(-1);
  const aboutReindeer = labels.includes('reindeer') || lastTopic === 'reindeer' || lastTopic === 'reindeer_food';
  if (aboutReindeer && labels.includes('reindeer_food')) return 'reindeer_food';
  return labels.find((label) => isTopic(label) && label !== 'reindeer_food') ?? null;
}
