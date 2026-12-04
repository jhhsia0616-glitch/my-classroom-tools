// 用 macOS 內建語音（say）把 src/lines.json 的台詞變成配音檔
// 輸出：public/voice/<id>.wav，並把每句長度（格數）寫進 src/voice.json
// 用法：npm run voice
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";

const FPS = 30;
const lines = JSON.parse(readFileSync("src/lines.json", "utf8"));
const OUT = "public/voice";
mkdirSync(OUT, { recursive: true });

const sayTo = (who, text, file) => {
  const { voice, rate } = lines.voices[who];
  execFileSync("say", ["-v", voice, "-r", String(rate), "-o", file, text]);
};

const toWav = (inputs, out) => {
  const args = ["-y", "-loglevel", "error"];
  inputs.forEach((f) => args.push("-i", f));
  if (inputs.length > 1) {
    // 兩位學生齊聲：混音
    args.push("-filter_complex", `amix=inputs=${inputs.length}:normalize=0,volume=0.75`);
  }
  args.push("-ar", "44100", "-ac", "1", out);
  execFileSync("ffmpeg", args);
};

const durationFrames = (file) => {
  const sec = Number(
    execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", file])
      .toString()
      .trim(),
  );
  return Math.ceil(sec * FPS);
};

const items = [
  ...lines.skit.map((l) => ({ id: l.id, who: l.who, text: l.en })),
  { id: lines.meaning.id, who: "narrator", text: lines.meaning.say },
  { id: "word", who: "teacher", text: "vibe check" },
  ...lines.examples.map((l) => ({ id: l.id, who: l.who, text: l.en })),
  { id: lines.tip.id, who: "narrator", text: lines.tip.say },
  { id: lines.quiz.id, who: "narrator", text: lines.quiz.say },
  { id: lines.quiz.answer.id, who: lines.quiz.answer.who, text: lines.quiz.answer.en },
];

const result = {};
for (const it of items) {
  const speakers = it.who === "ab" ? ["a", "b"] : [it.who];
  const tmp = speakers.map((s, i) => `${OUT}/${it.id}_${i}.aiff`);
  speakers.forEach((s, i) => sayTo(s, it.text, tmp[i]));
  const wav = `${OUT}/${it.id}.wav`;
  toWav(tmp, wav);
  tmp.forEach((f) => rmSync(f));
  result[it.id] = durationFrames(wav);
  console.log(`${it.id.padEnd(5)} ${(result[it.id] / FPS).toFixed(2)}s  ${it.text}`);
}

writeFileSync("src/voice.json", JSON.stringify(result, null, 2) + "\n");
console.log("已寫入 src/voice.json");
