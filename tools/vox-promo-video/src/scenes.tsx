// 七個場景。時間單位為格（30fps），0＝場景開始；sc.caps[i].from 是第 i 段字幕（旁白）開始的格數
import React from "react";
import { AbsoluteFill, Img, interpolate, random, staticFile, useCurrentFrame } from "remotion";
import map from "./map.json";
import { C, hand, sans, serif, typewriter, zhFont } from "./theme";
import type { SceneTiming } from "./timeline";
import { CutOut, Draw, Grain, Highlight, lin, Note, Paper, Push, Sfx, Tag, Typed, useIn } from "./vox";

type P = { sc: SceneTiming };
const cap = (sc: SceneTiming, i: number) => sc.caps[Math.min(i, sc.caps.length - 1)];

/* 1. 開場：翻譯機一秒翻完 → 那為什麼還要學英文？ */
const OUTPUTS = ["你好，世界", "こんにちは、世界", "안녕, 세상", "Hola, mundo", "Bonjour, le monde"];
export const Hook: React.FC<P> = ({ sc }) => {
  const frame = useCurrentFrame();
  const q = cap(sc, 1).from;
  const phone = useIn(4, 13);
  const out = OUTPUTS[Math.floor(Math.max(0, frame - 26) / 14) % OUTPUTS.length];
  const head = (i: number) => useIn(q + i * 6, 12);
  const h = [head(0), head(1), head(2)];
  return (
    <Paper>
      <Push to={1.07}>
        {/* 手機 */}
        <div style={{ position: "absolute", left: 560, top: 480, width: 400, height: 760, transform: `translate(-50%,-50%) rotate(-7deg) translateY(${(1 - phone) * 900}px)`, background: C.ink, borderRadius: 56, padding: 18, boxShadow: "0 30px 40px rgba(30,20,5,0.35)" }}>
          <div style={{ background: "#FBFAF6", borderRadius: 40, height: "100%", padding: "60px 34px", boxSizing: "border-box", fontFamily: sans }}>
            <div style={{ fontWeight: 900, fontSize: 34, color: C.navy }}>Translate</div>
            <div style={{ marginTop: 40, fontSize: 24, color: "#888", fontFamily: typewriter }}>ENGLISH</div>
            <div style={{ fontSize: 44, fontWeight: 800, color: C.ink, marginTop: 8 }}><Typed text="Hello, world" at={12} cps={0.9} style={{ fontFamily: sans }} /></div>
            <div style={{ height: 3, background: "#ddd", margin: "40px 0" }} />
            <div style={{ fontSize: 24, color: "#888", fontFamily: typewriter }}>ANY LANGUAGE</div>
            <div style={{ fontSize: 46, fontWeight: 800, color: C.teal, marginTop: 8, fontFamily: `${sans}, "Apple SD Gothic Neo"`, opacity: frame > 26 ? 1 : 0 }}>{out}</div>
          </div>
        </div>
        <Tag x={790} y={210} at={30} rot={6} bg={C.red}>≈ 1 SECOND</Tag>
        <Note x={800} y={300} at={40} rot={8} size={46}>instant!</Note>

        {/* 大標：So why still learn English? */}
        <div style={{ position: "absolute", left: 1000, top: 210, fontFamily: sans, fontWeight: 900, color: C.ink, lineHeight: 1.02 }}>
          <div style={{ fontSize: 64, transform: `translateY(${(1 - h[0]) * 60}px)`, opacity: h[0] }}>So why should a teenager</div>
          <div style={{ fontSize: 150, transform: `translateY(${(1 - h[1]) * 60}px)`, opacity: h[1] }}>
            <Highlight at={q + 22}>still</Highlight> learn
          </div>
          <div style={{ fontSize: 150, transform: `translateY(${(1 - h[2]) * 60}px)`, opacity: h[2] }}>English?</div>
        </div>
        <Draw at={q + 34} dur={16} w={1920} h={1080} x={0} y={0} width={10} d="M1560,428 C1650,418 1680,498 1650,558 C1610,628 1480,623 1465,553 C1452,488 1500,433 1580,440" />
      </Push>
      <Sfx name="type" at={12} volume={0.35} /><Sfx name="type" at={18} volume={0.35} /><Sfx name="type" at={24} volume={0.35} />
      <Sfx name="stamp" at={30} volume={0.5} />
      <Sfx name="boom" at={q} volume={0.6} />
      <Sfx name="marker" at={q + 22} volume={0.45} />
      <Grain />
    </Paper>
  );
};

/* 2. 答案：AI 是工具，你才是發聲的人 */
export const Answer: React.FC<P> = ({ sc }) => {
  const c2 = cap(sc, 1);
  const half = c2.from + Math.round(c2.dur * 0.45);
  return (
    <Paper>
      <Push to={1.05} x={-20}>
        <CutOut src="assets/hero.png" x={800} y={440} w={1240} h={698} rot={-2} from="left" delay={2} torn border={14} />
        <Tag x={1180} y={110} at={10} rot={-3} bg={C.navy}>TAISHAN HIGH SCHOOL · NEW TAIPEI</Tag>
        <Tag x={1610} y={330} at={c2.from} rot={4} size={64} bg={C.ink}>AI = TOOL</Tag>
        <Tag x={1600} y={480} at={half} rot={-3} size={72} bg={C.yellow} color={C.ink} font={sans}><b>YOU = VOICE</b></Tag>
        <Draw at={half + 10} dur={14} w={1920} h={1080} x={0} y={0} head d="M1470,540 C1360,620 1180,600 1040,470" />
      </Push>
      <Sfx name="swoosh" at={0} volume={0.6} />
      <Sfx name="stamp" at={c2.from} volume={0.55} />
      <Sfx name="stamp" at={half} volume={0.6} />
      <Sfx name="marker" at={half + 10} volume={0.4} />
      <Grain />
    </Paper>
  );
};

/* 3. AI 語言小劇場：影片拍立得牆＋31＋口語便利貼 */
export const Theater: React.FC<P> = ({ sc }) => {
  const frame = useCurrentFrame();
  const c2 = cap(sc, 1), c3 = cap(sc, 2);
  const n = Math.round(lin(frame, c2.from, c2.from + 28, 0, 31));
  const note = (k: number) => useIn(c3.from + 8 + k * 14, 10);
  const notes = [note(0), note(1)];
  return (
    <Paper color={C.paperDark}>
      <Push to={1.06} y={-10}>
        {Array.from({ length: 9 }, (_, i) => {
          const col = i % 3, row = Math.floor(i / 3);
          return (
            <CutOut key={i} src={`assets/yt/v0${i + 1}.jpg`} x={330 + col * 375 + (row % 2) * 30} y={300 + row * 225} w={350} h={197} rot={(random(`r${i}`) - 0.5) * 9} delay={8 + i * 4} border={9} />
          );
        })}
        <Tag x={700} y={95} at={4} rot={-2} size={46} bg={C.ink}>AI LANGUAGE THEATER · AI 語言小劇場</Tag>
        <div style={{ position: "absolute", left: 1600, top: 330, transform: "translate(-50%,-50%)", textAlign: "center", fontFamily: sans, opacity: frame >= c2.from ? 1 : 0 }}>
          <div style={{ fontSize: 280, fontWeight: 900, color: C.red, lineHeight: 0.9 }}>{n}</div>
          <div style={{ fontFamily: typewriter, fontSize: 44, color: C.ink }}>SHORT VIDEOS</div>
        </div>
        {[["no cap", 1470, 640, -7], ["vibe check", 1730, 690, 5]].map(([t, x, y, r], k) => (
          <div key={k} style={{ position: "absolute", left: x as number, top: y as number, width: 250, height: 210, transform: `translate(-50%,-50%) rotate(${r}deg) scale(${interpolate(notes[k], [0, 1], [1.8, 1])})`, opacity: Math.min(1, notes[k] * 2), background: C.yellow, boxShadow: "0 12px 16px rgba(0,0,0,0.25)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: hand, fontSize: 50, color: C.ink, textAlign: "center" }}>
            {t}
          </div>
        ))}
        <Tag x={1470} y={800} at={c3.from + 50} rot={-3} size={36} bg={C.navy}>English</Tag>
        <Tag x={1730} y={845} at={c3.from + 60} rot={3} size={36} bg={C.teal}>日本語</Tag>
      </Push>
      <Sfx name="swoosh" at={0} volume={0.6} />
      {Array.from({ length: 9 }, (_, i) => <Sfx key={i} name="pop" at={8 + i * 4 + 3} volume={0.35} />)}
      <Sfx name="type" at={c2.from} volume={0.4} />
      <Sfx name="stamp" at={c3.from + 8} volume={0.5} /><Sfx name="stamp" at={c3.from + 22} volume={0.5} />
      <Grain />
    </Paper>
  );
};

/* 4. 地圖：從台灣拉紅線到 6 所夥伴學校 */
const VIEW = map.view;
const proj = (lon: number, lat: number) => {
  const L = lon < 0 ? lon + 360 : lon;
  return [((L - VIEW.lon0) / (VIEW.lon1 - VIEW.lon0)) * map.w, ((VIEW.lat1 - lat) / (VIEW.lat1 - VIEW.lat0)) * map.h] as const;
};
const HOME = proj(121.42, 25.05);
const SCHOOLS = [
  { lon: 135.1, lat: 34.66 }, { lon: 138.25, lat: 36.4 }, // 日本：北須磨、上田
  { lon: 127.63, lat: 37.3 }, { lon: 126.98, lat: 37.57 }, // 韓國：驪江、東丘
  { lon: 152.98, lat: -27.54 }, // 澳洲：柯林達
  { lon: -90.2, lat: 32.3 }, // 美國：森林山
];
const COUNTRY_LABELS = [
  { text: "🇯🇵 Japan ×2", lon: 139, lat: 41, dx: 40 },
  { text: "🇰🇷 Korea ×2", lon: 127, lat: 44, dx: -40 },
  { text: "🇦🇺 Australia", lon: 153, lat: -21, dx: 40 },
  { text: "🇺🇸 U.S.", lon: -90.2, lat: 39, dx: 0 },
];
export const World: React.FC<P> = ({ sc }) => {
  const frame = useCurrentFrame();
  const c2 = cap(sc, 1), c3 = cap(sc, 2);
  const z = lin(frame, c2.from - 30, c2.from + 10, 0, 1);
  const e = z * z * (3 - 2 * z);
  const s = 2.6 + (1 - 2.6) * e;
  const fx = HOME[0] + (960 - HOME[0]) * e, fy = HOME[1] + (600 - HOME[1]) * e;
  const lineAt = (i: number) => c2.from + 6 + i * 12;
  return (
    <AbsoluteFill style={{ background: C.sea }}>
      <AbsoluteFill style={{ transform: `translate(${960 - fx * s}px, ${540 - fy * s}px) scale(${s})`, transformOrigin: "0 0" }}>
        <svg width={map.w} height={map.h} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <path d={map.d} fill={C.land} stroke="#8E8473" strokeWidth={1.6 / s} />
          {SCHOOLS.map((p, i) => {
            const [x, y] = proj(p.lon, p.lat);
            const mx = (HOME[0] + x) / 2, my = Math.min(HOME[1], y) - Math.abs(x - HOME[0]) * 0.28 - 30;
            const t = lin(frame, lineAt(i), lineAt(i) + 16);
            const pin = useIn(lineAt(i) + 14, 9);
            return (
              <g key={i}>
                <path d={`M${HOME[0]},${HOME[1]} Q${mx},${my} ${x},${y}`} fill="none" stroke={C.red} strokeWidth={4 / s + 1.5} opacity={t > 0 ? 1 : 0} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - t} strokeLinecap="round" />
                <circle cx={x} cy={y} r={9 * pin} fill={C.red} stroke={C.white} strokeWidth={3} />
              </g>
            );
          })}
          <circle cx={HOME[0]} cy={HOME[1]} r={11} fill={C.ink} stroke={C.yellow} strokeWidth={5} />
        </svg>
        {COUNTRY_LABELS.map((l, i) => {
          const [x, y] = proj(l.lon, l.lat);
          const at = lineAt([0, 2, 4, 5][i]) + 18;
          const p = useIn(at, 11);
          return <div key={i} style={{ position: "absolute", left: x + l.dx, top: y, transform: `translate(-50%,-50%) scale(${p})`, fontFamily: sans, fontWeight: 900, fontSize: 30, background: C.white, padding: "4px 12px", boxShadow: "0 6px 10px rgba(0,0,0,0.2)", whiteSpace: "nowrap" }}>{l.text}</div>;
        })}
      </AbsoluteFill>
      {/* 開場的台灣標籤（在鏡頭拉遠前） */}
      <div style={{ opacity: 1 - z }}>
        <Tag x={1180} y={420} at={6} rot={-3} size={44} bg={C.ink}>TAISHAN · NEW TAIPEI</Tag>
        <Note x={1200} y={540} at={16} rot={-5} size={56}>← we start here</Note>
      </div>
      <Tag x={1260} y={520} at={c3.from} rot={-3} size={56} bg={C.ink}>6 SCHOOLS</Tag>
      <Tag x={1300} y={620} at={c3.from + 14} rot={2} size={56} bg={C.navy}>4 COUNTRIES</Tag>
      <Tag x={1280} y={725} at={c3.from + 28} rot={-2} size={60} bg={C.yellow} color={C.ink} font={sans}><b>1 CONVERSATION</b></Tag>
      <Sfx name="swoosh" at={0} volume={0.6} />
      <Sfx name="boom" at={c2.from - 30} volume={0.35} />
      {SCHOOLS.map((_, i) => <Sfx key={i} name="pop" at={lineAt(i) + 14} volume={0.35} />)}
      <Sfx name="stamp" at={c3.from} volume={0.5} /><Sfx name="stamp" at={c3.from + 14} volume={0.5} /><Sfx name="stamp" at={c3.from + 28} volume={0.6} />
      <Grain />
    </AbsoluteFill>
  );
};

/* 5. 師資：18 張大頭照＋多元選修標籤 */
const ELECTIVES: [string, string, string, string][] = [
  ["Pop Music", "英美流行音樂賞析", C.yellow, C.ink],
  ["News Media", "英語新聞面面觀", C.white, C.ink],
  ["Cross-Cultural Exchange", "跨文化理解", C.navy, C.white],
  ["J-POP Japanese", "聽 J-POP 學日文", C.teal, C.white],
];
export const Teachers: React.FC<P> = ({ sc }) => {
  const c2 = cap(sc, 1);
  return (
    <Paper>
      <Push to={1.05}>
        <Tag x={640} y={95} at={4} rot={-2} size={50} bg={C.ink}>18 TEACHERS · 18 位老師</Tag>
        {Array.from({ length: 18 }, (_, i) => {
          const col = i % 6, row = Math.floor(i / 6);
          return <CutOut key={i} src={`assets/teachers/t${String(i + 1).padStart(2, "0")}.jpg`} x={190 + col * 192} y={290 + row * 215} w={176} h={176} round border={7} rot={(random(`t${i}`) - 0.5) * 10} delay={6 + i * 2} pos="50% 25%" />;
        })}
        <div style={{ position: "absolute", left: 1560, top: 190, transform: "translate(-50%,-50%)", fontFamily: typewriter, fontSize: 40, color: C.ink, whiteSpace: "nowrap", opacity: lin(useCurrentFrame(), c2.from, c2.from + 6) }}>ELECTIVES 多元選修</div>
        {ELECTIVES.map(([en, zh, bg, fg], k) => (
          <Tag key={k} x={1560} y={300 + k * 140} at={c2.from + 10 + k * 14} rot={k % 2 ? 3 : -3} bg={bg} color={fg} font={sans} size={34}>
            <div style={{ fontWeight: 900, fontSize: 40 }}>{en}</div>
            <div style={{ fontFamily: zhFont, fontWeight: 700, fontSize: 30 }}>{zh}</div>
          </Tag>
        ))}
      </Push>
      <Sfx name="swoosh" at={0} volume={0.6} />
      {[0, 4, 8, 12, 16].map((i) => <Sfx key={i} name="pop" at={6 + i * 2 + 3} volume={0.3} />)}
      {ELECTIVES.map((_, k) => <Sfx key={k} name="stamp" at={c2.from + 10 + k * 14} volume={0.45} />)}
      <Grain />
    </Paper>
  );
};

/* 6. 成果：剪報＋兩面獎牌 */
const Medal: React.FC<{ x: number; y: number; at: number; icon: string; en: string; zh: string; rot: number }> = ({ x, y, at, icon, en, zh, rot }) => {
  const p = useIn(at, 10);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${interpolate(p, [0, 1], [1.8, 1])})`, opacity: Math.min(1, p * 2), display: "flex", alignItems: "center", gap: 26 }}>
      <div style={{ width: 190, height: 190, flexShrink: 0, borderRadius: "50%", background: "radial-gradient(circle at 35% 30%, #FFF3B0, #F2B705 45%, #B07C00)", border: "8px solid #8A6100", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 92, boxShadow: "0 14px 20px rgba(0,0,0,0.3)" }}>{icon}</div>
      <div style={{ background: C.white, padding: "14px 22px", whiteSpace: "nowrap", boxShadow: "0 8px 14px rgba(0,0,0,0.2)" }}>
        <div style={{ fontFamily: sans, fontWeight: 900, fontSize: 42, color: C.ink }}>{en}</div>
        <div style={{ fontFamily: zhFont, fontWeight: 700, fontSize: 32, color: C.navy }}>{zh}</div>
      </div>
    </div>
  );
};
export const Results: React.FC<P> = ({ sc }) => {
  const c2 = cap(sc, 1);
  const clip = useIn(2, 14);
  return (
    <Paper color={C.paperDark}>
      <Push to={1.05}>
        <div style={{ position: "absolute", left: 560, top: 440, width: 900, height: 680, transform: `translate(-50%,-50%) rotate(-3deg) translateX(${(1 - clip) * -1300}px)`, background: "#F8F4EA", padding: "40px 52px", boxSizing: "border-box", boxShadow: "0 20px 30px rgba(0,0,0,0.3)" }}>
          <div style={{ fontFamily: serif, fontWeight: 900, fontSize: 64, textAlign: "center", borderBottom: "4px double #333", paddingBottom: 8 }}>The Taishan Times</div>
          <div style={{ fontFamily: typewriter, fontSize: 22, textAlign: "center", margin: "8px 0 26px", color: "#555" }}>ENGLISH DEPARTMENT · SPECIAL EDITION</div>
          <div style={{ fontFamily: serif, fontWeight: 700, fontSize: 70, lineHeight: 1.08 }}>
            Students Win <Highlight at={c2.from + 10}>Regional Honors</Highlight>
          </div>
          {Array.from({ length: 7 }, (_, i) => (
            <div key={i} style={{ height: 12, background: "#C9C2B2", margin: "18px 0", width: `${[96, 88, 93, 70, 95, 84, 60][i]}%` }} />
          ))}
        </div>
        <Medal x={1420} y={330} at={c2.from + 4} icon="🎤" en="Speech · Winner" zh="英語演講 北二區優勝" rot={3} />
        <Medal x={1440} y={640} at={c2.from + 30} icon="📖" en="Vocabulary · 2nd Prize" zh="英文單字 北區二等獎" rot={-3} />
      </Push>
      <Sfx name="swoosh" at={2} volume={0.6} />
      <Sfx name="stamp" at={c2.from + 4} volume={0.6} />
      <Sfx name="marker" at={c2.from + 10} volume={0.4} />
      <Sfx name="stamp" at={c2.from + 30} volume={0.6} />
      <Grain />
    </Paper>
  );
};

/* 7. 片尾：Speak. Create. Connect. → logo＋Find your voice. */
export const Outro: React.FC<P> = ({ sc }) => {
  const frame = useCurrentFrame();
  const c2 = cap(sc, 1), c3 = cap(sc, 2);
  const words = ["Speak.", "Create.", "Connect."];
  const w = words.map((_, k) => useIn(c2.from + 8 + k * 14, 12));
  const up = lin(frame, c3.from - 4, c3.from + 14);
  const logo = useIn(c3.from, 12);
  const end = sc.dur;
  const fadeOut = lin(frame, end - 20, end, 0, 1);
  const urlAt = c3.from + c3.dur + 6;
  return (
    <Paper>
      <div style={{ position: "absolute", left: 0, right: 0, top: 470 - up * 330, display: "flex", justifyContent: "center", gap: 50, fontFamily: sans, fontWeight: 900, fontSize: 150 - up * 70, color: C.ink }}>
        {words.map((t, k) => (
          <span key={k} style={{ transform: `translateY(${(1 - w[k]) * 80}px)`, opacity: w[k] }}>
            {k === 2 ? <Highlight at={c2.from + 40}>{t}</Highlight> : t}
          </span>
        ))}
      </div>
      <div style={{ position: "absolute", left: 960, top: 540, transform: `translate(-50%,-50%) scale(${logo})`, opacity: Math.min(1, logo * 2), display: "flex", alignItems: "center", gap: 40 }}>
        <div style={{ width: 230, height: 230, borderRadius: "50%", background: C.white, padding: 10, boxShadow: "0 14px 22px rgba(0,0,0,0.3)" }}>
          <Img src={staticFile("assets/logo.png")} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
        </div>
        <div>
          <div style={{ fontFamily: sans, fontWeight: 900, fontSize: 100, color: C.navy, lineHeight: 1, whiteSpace: "nowrap" }}>Taishan English</div>
          <div style={{ fontFamily: zhFont, fontWeight: 900, fontSize: 52, color: C.ink, marginTop: 10 }}>新北市立泰山高中 英文科</div>
        </div>
      </div>
      <Note x={1180} y={760} at={c3.from + 30} rot={-4} size={78}>Find your voice.</Note>
      <div style={{ position: "absolute", left: 960, top: 930, transform: "translateX(-50%)", fontFamily: typewriter, fontSize: 36, color: C.ink, opacity: lin(frame, urlAt, urlAt + 10) }}>
        sites.google.com/tssh.ntpc.edu.tw/english
      </div>
      <Sfx name="swoosh" at={0} volume={0.5} />
      {words.map((_, k) => <Sfx key={k} name="pop" at={c2.from + 8 + k * 14} volume={0.4} />)}
      <Sfx name="chime" at={c3.from} volume={0.55} />
      <Sfx name="marker" at={c3.from + 30} volume={0.4} />
      <Grain />
      <AbsoluteFill style={{ background: "#000", opacity: fadeOut }} />
    </Paper>
  );
};
