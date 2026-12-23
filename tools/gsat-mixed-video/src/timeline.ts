// 依配音（src/voice.json）排出每個場景、每段旁白與字幕的時間
import lines from "./lines.json";
import voice from "./voice.json";

type Part = { v: string; t: string; say?: string };
type VPart = { from: number; dur: number };
const V = voice as Record<string, { total: number; parts: VPart[] }>;

export const LEAD = 14; // 場景開始到旁白開口
export const TAIL = 24; // 旁白結束到換場
export type SceneId = "hook" | "overview" | "fill" | "q47" | "q48" | "multi" | "q50" | "check" | "outro";
export type CapCue = { text: string; en: boolean; from: number; dur: number };
export type PartTiming = { t: string; v: string; from: number; dur: number };
export type SceneTiming = { id: SceneId; start: number; dur: number; voFrom: number; parts: PartTiming[]; caps: CapCue[] };

const EXTRA: Partial<Record<SceneId, number>> = { hook: 20, outro: 80 };
const isCJK = (ch: string) => /[\u3000-\u9fff\uff00-\uffef]/.test(ch);

let t = 0;
export const SCENES: SceneTiming[] = lines.scenes.map((s) => {
  const id = s.id as SceneId;
  const vo = V[id];
  const lead = LEAD + (EXTRA[id] && id !== "outro" ? EXTRA[id]! : 0);
  const parts = (s.parts as Part[]).map((p, i) => ({ t: p.t, v: p.v, from: lead + vo.parts[i].from, dur: vo.parts[i].dur }));
  // 字幕：連續的段接成一句，遇到句尾或逗號結尾就換一條
  const caps: CapCue[] = [];
  let cur: PartTiming[] = [];
  const flush = () => {
    if (!cur.length) return;
    let text = "";
    cur.forEach((p) => {
      const a = text.slice(-1), b = p.t[0];
      text += text && !(isCJK(a) && isCJK(b)) && !/^[，。！？、：]/.test(p.t) ? " " + p.t : p.t;
    });
    const last = cur[cur.length - 1];
    caps.push({ text, en: cur.every((p) => p.v === "en"), from: cur[0].from, dur: last.from + last.dur - cur[0].from });
    cur = [];
  };
  parts.forEach((p) => { cur.push(p); if (/[。！？.?，,]$/.test(p.t.trim())) flush(); });
  flush();
  const dur = lead + vo.total + TAIL + (id === "outro" ? EXTRA.outro! : 0);
  const sc = { id, start: t, dur, voFrom: lead, parts, caps };
  t += dur;
  return sc;
});
export const TOTAL_FRAMES = t;

/** 第 i 段旁白開始的格數（場景內） */
export const at = (sc: SceneTiming, i: number) => sc.parts[Math.min(i, sc.parts.length - 1)].from;
export const end = (sc: SceneTiming, i: number) => { const p = sc.parts[Math.min(i, sc.parts.length - 1)]; return p.from + p.dur; };
/** 第 i 段旁白念到某幾個字的大約格數（依字數比例估） */
export const atWord = (sc: SceneTiming, i: number, word: string) => {
  const p = sc.parts[i];
  const k = Math.max(0, p.t.indexOf(word));
  return p.from + Math.round((p.dur * k) / p.t.length);
};
