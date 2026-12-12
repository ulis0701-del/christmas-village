export const OPEN_CHAT_HISTORY_TURNS = 3;
export const OPEN_CHAT_QUESTION_LIMIT = 144;
export const OPEN_CHAT_REPLY_LIMIT = 96;
export const OPEN_CHAT_BYTE_LIMIT = 4_096;
export const OPEN_CHAT_CAPTURE_SECONDS = 18;
export const VOICE_TURN_ID_HEADER = 'Idempotency-Key';
export const VOICE_TURN_ID_PATTERN = /^[0-9a-f]{32}$/u;

const privateDetails = /(?:我(?:的名字)?叫|我的(?:名字|住址|地址|[學学]校)(?:是|叫|在)|我(?:家)?住在|我家在|我[讀读](?:的是|在|的[學学]校)|https?:\/\/|\b[\w.+-]+@[\w.-]+\.[a-z]{2,}|(?:\p{Nd}[\s()（）+＋-]*){6,})/iu;
const privateContact = /我(?:的)?(?:[聯联][絡络]方式|(?:[電电][話话]|手[機机]|[聯联][絡络][電电][話话])(?:[號号][碼码])?)\s*(?:是|叫|在|[:：]|(?=[零〇一二三四五六七八九幺\p{Nd}]))/u;
const storyNameReference = /(?:我(?:的名字)?叫|我的名字是)\s*(?:小[萊莱]姆|[什甚][麼么麽](?:名字)?)(?:[嗎吗呢呀啊喔唷])?(?=\s*(?:[，。！？、,.!?；;]|$))/gu;

// Only an assistant's exact fictional home clause is public. Keep screening
// everything else, including other addresses in the same reply.
export const santaHomeClause = /我住在北[極极](?:的?(?:小?木屋|小屋)(?:[裡里])?)?(?:呀|啊|喔|哦|唷|呢)?(?=[，。！？、,.!?；;]|$)/gu;

export function readSantaReply(value, limit = OPEN_CHAT_REPLY_LIMIT) {
  const reply = readOpenQuestion(value, limit);
  if (reply.error !== 'private_question') return reply;
  const text = value.normalize('NFC').replace(/[\p{Cc}\p{Cf}\s]+/gu, ' ').trim();
  const check = readOpenQuestion(text.replace(santaHomeClause, '北極'), limit);
  return check.error ? reply : {text};
}

export function readOpenQuestion(value, limit = OPEN_CHAT_QUESTION_LIMIT) {
  if (typeof value !== 'string') return { error: 'bad_question' };
  const text = value.normalize('NFC').replace(/[\p{Cc}\p{Cf}\s]+/gu, ' ').trim();
  if (!/[\p{L}\p{Nd}]/u.test(text) || Array.from(text).length > limit) return { error: 'bad_question' };
  // A question about the fixed story name is allowed. Check the rest of the utterance for private details.
  const screened = text.normalize('NFKC').replace(storyNameReference, ' ');
  if (privateDetails.test(screened) || privateContact.test(screened)) {
    return { error: 'private_question' };
  }
  return { text };
}

function hasFields(value, ...fields) {
  return value && typeof value === 'object' && !Array.isArray(value) &&
    Object.keys(value).length === fields.length && fields.every((field) => Object.hasOwn(value, field));
}

export function readOpenHistory(turns) {
  if (!Array.isArray(turns) || turns.length > OPEN_CHAT_HISTORY_TURNS) {
    return { error: 'bad_question' };
  }
  const history = [];
  for (const turn of turns) {
    if (!hasFields(turn, 'question', 'reply')) return { error: 'bad_question' };
    const previous = readOpenQuestion(turn.question);
    const reply = readSantaReply(turn.reply);
    if (previous.error || reply.error) return previous.error ? previous : reply;
    history.push({ question: previous.text, reply: reply.text });
  }
  return { history };
}

export function readOpenTurn(body) {
  const cloud = body?.cloudTranscript === true;
  const fields = cloud ? ['question', 'history', 'cloudTranscript'] : ['question', 'history'];
  if (!hasFields(body, ...fields)) return { error: 'bad_question' };
  const question = readOpenQuestion(body.question);
  if (question.error) return question;
  const history = readOpenHistory(body.history);
  if (history.error) return history;
  return { turn: { question: question.text, history: history.history, ...(cloud ? { cloudTranscript: true } : {}) } };
}
