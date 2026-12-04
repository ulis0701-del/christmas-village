const santaAddress = /^(?:(?:[聖圣][誕诞])?老公公|[聖圣][誕诞]老人)[，,、]?/u;
const conversationalLead = /^(?:(?:[欸嗯呃]|那(?:[麼么])?)[，,、]*)+/u;
// The recognizer can hear 講 as 降 inside an otherwise complete story request.
const storyIntro = /^(?:(?:我想(?:要)?|你)?(?:[請请]你?|可不可以|可以|能不能|能)?(?:再|也)?(?:[給给]我)?(?:[講讲說说]{1,2}|降|[聽听]{1,2}|告[訴诉]我|有[沒没]有)(?:一?[個个段則则])?)?$/u;
const storyEnding = /(迷路|麋鹿)的?小?故事(?:(?:好|可以)?[嗎吗]|[呢呀啊吧])?[。！？!?.…]*$/u;
const trackDescription = /^(?:那(?:[麼么])?)?迷路的?[腳脚]印(?:是|像|[長长])?[什甚][麼么麽](?:[樣样]子|形[狀状])[呢呀嗎吗]?[。！？!?.…]*$/u;
const subjectCorrection = /不[對对][，、,]*我是(?:[說说問问]|想[問问])[，、,]*/u;

const reindeerName = /[麋馴驯]鹿(?!木偶|布偶|玩具|模型|[圖图]案)|鹿角/u;
const choosesReindeer = /^(?:不是迷路[，,、]*是[麋馴驯]鹿|(?:我[說说]的是|我想[聽听]|是)?[麋馴驯]鹿[，,、]*不是迷路)(?:[啦呀啊呢])?[。！!.]*$/u;
const navigationOrRejection = /迷路|走[丟丢]|找不到(?:回家|回去)?的?路|[問问]路|指路|(?:不是|(?:不要|不想)[講讲說说聽听])[麋馴驯]鹿/u;
const changeOfSubject = /[換换][個个]?[話话][題题]|(?:改|[換换])聊|不[過过]我想|但我想/u;
const otherTopic = /[禮礼]物|[聖圣][誕诞](?:[樹树]|[節节])|雪人|雪花|玩具/u;
const animalQuestion = /[動动]物|[誰谁](?:在|[幫帮]你)?拉/u;
const animalSubject = /^(?:(?:那(?:[麼么])?|所以|[還还]有)[，,]?)?(?:[牠它](?:[們们])?|[這这那][隻只群])/u;
const animalTrait = /有角|[的長长換换]角|冬毛|[換换]毛|吃(?:[什甚][麼么麽]|草)|(?:[會会]|能)[飛飞]|[腳脚]印/u;
const shortTraitQuestion = /^(?:(?:那(?:[麼么])?|[還还]有)[，,]?)?(?:冬毛|[換换]毛|有角|[長长]角|角呢|吃(?:[什甚][麼么麽]|草))/u;
const reindeerReply = /^(?:是|有|[這这那]些)?(?:[麋馴驯]鹿|鹿角)/u;

const compact = (text) => text.replace(/\s/gu, '');

function readStorySubject(question) {
  const words = compact(question).replace(conversationalLead, '').replace(santaAddress, '').replace(conversationalLead, '');
  const match = storyEnding.exec(words);
  return match && storyIntro.test(words.slice(0, match.index)) ? match[1] : null;
}

function talksAboutReindeer(previously, turn) {
  const spoken = compact(turn.question);
  if (choosesReindeer.test(spoken)) return true;
  const question = spoken.split(changeOfSubject).at(-1);
  const reply = compact(turn.reply);
  if (navigationOrRejection.test(question) || navigationOrRejection.test(reply)) return false;
  if (reindeerName.test(question)) return true;

  const followsUp = shortTraitQuestion.test(question) ||
    (animalSubject.test(question) && animalTrait.test(question));
  if (followsUp && previously) return true;
  if (otherTopic.test(question)) return false;
  return reindeerName.test(reply) && (followsUp || animalQuestion.test(question) || reindeerReply.test(reply));
}

export function resolveReindeerHomophone(question, history = []) {
  if (!question.includes('迷路')) return question;
  const animalInHistory = history.reduce(talksAboutReindeer, false);
  if (readStorySubject(question) === '迷路' && animalInHistory) {
    return question.replace('降', '講').replace('迷路', '麋鹿');
  }

  // Only a complete footprint question can use the animal from recent context.
  const clauses = compact(question).split(subjectCorrection);
  const beforeCorrection = clauses.at(-2);
  const animalInQuestion = beforeCorrection && !navigationOrRejection.test(beforeCorrection) &&
    (animalInHistory || /雪橇|[麋馴驯]鹿/u.test(beforeCorrection));
  if (!trackDescription.test(clauses.at(-1)) || !(beforeCorrection ? animalInQuestion : animalInHistory)) {
    return question;
  }
  const subject = [...question.matchAll(/迷路(?=\s*(?:的\s*)?[腳脚]印)/gu)].at(-1);
  return question.slice(0, subject.index) + '麋鹿' + question.slice(subject.index + subject[0].length);
}

export function prepareVoiceQuestion(question) {
  if (readStorySubject(question) !== '麋鹿') return question;
  return question.includes('再') ? '可以再說一件麋鹿的小故事嗎？' : '可以說一件麋鹿的小故事嗎？';
}
