// 程式合成 Vox 風格音效（無版權問題），輸出 public/sfx/*.wav；用法：npm run sfx
import { mkdirSync, writeFileSync } from "node:fs";

const SR = 44100;
mkdirSync("public/sfx", { recursive: true });
let seed = 7;
const rnd = () => ((seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff) * 2 - 1;

const wav = (name, sec, fn) => {
  const n = Math.floor(SR * sec), buf = Buffer.alloc(44 + n * 2);
  buf.write("RIFF", 0); buf.writeUInt32LE(36 + n * 2, 4); buf.write("WAVE", 8); buf.write("fmt ", 12);
  buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(1, 22); buf.writeUInt32LE(SR, 24);
  buf.writeUInt32LE(SR * 2, 28); buf.writeUInt16LE(2, 32); buf.writeUInt16LE(16, 34); buf.write("data", 36); buf.writeUInt32LE(n * 2, 40);
  let lp = 0, lp2 = 0;
  const state = { lp: (x, a) => (lp += a * (x - lp)), lp2: (x, a) => (lp2 += a * (x - lp2)) };
  for (let i = 0; i < n; i++) {
    const v = Math.max(-1, Math.min(1, fn(i / SR, state)));
    buf.writeInt16LE(Math.round(v * 32000), 44 + i * 2);
  }
  writeFileSync(`public/sfx/${name}.wav`, buf);
  console.log(name);
};

// 紙張滑入：濾波噪音，音量先升後降、濾波器由暗變亮
wav("swoosh", 0.45, (t, s) => {
  const env = Math.sin(Math.PI * Math.min(1, t / 0.45)) ** 2;
  const hp = rnd() - s.lp(rnd(), 0.05);
  return s.lp2(hp, 0.08 + 0.5 * (t / 0.45)) * env * 1.6;
});
// 圖釘／貼紙：短促的低頻 pop
wav("pop", 0.18, (t) => Math.sin(2 * Math.PI * (380 - 900 * t) * t) * Math.exp(-t / 0.035) * 0.9);
// 螢光筆劃過：帶通噪音
wav("marker", 0.5, (t, s) => {
  const env = Math.min(1, t / 0.03) * Math.min(1, (0.5 - t) / 0.08);
  const x = rnd(); const bp = x - s.lp(x, 0.3);
  return s.lp2(bp, 0.6) * env * (0.55 + 0.15 * Math.sin(2 * Math.PI * 35 * t));
});
// 打字機按鍵
wav("type", 0.09, (t) => (rnd() * Math.exp(-t / 0.006) * 0.8 + Math.sin(2 * Math.PI * 1800 * t) * Math.exp(-t / 0.012) * 0.3));
// 蓋章：低沉的撞擊
wav("stamp", 0.35, (t) => (Math.sin(2 * Math.PI * (120 - 120 * t) * t) * Math.exp(-t / 0.07) + rnd() * Math.exp(-t / 0.015) * 0.6) * 0.95);
// 結尾鐘聲：和弦泛音
wav("chime", 2.2, (t) => [72, 76, 79, 84].reduce((v, m, k) => {
  const f = 440 * 2 ** ((m - 69) / 12);
  return v + Math.sin(2 * Math.PI * f * t) * Math.exp(-t / (0.9 - k * 0.12)) * Math.min(1, t / 0.005) * 0.2;
}, 0));
// 低頻轉場重擊（Vox 常用的 boom）
wav("boom", 1.2, (t) => Math.sin(2 * Math.PI * (55 + 60 * Math.exp(-t / 0.08)) * t) * Math.exp(-t / 0.35) * 0.9);
