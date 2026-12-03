export const TOPIC_LABELS = Object.freeze({
  hello: '和聖誕老公公打招呼',
  reindeer: '雪地裡的麋鹿',
  reindeer_food: '麋鹿吃什麼？',
  reindeer_flight: '麋鹿會飛嗎？',
  reindeer_antlers: '麋鹿為什麼有角？',
  snow: '下雪、雪地和雪人',
  sleigh: '聖誕雪橇',
  sleigh_team: '誰幫老公公拉雪橇？',
  santa_home: '聖誕老公公住在哪裡？',
  christmas_date: '聖誕節是哪一天？',
  tree: '聖誕樹',
  gifts: '聖誕禮物',
  thanks: '向聖誕老公公道謝',
});

export const MAX_RECENT_TOPICS = 3;

export function isTopic(value) {
  return typeof value === 'string' && Object.hasOwn(TOPIC_LABELS, value);
}
