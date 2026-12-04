// 依配音長度（src/voice.json）自動排出每個場景、每句台詞的時間點
import lines from "./lines.json";
import voice from "./voice.json";

const V = voice as Record<string, number>;
export const vo = (id: string) => V[id] ?? 60;

export type Who = "teacher" | "a" | "b" | "ab" | "narrator";
export type Cue = { id: string; who: Who; en?: string; zh?: string; tag?: string; from: number; dur: number };

/** 依序排列多句台詞：start 開始，句與句之間留 gap 格 */
const sequence = (items: Omit<Cue, "from" | "dur">[], start: number, gap: number): Cue[] => {
  let t = start;
  return items.map((it) => {
    const cue = { ...it, from: t, dur: vo(it.id) };
    t += cue.dur + gap;
    return cue;
  });
};
const end = (c: Cue) => c.from + c.dur;

export const TRANSITION = 12;

// 1. 片頭
export const INTRO = 90;

// 2. 情境短劇
export const SKIT_CUES = sequence(lines.skit as Cue[], 20, 14);
export const SKIT = end(SKIT_CUES[SKIT_CUES.length - 1]) + 45;

// 3. 意思解說：先念一次 vibe check，再中文旁白
export const WORD_CUE: Cue = { id: "word", who: "teacher", from: 25, dur: vo("word") };
export const MEANING_CUE: Cue = {
  id: lines.meaning.id,
  who: "narrator",
  zh: lines.meaning.say,
  from: end(WORD_CUE) + 15,
  dur: vo(lines.meaning.id),
};
export const MEANING = end(MEANING_CUE) + 45;

// 4. 實用例句
export const EXAMPLE_CUES = sequence(lines.examples as Cue[], 30, 40);
export const EXAMPLES = end(EXAMPLE_CUES[EXAMPLE_CUES.length - 1]) + 45;

// 5. 使用小提醒
export const TIP_CUE: Cue = { id: lines.tip.id, who: "narrator", zh: lines.tip.say, from: 20, dur: vo(lines.tip.id) };
export const TIP = end(TIP_CUE) + 35;

// 6. 小測驗：題目 → 倒數 3 秒 → 公布答案
export const QUIZ_Q: Cue = { id: lines.quiz.id, who: "narrator", zh: lines.quiz.say, from: 15, dur: vo(lines.quiz.id) };
export const COUNTDOWN_FROM = end(QUIZ_Q) + 5;
export const REVEAL = COUNTDOWN_FROM + 90;
export const QUIZ_A: Cue = { ...(lines.quiz.answer as Cue), from: REVEAL + 12, dur: vo(lines.quiz.answer.id) };
export const QUIZ = end(QUIZ_A) + 50;

// 7. 片尾
export const OUTRO = 135;

export const SCENE_LENGTHS = [INTRO, SKIT, MEANING, EXAMPLES, TIP, QUIZ, OUTRO];
export const TOTAL_FRAMES =
  SCENE_LENGTHS.reduce((a, b) => a + b, 0) - TRANSITION * (SCENE_LENGTHS.length - 1);
