// 用 macOS 內建語音把 src/lines.json 的旁白變成配音檔：中文美佳、英文 Samantha
// 每個場景的 parts 依序合成後接成一個檔：public/voice/<id>.wav
// 每段開始的格數與長度寫進 src/voice.json（動畫和字幕靠它對時間）
// 用法：npm run voice
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";

const FPS = 30, SR = 44100;
const lines = JSON.parse(readFileSync("src/lines.json", "utf8"));
const OUT = "public/voice";
mkdirSync(OUT, { recursive: true });

const silence = (sec) => Buffer.alloc(Math.round(sec * SR) * 2);
const wavHeader = (n) => {
  const b = Buffer.alloc(44);
  b.write("RIFF", 0); b.writeUInt32LE(36 + n, 4); b.write("WAVE", 8); b.write("fmt ", 12);
  b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(SR, 24);
  b.writeUInt32LE(SR * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write("data", 36); b.writeUInt32LE(n, 40);
  return b;
};

const result = {};
for (const s of lines.scenes) {
  const bufs = [], parts = [];
  let bytes = 0;
  s.parts.forEach((p, i) => {
    const v = lines.voices[p.v];
    const aiff = `${OUT}/_tmp.aiff`;
    execFileSync("say", ["-v", v.name, "-r", String(v.rate), "-o", aiff, p.say ?? p.t]);
    // 轉成 44.1k 單聲道 PCM，並裁掉頭尾靜音，接起來比較緊湊
    const pcm = execFileSync("ffmpeg", ["-loglevel", "error", "-i", aiff, "-af",
      "silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse",
      "-ar", String(SR), "-ac", "1", "-f", "s16le", "-"], { maxBuffer: 1 << 28 });
    rmSync(aiff);
    // 段與段之間的停頓：上一段是句尾就停久一點
    if (i > 0) {
      const prev = s.parts[i - 1].t.trim();
      const gap = /[。！？.?：:]$/.test(prev) ? 0.45 : /[，,]$/.test(prev) ? 0.25 : 0.12;
      const g = silence(gap); bufs.push(g); bytes += g.length;
    }
    const from = bytes / 2 / SR;
    bufs.push(pcm); bytes += pcm.length;
    parts.push({ from: Math.round(from * FPS), dur: Math.ceil((pcm.length / 2 / SR) * FPS) });
  });
  const data = Buffer.concat(bufs);
  writeFileSync(`${OUT}/${s.id}.wav`, Buffer.concat([wavHeader(data.length), data]));
  const total = Math.ceil((data.length / 2 / SR) * FPS);
  result[s.id] = { total, parts };
  console.log(`${s.id.padEnd(9)} ${(total / FPS).toFixed(2)}s`);
}
writeFileSync("src/voice.json", JSON.stringify(result, null, 1) + "\n");
const sum = Object.values(result).reduce((a, b) => a + b.total, 0) / FPS;
console.log(`配音合計 ${sum.toFixed(1)} 秒，已寫入 src/voice.json`);
