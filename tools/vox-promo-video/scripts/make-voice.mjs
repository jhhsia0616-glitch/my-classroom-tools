// 用 macOS 內建語音（say）把 src/lines.json 的旁白變成配音檔
// 輸出：public/voice/<id>.wav，並把每段長度（格數）寫進 src/voice.json
// 用法：npm run voice
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";

const FPS = 30;
const lines = JSON.parse(readFileSync("src/lines.json", "utf8"));
const OUT = "public/voice";
mkdirSync(OUT, { recursive: true });

const result = {};
for (const s of lines.scenes) {
  const aiff = `${OUT}/${s.id}.aiff`, wav = `${OUT}/${s.id}.wav`;
  execFileSync("say", ["-v", lines.voice.name, "-r", String(lines.voice.rate), "-o", aiff, s.en]);
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", aiff, "-ar", "44100", "-ac", "1", wav]);
  rmSync(aiff);
  const sec = Number(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", wav]).toString().trim());
  result[s.id] = Math.ceil(sec * FPS);
  console.log(`${s.id.padEnd(9)} ${sec.toFixed(2)}s`);
}
writeFileSync("src/voice.json", JSON.stringify(result, null, 2) + "\n");
const total = Object.values(result).reduce((a, b) => a + b, 0) / FPS;
console.log(`配音合計 ${total.toFixed(1)} 秒，已寫入 src/voice.json`);
