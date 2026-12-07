// 依配音長度（src/voice.json）自動排出每個場景與字幕的時間
import lines from "./lines.json";
import voice from "./voice.json";

const V = voice as Record<string, number>;

export const LEAD = 14; // 場景開始到旁白開口
export const TAIL = 26; // 旁白結束到換場
export type SceneId = "hook" | "answer" | "theater" | "world" | "teachers" | "results" | "outro";
export type CapCue = { en: string; zh: string; from: number; dur: number };
export type SceneTiming = { id: SceneId; start: number; dur: number; voFrom: number; caps: CapCue[] };

const EXTRA: Partial<Record<SceneId, number>> = { hook: 10, outro: 75 }; // 片頭多一點開場、片尾留給 logo

let t = 0;
export const SCENES: SceneTiming[] = lines.scenes.map((s) => {
  const id = s.id as SceneId;
  const vo = V[id] ?? 150;
  const lead = LEAD + (id === "hook" ? EXTRA.hook! : 0);
  // 字幕依英文字數分配時間
  const total = s.cap.reduce((a, c) => a + c[0].length, 0);
  let ct = lead;
  const caps = s.cap.map(([en, zh]) => {
    const dur = Math.round((vo * en.length) / total);
    const cue = { en, zh, from: ct, dur };
    ct += dur;
    return cue;
  });
  const dur = lead + vo + TAIL + (id === "outro" ? EXTRA.outro! : 0);
  const sc = { id, start: t, dur, voFrom: lead, caps };
  t += dur;
  return sc;
});
export const scene = (id: SceneId) => SCENES.find((s) => s.id === id)!;
export const TOTAL_FRAMES = t;
