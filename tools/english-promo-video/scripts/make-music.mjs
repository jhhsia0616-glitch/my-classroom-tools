// 合成 30 秒背景音樂（無版權問題），輸出 public/music/bgm.wav
// 用法：node scripts/make-music.mjs
import { mkdirSync, writeFileSync } from "node:fs";

const SR = 44100;
const BPM = 120;
const BEAT = 60 / BPM; // 0.5 秒
const BAR = BEAT * 4; // 2 秒
const DURATION = 30;
const N = SR * DURATION;
const L = new Float32Array(N);
const R = new Float32Array(N);

const freq = (midi) => 440 * 2 ** ((midi - 69) / 12);

// 簡單的可重現亂數（給鼓的噪音用）
let seed = 12345;
const rand = () => ((seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff) * 2 - 1;

const add = (t0, dur, gain, pan, fn) => {
  const s0 = Math.floor(t0 * SR);
  const len = Math.floor(dur * SR);
  const gl = gain * Math.cos(((pan + 1) * Math.PI) / 4);
  const gr = gain * Math.sin(((pan + 1) * Math.PI) / 4);
  for (let i = 0; i < len && s0 + i < N; i++) {
    const v = fn(i / SR);
    L[s0 + i] += v * gl;
    R[s0 + i] += v * gr;
  }
};

// 和弦進行 I–V–vi–IV（C G Am F），每小節一個和弦
const CHORDS = [
  { notes: [60, 64, 67], bass: 36 }, // C
  { notes: [59, 62, 67], bass: 43 }, // G
  { notes: [60, 64, 69], bass: 45 }, // Am
  { notes: [60, 65, 69], bass: 41 }, // F
];
const BARS = 15; // 30 秒 = 15 小節

// 鋪底和弦（柔和的多泛音 + 輕微走音製造厚度）
const pad = (t0, dur, midi, gain) =>
  [-0.08, 0.08].forEach((detune, k) =>
    add(t0, dur + 0.6, gain, k ? 0.4 : -0.4, (t) => {
      const f = freq(midi + detune);
      let v = 0;
      for (let h = 1; h <= 5; h++) v += Math.sin(2 * Math.PI * f * h * t) / (h * h);
      const env = Math.min(1, t / 0.4) * Math.min(1, Math.max(0, (dur + 0.6 - t) / 0.6));
      return v * env;
    }),
  );

// 撥弦音（分解和弦）
const pluck = (t0, midi, gain, pan) =>
  add(t0, 0.6, gain, pan, (t) => {
    const f = freq(midi);
    const env = Math.exp(-t / 0.16) * Math.min(1, t / 0.004);
    return (Math.sin(2 * Math.PI * f * t) + 0.35 * Math.sin(4 * Math.PI * f * t)) * env;
  });

const bass = (t0, midi, gain) =>
  add(t0, BEAT * 0.5, gain, 0, (t) => {
    const f = freq(midi);
    const env = Math.exp(-t / 0.18) * Math.min(1, t / 0.005);
    return (Math.sin(2 * Math.PI * f * t) + 0.25 * Math.sin(4 * Math.PI * f * t)) * env;
  });

const kick = (t0, gain) =>
  add(t0, 0.35, gain, 0, (t) => {
    const phase = 2 * Math.PI * (50 * t + (100 * (1 - Math.exp(-t / 0.04))) * 0.04);
    return Math.sin(phase) * Math.exp(-t / 0.12);
  });

const clap = (t0, gain) => {
  let prev = 0;
  add(t0, 0.25, gain, 0, (t) => {
    const n = rand();
    const hp = n - prev * 0.6; // 粗略高通，讓聲音比較清脆
    prev = n;
    return hp * Math.exp(-t / 0.07);
  });
};

const hat = (t0, gain, pan) => {
  let prev = 0;
  add(t0, 0.08, gain, pan, (t) => {
    const n = rand();
    const hp = n - prev;
    prev = n;
    return hp * Math.exp(-t / 0.02);
  });
};

for (let bar = 0; bar < BARS; bar++) {
  const t = bar * BAR;
  const last = bar === BARS - 1;
  const chord = last ? CHORDS[0] : CHORDS[bar % 4];
  const full = bar >= 2 && !last; // 前 2 小節（4 秒）只有鋪底，最後一小節收尾

  chord.notes.forEach((m) => pad(t, last ? BAR * 0.9 : BAR, m - 12, 0.05));

  if (last) {
    // 收尾：一記大鼓 + 和弦長音
    kick(t, 0.9);
    chord.notes.forEach((m, i) => pluck(t + i * 0.04, m + 12, 0.18, i - 1));
    continue;
  }

  // 分解和弦，8 分音符
  const arp = [0, 1, 2, 1, 0, 2, 1, 2];
  arp.forEach((idx, i) => {
    const octave = i % 4 === 3 ? 24 : 12;
    pluck(t + i * (BEAT / 2), chord.notes[idx] + octave - 12, full ? 0.16 : 0.12, i % 2 ? 0.35 : -0.35);
  });

  if (!full) continue;

  for (let b = 0; b < 4; b++) {
    const bt = t + b * BEAT;
    kick(bt, 0.85);
    if (b % 2 === 1) clap(bt, 0.32);
    hat(bt + BEAT / 2, 0.22, 0.3);
    bass(bt, chord.bass, 0.45);
    bass(bt + BEAT / 2, chord.bass, 0.32);
  }
}

// 在進鼓前加一點上升的噪音（riser）
add(BAR * 2 - 1.5, 1.5, 0.12, 0, (t) => rand() * (t / 1.5) ** 2);

// 正規化 + 柔性限幅
let peak = 0;
for (let i = 0; i < N; i++) peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i]));
const norm = 0.9 / peak;
const buf = Buffer.alloc(44 + N * 4);
buf.write("RIFF", 0);
buf.writeUInt32LE(36 + N * 4, 4);
buf.write("WAVEfmt ", 8);
buf.writeUInt32LE(16, 16);
buf.writeUInt16LE(1, 20);
buf.writeUInt16LE(2, 22);
buf.writeUInt32LE(SR, 24);
buf.writeUInt32LE(SR * 4, 28);
buf.writeUInt16LE(4, 32);
buf.writeUInt16LE(16, 34);
buf.write("data", 36);
buf.writeUInt32LE(N * 4, 40);
for (let i = 0; i < N; i++) {
  buf.writeInt16LE(Math.round(Math.tanh(L[i] * norm * 1.2) * 32000), 44 + i * 4);
  buf.writeInt16LE(Math.round(Math.tanh(R[i] * norm * 1.2) * 32000), 46 + i * 4);
}
mkdirSync("public/music", { recursive: true });
writeFileSync("public/music/bgm.wav", buf);
console.log(`bgm.wav 已產生：${DURATION} 秒，peak 正規化係數 ${norm.toFixed(3)}`);
