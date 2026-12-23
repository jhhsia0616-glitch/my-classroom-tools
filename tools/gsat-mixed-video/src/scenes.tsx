// 九個場景。時間單位為格（30fps），0＝場景開始；at(sc, i) 是第 i 段旁白開始的格數
import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { C, hand, pen, sans, serif, typewriter, zhFont } from "./theme";
import { at, atWord, end, type SceneTiming } from "./timeline";
import { Draw, Grain, Highlight, lin, Note, Paper, Push, Sfx, Tag, Typed, useIn } from "./vox";

type P = { sc: SceneTiming };

/* ---------- 共用小元件 ---------- */

/** 白色紙卡：從下方滑入 */
const Card: React.FC<{ x: number; y: number; w: number; h?: number; at: number; rot?: number; from?: "bottom" | "top" | "left" | "right"; pad?: number; bg?: string; children: React.ReactNode; style?: React.CSSProperties }> = ({ x, y, w, h, at: a, rot = 0, from = "bottom", pad = 44, bg = C.white, children, style }) => {
  const p = useIn(a, 15, 0.9);
  const off = (1 - p) * 1300;
  const [dx, dy] = { bottom: [0, off], top: [0, -off], left: [-off, 0], right: [off, 0] }[from];
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, transform: `translate(-50%,-50%) translate(${dx}px,${dy}px) rotate(${rot + (1 - p) * 6}deg)`, background: bg, padding: pad, boxSizing: "border-box", boxShadow: "0 18px 30px rgba(30,20,5,0.28)", borderRadius: 6, ...style }}>
      {children}
    </div>
  );
};

/** 考卷空格：底線＋題號，可填入答案（手寫字） */
const Blank: React.FC<{ n: number; fill?: string; fillAt?: number; flashFrom?: number; w?: number }> = ({ n, fill, fillAt = 1e9, flashFrom = 1e9, w = 250 }) => {
  const frame = useCurrentFrame();
  const filled = frame >= fillAt;
  const pin = useIn(fillAt, 10, 0.5);
  const flash = !filled && frame >= flashFrom ? 0.55 + 0.45 * Math.sin((frame - flashFrom) / 3) : 0;
  return (
    <span style={{ display: "inline-block", position: "relative", minWidth: w, textAlign: "center", borderBottom: `5px solid ${C.ink}`, margin: "0 8px", lineHeight: 1.1, background: flash ? `rgba(255,216,61,${flash})` : undefined, borderRadius: 4 }}>
      <span style={{ position: "absolute", left: "50%", top: -2, transform: "translate(-50%,-100%)", fontFamily: sans, fontWeight: 900, fontSize: 26, color: C.coral }}>{n}</span>
      {filled ? <span style={{ fontFamily: pen, color: C.coral, fontSize: "1.3em", display: "inline-block", transform: `scale(${interpolate(pin, [0, 1], [1.8, 1])})`, opacity: Math.min(1, pin * 2) }}>{fill}</span> : <span style={{ opacity: 0 }}>__</span>}
    </span>
  );
};

/** 角落出處 */
const Source: React.FC = () => (
  <div style={{ position: "absolute", right: 46, top: 34, fontFamily: zhFont, fontSize: 24, color: "rgba(27,27,27,0.6)", background: "rgba(255,255,255,0.6)", padding: "4px 12px", borderRadius: 4 }}>
    出處：大考中心 113 學年度學測英文（第 47–50 題）
  </div>
);

/** 大印章（放大落下） */
const Stamp: React.FC<{ x: number; y: number; at: number; rot?: number; color?: string; size?: number; children: React.ReactNode; sub?: string }> = ({ x, y, at: a, rot = -6, color = C.coral, size = 120, children, sub }) => {
  const p = useIn(a, 10, 0.55);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${interpolate(p, [0, 1], [2.2, 1])})`, opacity: Math.min(1, p * 3), border: `10px solid ${color}`, borderRadius: 18, padding: "10px 40px 14px", color, textAlign: "center", fontFamily: zhFont, fontWeight: 900, fontSize: size, lineHeight: 1.05, background: "rgba(255,255,255,0.35)", whiteSpace: "nowrap" }}>
      {children}
      {sub && <div style={{ fontFamily: sans, fontSize: size * 0.32, letterSpacing: "0.3em", marginTop: 6 }}>{sub}</div>}
    </div>
  );
};

/** 文章段落卡（灰色假字行＋一句真的原文） */
const Passage: React.FC<{ x: number; y: number; w: number; at: number; children: React.ReactNode; rot?: number }> = ({ x, y, w, at: a, children, rot = 1.5 }) => (
  <Card x={x} y={y} w={w} at={a} rot={rot} pad={36} bg="#FBF8F1">
    <div style={{ fontFamily: typewriter, fontSize: 22, color: C.coral, letterSpacing: "0.15em", marginBottom: 14 }}>PASSAGE · 文章</div>
    {[0.92, 0.75].map((k, i) => <div key={i} style={{ height: 14, width: `${k * 100}%`, background: "#D9D2C3", borderRadius: 7, marginBottom: 16 }} />)}
    <div style={{ fontFamily: serif, fontSize: 44, color: C.ink, lineHeight: 1.45, margin: "6px 0 18px" }}>{children}</div>
    {[0.85, 0.6].map((k, i) => <div key={i} style={{ height: 14, width: `${k * 100}%`, background: "#D9D2C3", borderRadius: 7, marginBottom: 16 }} />)}
  </Card>
);

/** 紅筆圈起來 */
const Circle: React.FC<{ x: number; y: number; w: number; h: number; at: number; color?: string }> = ({ x, y, w, h, at: a, color = C.red }) => (
  <Draw at={a} dur={12} w={w} h={h} x={x} y={y} width={7} color={color}
    d={`M${w * 0.55},${h * 0.04} C${w * 0.95},${h * 0.02} ${w * 1.02},${h * 0.9} ${w * 0.5},${h * 0.96} C${w * 0.02},${h * 1.0} ${-w * 0.02},${h * 0.12} ${w * 0.45},${h * 0.06}`} />
);

/** 打勾／打叉 */
const Mark: React.FC<{ ok: boolean; at: number; size?: number }> = ({ ok, at: a, size = 70 }) => {
  const p = useIn(a, 9, 0.5);
  return <span style={{ display: "inline-block", fontFamily: sans, fontWeight: 900, fontSize: size, color: ok ? C.green : C.red, transform: `scale(${interpolate(p, [0, 1], [2, 1])})`, opacity: Math.min(1, p * 3), width: size, textAlign: "center" }}>{ok ? "✓" : "✗"}</span>;
};

/* ---------- 1. 開場：答案卷＋鉛筆 → 混合題印章 ---------- */
export const Hook: React.FC<P> = ({ sc }) => {
  const frame = useCurrentFrame();
  const s2 = at(sc, 1);
  const pencil = useIn(6, 16, 1);
  const stop = lin(frame, s2 - 16, s2 - 2); // 鉛筆停住、抬起
  return (
    <Paper>
      <Push to={1.06}>
        <Tag x={300} y={110} at={4} rot={-3} bg={C.navy}>GSAT ENGLISH · 學測英文</Tag>
        {/* 答案卷 */}
        <Card x={720} y={560} w={900} h={720} at={0} rot={-4} pad={50}>
          <div style={{ fontFamily: zhFont, fontWeight: 900, fontSize: 40, color: C.ink, borderBottom: `4px solid ${C.ink}`, paddingBottom: 12 }}>
            第貳部分：混合題 <span style={{ fontFamily: typewriter, fontSize: 28, color: C.coral, marginLeft: 12 }}>47–50</span>
          </div>
          {[47, 48, 49, 50].map((n, i) => (
            <div key={n} style={{ display: "flex", alignItems: "flex-end", gap: 24, marginTop: 58 }}>
              <span style={{ fontFamily: sans, fontWeight: 900, fontSize: 40, color: C.ink, width: 60 }}>{n}.</span>
              <div style={{ flex: 1, borderBottom: "3px dashed #B9B0A0", height: 56, fontFamily: pen, fontSize: 52, color: "#4a4a4a", overflow: "hidden" }}>
                {i === 0 && <Typed text="col..." at={20} cps={0.25} style={{ fontFamily: pen }} />}
              </div>
            </div>
          ))}
        </Card>
        {/* 鉛筆 */}
        <div style={{ position: "absolute", left: 980 + (1 - pencil) * 700 + Math.sin(frame / 3) * 10 * (1 - stop), top: 360 - stop * 60, transform: "rotate(-35deg)", transformOrigin: "left center", display: "flex", alignItems: "center", filter: "drop-shadow(0 10px 12px rgba(0,0,0,0.3))" }}>
          <div style={{ width: 0, height: 0, borderTop: "22px solid transparent", borderBottom: "22px solid transparent", borderRight: `54px solid #E9C89A` }} />
          <div style={{ width: 380, height: 44, background: C.yellow, borderTop: "4px solid #E0B520", borderBottom: "4px solid #E0B520", boxSizing: "border-box" }} />
          <div style={{ width: 50, height: 44, background: "#E89AA0", borderRadius: "0 8px 8px 0" }} />
        </div>
        <Note x={1500} y={300} at={30} rot={6} size={50}>not guessing...</Note>
        <Note x={1530} y={380} at={48} rot={4} size={50} color={C.navy}>writing!</Note>
        <Stamp x={1430} y={640} at={s2 + 8} size={170} sub="MIXED">混合題</Stamp>
      </Push>
      <Sfx name="swoosh" at={6} volume={0.5} />
      <Sfx name="type" at={22} volume={0.3} /><Sfx name="type" at={28} volume={0.3} />
      <Sfx name="boom" at={s2 + 6} volume={0.6} />
      <Sfx name="stamp" at={s2 + 8} volume={0.7} />
      <Grain />
    </Paper>
  );
};

/* ---------- 2. 題型速覽：三個數字＋三種題目 ---------- */
export const Overview: React.FC<P> = ({ sc }) => {
  const a = at(sc, 0);
  const facts: [string, string, number][] = [
    ["47–50", "題號", atWord(sc, 0, "第")],
    ["10 分", "一個題組", atWord(sc, 0, "一共")],
    ["3 種", "題目類型", at(sc, 1)],
  ];
  const kinds: [string, string, string, number][] = [
    ["填充", "Fill-in", C.coral, atWord(sc, 1, "填充")],
    ["多選", "Multiple choice", C.navy, atWord(sc, 1, "多選")],
    ["簡答", "Short answer", C.teal, atWord(sc, 1, "簡答")],
  ];
  return (
    <Paper>
      <Push to={1.04}>
        <div style={{ position: "absolute", left: 120, top: 90, fontFamily: zhFont, fontWeight: 900, fontSize: 64, color: C.ink }}>
          <Highlight at={a + 4}>混合題</Highlight> 是什麼？
        </div>
        {facts.map(([big, small, t], i) => {
          const P2 = () => {
            const p = useIn(t, 11, 0.6);
            return (
              <div style={{ position: "absolute", left: 330 + i * 630, top: 400, transform: `translate(-50%,-50%) rotate(${[-3, 2, -2][i]}deg) scale(${interpolate(p, [0, 1], [0.4, 1])})`, opacity: Math.min(1, p * 2), width: 480, height: 300, background: C.white, boxShadow: "0 18px 30px rgba(30,20,5,0.28)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", borderTop: `16px solid ${C.coral}` }}>
                <div style={{ fontFamily: sans, fontWeight: 900, fontSize: 120, color: C.ink, lineHeight: 1 }}>{big}</div>
                <div style={{ fontFamily: zhFont, fontWeight: 700, fontSize: 40, color: "#666", marginTop: 16 }}>{small}</div>
              </div>
            );
          };
          return <P2 key={i} />;
        })}
        {kinds.map(([zh, en, col, t], i) => (
          <Tag key={i} x={330 + i * 630} y={720} at={t} rot={[2, -3, 3][i]} bg={col} size={64} font={zhFont}>
            <b>{zh}</b> <span style={{ fontFamily: sans, fontSize: 30, opacity: 0.85 }}>{en}</span>
          </Tag>
        ))}
      </Push>
      {facts.map(([, , t], i) => <Sfx key={i} name="pop" at={t} volume={0.6} />)}
      {kinds.map(([, , , t], i) => <Sfx key={i} name="stamp" at={t} volume={0.45} />)}
      <Sfx name="marker" at={a + 4} volume={0.4} />
      <Grain />
    </Paper>
  );
};

/* ---------- 3. 填充的規則：文章的字 → 改字形 → 空格 ---------- */
export const Fill: React.FC<P> = ({ sc }) => {
  const frame = useCurrentFrame();
  const a1 = at(sc, 1), a2 = at(sc, 2);
  const fly = lin(frame, a2 + 6, a2 + 36);
  const morph = frame > a2 + 22;
  return (
    <Paper>
      <Push to={1.05}>
        <Tag x={260} y={110} at={at(sc, 0)} rot={-3} bg={C.coral} size={56} font={zhFont}><b>① 填充</b></Tag>
        {/* 左：文章 */}
        <Card x={520} y={520} w={720} h={560} at={2} rot={-2} pad={44} bg="#FBF8F1">
          <div style={{ fontFamily: typewriter, fontSize: 24, color: C.coral, letterSpacing: "0.15em", marginBottom: 26 }}>PASSAGE · 文章</div>
          {[0.95, 0.8, 0.9, 0.55, 0.85, 0.7].map((k, i) => (
            <div key={i} style={{ height: 18, width: `${k * 100}%`, background: "#D9D2C3", borderRadius: 9, marginBottom: 30 }} />
          ))}
          <div style={{ position: "absolute", left: 150, top: 262, fontFamily: serif, fontSize: 54, color: C.ink, opacity: fly > 0 ? 0.25 : 1 }}>
            <Highlight at={a1 + 4}>WORD</Highlight>
          </div>
        </Card>
        <Note x={520} y={880} at={a1 + 6} rot={-3} size={46} color={C.navy}>答案在文章裡</Note>
        {/* 右：題目空格 */}
        <Card x={1400} y={460} w={900} h={260} at={8} rot={2} pad={40}>
          <div style={{ fontFamily: serif, fontSize: 48, color: C.ink, lineHeight: 1.9, whiteSpace: "nowrap" }}>
            … use <Blank n={47} w={260} flashFrom={a2} /> intelligence …
          </div>
        </Card>
        {/* 不能照抄 */}
        <div style={{ position: "absolute", left: 1420, top: 760, transform: "translate(-50%,-50%)", fontFamily: zhFont, fontWeight: 900, fontSize: 56, color: C.ink, opacity: lin(frame, atWord(sc, 1, "不能"), atWord(sc, 1, "不能") + 8) }}>
          直接照抄 <Mark ok={false} at={atWord(sc, 1, "照抄")} size={80} />
        </div>
        {/* 飛行中的字 */}
        {fly > 0 && (
          <div style={{ position: "absolute", left: interpolate(fly, [0, 1], [380, 1275]), top: interpolate(fly, [0, 0.5, 1], [430, 250, 400]) - Math.sin(fly * Math.PI) * 60, transform: `translate(-50%,-50%) rotate(${Math.sin(fly * Math.PI) * -10}deg)`, fontFamily: morph ? pen : serif, fontSize: morph ? 70 : 54, color: morph ? C.coral : C.ink, background: morph ? "transparent" : C.yellow, padding: "0 10px" }}>
            {morph ? "word✓" : "WORD"}
          </div>
        )}
        <Tag x={930} y={250} at={a2 + 18} rot={-4} bg={C.ink} size={46} font={zhFont}>改字形！</Tag>
      </Push>
      <Sfx name="marker" at={a1 + 4} volume={0.4} />
      <Sfx name="stamp" at={atWord(sc, 1, "照抄")} volume={0.5} />
      <Sfx name="swoosh" at={a2 + 6} volume={0.55} />
      <Sfx name="pop" at={a2 + 22} volume={0.6} />
      <Grain />
    </Paper>
  );
};

/** 113 學測題目句（47、48 共用） */
/** 貼在單字正下方的手寫小標籤 */
const Under: React.FC<{ at: number; color?: string; children: React.ReactNode; label: string }> = ({ at: a, color = C.red, children, label }) => {
  const frame = useCurrentFrame();
  const p = lin(frame, a, a + 8);
  return (
    <span style={{ position: "relative", display: "inline-block" }}>
      {children}
      <span style={{ position: "absolute", left: "50%", top: "88%", transform: "translateX(-50%) rotate(-3deg)", fontFamily: hand, fontSize: 32, color, whiteSpace: "nowrap", opacity: p, clipPath: `inset(0 ${(1 - p) * 100}% 0 0)`, lineHeight: 1 }}>{label}</span>
    </span>
  );
};

const QSentence: React.FC<{ hlIntel?: number; hlSolving?: number; nAt?: number; b47: React.ReactNode; b48: React.ReactNode }> = ({ hlIntel = 1e9, hlSolving = 1e9, nAt = 1e9, b47, b48 }) => (
  <div style={{ fontFamily: serif, fontSize: 46, color: C.ink, lineHeight: 1.95 }}>
    Studies show that animals like jackdaws and turtle ants are able to use {b47}{" "}
    <Under at={nAt} label="n. 名詞"><Highlight at={hlIntel}>intelligence</Highlight></Under> in both <Highlight at={hlSolving}>solving</Highlight> problems and {b48} to new challenging environment.
  </div>
);

/* ---------- 4. 例題 47：名詞前要形容詞，collectively → collective ---------- */
export const Q47: React.FC<P> = ({ sc }) => {
  const frame = useCurrentFrame();
  const iIntel = at(sc, 3), iAdj = at(sc, 4), iFind = at(sc, 5), iWork = at(sc, 6), iColl = at(sc, 7), iAns = at(sc, 9);
  const cut = lin(frame, iColl + 10, iColl + 24);
  return (
    <Paper>
      <Push to={1.04}>
        <Source />
        <Tag x={250} y={92} at={2} rot={-3} bg={C.coral} size={46} font={zhFont}><b>例題 47</b></Tag>
        <Card x={960} y={330} w={1640} at={0} rot={-1} pad={46}>
          <QSentence hlIntel={iIntel} nAt={iIntel + 4} b47={<Under at={iAdj + 6} color={C.navy} label="adj.?"><Blank n={47} fill="collective" fillAt={iAns} flashFrom={at(sc, 1)} w={280} /></Under>} b48={<Blank n={48} w={220} />} />
        </Card>
        {/* 詞性標註 */}
        {/* 文章原文 */}
        <Passage x={960} y={770} w={1100} at={iFind}>
          … turtle ants <Highlight at={iWork + 2}>working{" "}
            <span style={{ position: "relative" }}>collective<span style={{ color: cut > 0 ? C.red : undefined, textDecoration: cut > 0.5 ? "line-through" : undefined, textDecorationThickness: 6 }}>ly</span></span>
          </Highlight> …
        </Passage>
        <Note x={1290} y={640} at={iColl + 4} rot={-4} size={44}>adv. 副詞</Note>
        {cut > 0 && <div style={{ position: "absolute", left: 1150, top: 700, fontSize: 70, transform: `translate(-50%,-50%) rotate(${-30 + cut * 30}deg)`, opacity: cut < 1 ? 1 : lin(frame, iColl + 40, iColl + 50, 1, 0) }}>✂️</div>}
        <Tag x={1530} y={890} at={iColl + 26} rot={3} bg={C.ink} size={40} font={zhFont}>去掉 -ly → 形容詞</Tag>
      </Push>
      <Sfx name="type" at={at(sc, 1)} volume={0.3} />
      <Sfx name="marker" at={iIntel} volume={0.4} />
      <Sfx name="swoosh" at={iFind} volume={0.5} />
      <Sfx name="marker" at={iWork + 2} volume={0.4} />
      <Sfx name="type" at={iColl + 12} volume={0.5} /><Sfx name="type" at={iColl + 18} volume={0.5} />
      <Sfx name="pop" at={iAns} volume={0.7} />
      <Grain />
    </Paper>
  );
};

/* ---------- 5. 例題 48：both A and B 天平，adapt → adapting ---------- */
export const Q48: React.FC<P> = ({ sc }) => {
  const frame = useCurrentFrame();
  const iBoth = at(sc, 2), iSolv = at(sc, 5), iAdapt = at(sc, 7), iAns = at(sc, 9);
  const scaleIn = useIn(iBoth, 14, 0.8);
  // 天平：右邊還沒改字形時往上翹，改成 adapting 後回到水平
  const tilt = frame < iAdapt ? lin(frame, iBoth + 10, iBoth + 24, 0, -9) : frame < iAns ? -9 : interpolate(frame, [iAns, iAns + 14], [-9, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const right = frame < iAdapt ? "?" : frame < iAns ? "adapt" : "adapting";
  const pan = (word: React.ReactNode, side: -1 | 1) => (
    <div style={{ position: "absolute", left: 960 + side * 360, top: 700 + side * Math.sin((tilt * Math.PI) / 180) * 360, transform: "translate(-50%,0)", display: "flex", flexDirection: "column", alignItems: "center" }}>
      <div style={{ width: 4, height: 70, background: C.ink }} />
      <div style={{ minWidth: 300, padding: "14px 26px", background: C.white, border: `5px solid ${C.ink}`, borderRadius: "0 0 60px 60px", textAlign: "center", fontFamily: serif, fontSize: 54, color: C.ink, boxShadow: "0 10px 16px rgba(0,0,0,0.2)" }}>{word}</div>
    </div>
  );
  return (
    <Paper>
      <Push to={1.04}>
        <Source />
        <Tag x={250} y={92} at={2} rot={-3} bg={C.coral} size={46} font={zhFont}><b>例題 48</b></Tag>
        <Card x={960} y={330} w={1640} at={0} rot={-1} pad={46}>
          <QSentence hlSolving={iSolv} b47={<Blank n={47} fill="collective" fillAt={-1} w={280} />} b48={<Blank n={48} fill="adapting" fillAt={iAns + 8} flashFrom={at(sc, 1)} w={260} />} />
        </Card>
        {/* 天平 */}
        <div style={{ opacity: scaleIn, transform: `translateY(${(1 - scaleIn) * 300}px)` }}>
          <div style={{ position: "absolute", left: 960, top: 700, width: 760, height: 12, background: C.ink, borderRadius: 6, transform: `translate(-50%,-50%) rotate(${tilt}deg)` }} />
          <div style={{ position: "absolute", left: 960, top: 706, width: 0, height: 0, transform: "translateX(-50%)", borderLeft: "50px solid transparent", borderRight: "50px solid transparent", borderBottom: `200px solid ${C.navy}` }} />
          <div style={{ position: "absolute", left: 960, top: 620, transform: "translate(-50%,-50%)", fontFamily: sans, fontWeight: 900, fontSize: 40, color: C.navy, background: C.paper, padding: "0 12px" }}>both A and B</div>
          {pan(<span>solv<span style={{ color: frame >= iSolv ? C.red : C.ink }}>ing</span></span>, -1)}
          {pan(<span style={{ fontFamily: right === "adapting" ? pen : serif, color: right === "adapting" ? C.coral : C.ink, fontSize: right === "adapting" ? 66 : 54 }}>{right === "adapting" ? <>adapt<span style={{ color: C.red }}>ing</span></> : right}</span>, 1)}
        </div>
        <Note x={420} y={600} at={iSolv + 6} rot={-5} size={44}>動名詞 V-ing</Note>
        <Note x={1530} y={560} at={at(sc, 3) + 4} rot={5} size={46} color={C.navy}>前後要對稱！</Note>
      </Push>
      <Sfx name="type" at={at(sc, 1)} volume={0.3} />
      <Sfx name="swoosh" at={iBoth} volume={0.5} />
      <Sfx name="marker" at={iSolv} volume={0.4} />
      <Sfx name="pop" at={iAdapt} volume={0.5} />
      <Sfx name="chime" at={iAns + 8} volume={0.35} />
      <Grain />
    </Paper>
  );
};

/* ---------- 6. 多選：分開判斷、兩件都對才選、選錯倒扣 ---------- */
export const Multi: React.FC<P> = ({ sc }) => {
  const frame = useCurrentFrame();
  const a0 = at(sc, 0), a1 = at(sc, 1), a2 = at(sc, 2);
  const zoom = useIn(a1, 14, 0.9);
  const warn = useIn(a2, 11, 0.6);
  const opts = ["(A)", "(B)", "(C)", "(D)", "(E)"];
  return (
    <Paper>
      <Push to={1.04}>
        <Tag x={260} y={110} at={a0} rot={-3} bg={C.navy} size={56} font={zhFont}><b>② 多選</b></Tag>
        {/* 五張選項卡，依序判斷 */}
        <div style={{ opacity: 1 - zoom * 0.75 }}>
          {opts.map((o, i) => {
            const t = atWord(sc, 0, "每個") + i * 6;
            const ok = [true, false, true, false, false][i];
            return (
              <Card key={o} x={280 + i * 340} y={420} w={280} h={300} at={a0 + i * 3} rot={[-3, 2, -1, 3, -2][i]} pad={26}>
                <div style={{ fontFamily: sans, fontWeight: 900, fontSize: 54, color: C.ink }}>{o}</div>
                {[0.9, 0.7, 0.8].map((k, j) => <div key={j} style={{ height: 14, width: `${k * 100}%`, background: "#DDD6C8", borderRadius: 7, marginTop: 20 }} />)}
                <div style={{ position: "absolute", right: 20, bottom: 10 }}>{frame >= t && <Mark ok={ok} at={t} size={90} />}</div>
              </Card>
            );
          })}
        </div>
        {/* 放大一張：兩件事 */}
        {frame >= a1 && (
          <div style={{ position: "absolute", left: 760, top: 520, transform: `translate(-50%,-50%) scale(${interpolate(zoom, [0, 1], [0.4, 1])}) rotate(-1deg)`, width: 980, background: C.white, boxShadow: "0 24px 40px rgba(30,20,5,0.3)", padding: "40px 50px", boxSizing: "border-box", borderLeft: `18px solid ${C.navy}` }}>
            <div style={{ fontFamily: sans, fontWeight: 900, fontSize: 56, color: C.ink, marginBottom: 20 }}>(B)</div>
            {[["第一件事", true, atWord(sc, 1, "兩件事")], ["第二件事", false, atWord(sc, 1, "兩件都對")]].map(([txt, ok, t], j) => (
              <div key={j} style={{ display: "flex", alignItems: "center", gap: 26, fontFamily: zhFont, fontWeight: 700, fontSize: 50, color: C.ink, marginTop: 14 }}>
                <span style={{ width: 22, height: 22, borderRadius: 11, background: C.ink }} /> {txt as string}
                <Mark ok={ok as boolean} at={(t as number) + 8} size={80} />
              </div>
            ))}
            <Stamp x={760} y={170} at={atWord(sc, 1, "才能選")} rot={-8} size={70} color={C.red}>不能選</Stamp>
          </div>
        )}
        {/* 倒扣警示牌 */}
        {frame >= a2 && (
          <div style={{ position: "absolute", left: 1520, top: 500, transform: `translate(-50%,-50%) scale(${interpolate(warn, [0, 1], [0.3, 1])}) rotate(${4 + Math.sin(frame / 5) * 1.5}deg)`, textAlign: "center" }}>
            <div style={{ width: 0, height: 0, borderLeft: "200px solid transparent", borderRight: "200px solid transparent", borderBottom: `346px solid ${C.yellow}`, filter: "drop-shadow(0 14px 20px rgba(0,0,0,0.3))", position: "relative" }} />
            <div style={{ position: "absolute", left: 0, right: 0, top: 130, fontFamily: zhFont, fontWeight: 900, fontSize: 64, color: C.ink, lineHeight: 1.15 }}>選錯<br />倒扣</div>
            <div style={{ marginTop: 30, fontFamily: zhFont, fontWeight: 900, fontSize: 46, color: C.red, opacity: lin(frame, atWord(sc, 2, "沒把握"), atWord(sc, 2, "沒把握") + 8) }}>沒把握 → 不要選</div>
          </div>
        )}
      </Push>
      {opts.map((_, i) => <Sfx key={i} name="pop" at={atWord(sc, 0, "每個") + i * 6} volume={0.4} />)}
      <Sfx name="swoosh" at={a1} volume={0.5} />
      <Sfx name="stamp" at={atWord(sc, 1, "才能選")} volume={0.6} />
      <Sfx name="boom" at={a2} volume={0.45} />
      <Grain />
    </Paper>
  );
};

/* ---------- 7. 例題 50：簡答，用文章的字回答 ---------- */
export const Q50: React.FC<P> = ({ sc }) => {
  const iDist = at(sc, 2), iFind = at(sc, 4), iPred = at(sc, 5), iWrite = at(sc, 6), iAns = at(sc, 7);
  return (
    <Paper>
      <Push to={1.04}>
        <Source />
        <Tag x={300} y={92} at={at(sc, 0)} rot={-3} bg={C.teal} size={46} font={zhFont}><b>③ 簡答・例題 50</b></Tag>
        <Card x={960} y={260} w={1500} at={at(sc, 1) - 4} rot={-1} pad={40}>
          <div style={{ fontFamily: serif, fontSize: 50, color: C.ink, lineHeight: 1.5 }}>
            <b style={{ color: C.coral }}>50.</b> What is the “<span style={{ position: "relative" }}>disturbance</span>” for jackdaws mentioned in the passage?
          </div>
        </Card>
        <Circle x={625} y={200} w={330} h={110} at={iDist} />
        <Note x={790} y={160} at={iDist + 8} rot={-4} size={40} color={C.red}>干擾 = ?</Note>
        <Passage x={720} y={620} w={1100} at={iFind} rot={-1}>
          … <Highlight at={iPred + 2}>if a <b>predator</b> (such as a <b>fox</b>) is present</Highlight> …
        </Passage>
        {/* 答案卡（橫線紙＋手寫） */}
        <Card x={1470} y={790} w={800} h={300} at={iWrite} rot={2} pad={36} bg="#FFFDF5">
          <div style={{ position: "absolute", inset: 0, backgroundImage: "repeating-linear-gradient(transparent 0 58px, #BFD4E6 58px 61px)", backgroundPosition: "0 30px", borderLeft: `4px solid ${C.coral}` }} />
          <div style={{ position: "relative", fontFamily: typewriter, fontSize: 22, color: C.teal, letterSpacing: "0.1em" }}>ANSWER</div>
          <div style={{ position: "relative", fontFamily: pen, fontSize: 58, color: C.navy, lineHeight: 1.05, marginTop: 8 }}>
            <Typed text="The presence of a predator (such as a fox)." at={iAns} cps={1.8} style={{ fontFamily: pen }} />
          </div>
        </Card>
        <Note x={1500} y={600} at={iWrite + 6} rot={-3} size={42} color={C.navy}>用文章的字・簡短完整</Note>
      </Push>
      <Sfx name="type" at={at(sc, 1)} volume={0.3} />
      <Sfx name="marker" at={iDist} volume={0.4} />
      <Sfx name="swoosh" at={iFind} volume={0.5} />
      <Sfx name="marker" at={iPred + 2} volume={0.45} />
      <Sfx name="type" at={iAns} volume={0.4} /><Sfx name="type" at={iAns + 8} volume={0.4} /><Sfx name="type" at={iAns + 16} volume={0.4} />
      <Grain />
    </Paper>
  );
};

/* ---------- 8. 寫完檢查：三格清單＋印章 ---------- */
export const Check: React.FC<P> = ({ sc }) => {
  const items: [string, string, number][] = [
    ["詞性", "adj.? n.? V-ing?", atWord(sc, 0, "詞性")],
    ["單複數", "-s / -es", atWord(sc, 0, "單複數")],
    ["時態", "-ed / -ing", atWord(sc, 0, "時態")],
  ];
  return (
    <Paper>
      <Push to={1.05}>
        {/* 板夾清單 */}
        <Card x={700} y={540} w={860} h={820} at={0} rot={-2} pad={60} bg="#FFFDF5">
          <div style={{ position: "absolute", left: "50%", top: -30, transform: "translateX(-50%)", width: 240, height: 64, background: "#8A8F98", borderRadius: 12 }} />
          <div style={{ fontFamily: zhFont, fontWeight: 900, fontSize: 62, color: C.ink, marginTop: 30 }}>寫完念一次 ✍️</div>
          {items.map(([zh, en, t], i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 30, marginTop: 60 }}>
              <div style={{ width: 86, height: 86, border: `6px solid ${C.ink}`, borderRadius: 12, display: "grid", placeItems: "center" }}><Mark ok at={t} size={80} /></div>
              <div>
                <div style={{ fontFamily: zhFont, fontWeight: 900, fontSize: 66, color: C.ink }}>{zh}</div>
                <div style={{ fontFamily: typewriter, fontSize: 30, color: "#777" }}>{en}</div>
              </div>
            </div>
          ))}
        </Card>
        <Stamp x={1450} y={560} at={at(sc, 1) + 4} rot={-10} size={96} color={C.red} sub="NO POINTS">字形沒改＝0 分</Stamp>
      </Push>
      {items.map(([, , t], i) => <Sfx key={i} name="pop" at={t} volume={0.6} />)}
      <Sfx name="stamp" at={at(sc, 1) + 4} volume={0.7} />
      <Grain />
    </Paper>
  );
};

/* ---------- 9. 結尾：三步驟口訣＋校徽 ---------- */
export const Outro: React.FC<P> = ({ sc }) => {
  const frame = useCurrentFrame();
  const steps: [string, string, string, number][] = [
    ["找得到", "FIND", C.coral, atWord(sc, 0, "找得到")],
    ["改得對", "FIX", C.navy, atWord(sc, 0, "改得對")],
    ["寫得短", "WRITE", C.teal, atWord(sc, 0, "寫得短")],
  ];
  const a1 = at(sc, 1);
  const logo = useIn(a1, 14, 0.8);
  const up = lin(frame, a1 - 6, a1 + 10);
  return (
    <Paper>
      <AbsoluteFill style={{ transform: `translateY(${-up * 200}px) scale(${1 - up * 0.25})` }}>
        <div style={{ position: "absolute", left: 960, top: 210, transform: "translate(-50%,-50%)", fontFamily: zhFont, fontWeight: 900, fontSize: 64, color: C.ink, whiteSpace: "nowrap" }}>
          <Highlight at={at(sc, 0) + 2}>混合題三步驟</Highlight>
        </div>
        {steps.map(([zh, en, col, t], i) => {
          const S = () => {
            const p = useIn(t, 10, 0.6);
            return (
              <div style={{ position: "absolute", left: 420 + i * 540, top: 520, transform: `translate(-50%,-50%) rotate(${[-3, 2, -2][i]}deg) scale(${interpolate(p, [0, 1], [0.3, 1])})`, opacity: Math.min(1, p * 2), width: 440, height: 340, background: col, color: C.white, boxShadow: "0 18px 30px rgba(30,20,5,0.3)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", borderRadius: 8 }}>
                <div style={{ fontFamily: sans, fontWeight: 900, fontSize: 40, opacity: 0.8 }}>{i + 1} · {en}</div>
                <div style={{ fontFamily: zhFont, fontWeight: 900, fontSize: 110, lineHeight: 1.2 }}>{zh}</div>
              </div>
            );
          };
          return <S key={i} />;
        })}
      </AbsoluteFill>
      {frame >= a1 - 4 && (
        <div style={{ position: "absolute", left: 960, top: 790, transform: `translate(-50%,-50%) translateY(${(1 - logo) * 200}px)`, opacity: logo, display: "flex", alignItems: "center", gap: 36 }}>
          <Img src={staticFile("assets/logo.png")} style={{ width: 150, height: 150, objectFit: "contain" }} />
          <div>
            <div style={{ fontFamily: zhFont, fontWeight: 900, fontSize: 64, color: C.ink }}>泰山高中英文科</div>
            <div style={{ fontFamily: zhFont, fontWeight: 700, fontSize: 40, color: C.coral, marginTop: 6 }}>網站「學習資源」→ 學測題型攻略卡</div>
          </div>
        </div>
      )}
      {steps.map(([, , , t], i) => <Sfx key={i} name="stamp" at={t} volume={0.5} />)}
      <Sfx name="swoosh" at={a1 - 4} volume={0.5} />
      <Sfx name="chime" at={a1 + 6} volume={0.5} />
      <Grain />
    </Paper>
  );
};
