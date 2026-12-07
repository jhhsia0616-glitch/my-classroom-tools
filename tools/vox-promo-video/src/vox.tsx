// Vox 拼貼風格的共用元件：紙張底、底片顆粒、剪貼照片、撕紙邊、螢光筆、手繪箭頭、打字標籤、字幕
import React from "react";
import { AbsoluteFill, Html5Audio, Img, interpolate, random, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { C, hand, sans, typewriter, zhFont } from "./theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** 進場彈簧（0→1），delay 單位為格 */
export const useIn = (delay = 0, damping = 13, mass = 0.8) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - delay, fps, config: { damping, mass } });
};
export const lin = (frame: number, a: number, b: number, from = 0, to = 1) => interpolate(frame, [a, b], [from, to], clamp);

/** 米色紙張底（纖維紋理＋暗角） */
export const Paper: React.FC<{ color?: string; children?: React.ReactNode }> = ({ color = C.paper, children }) => (
  <AbsoluteFill style={{ background: color }}>
    <svg width="100%" height="100%" style={{ position: "absolute", inset: 0, opacity: 0.5, mixBlendMode: "multiply" }}>
      <filter id="fiber">
        <feTurbulence type="fractalNoise" baseFrequency="0.012 0.06" numOctaves={3} seed={3} />
        <feColorMatrix values="0 0 0 0 0.55  0 0 0 0 0.48  0 0 0 0 0.36  0 0 0 0.35 0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#fiber)" />
    </svg>
    {children}
  </AbsoluteFill>
);

/** 底片顆粒＋暗角（每格換 seed，畫面會微微跳動） */
export const Grain: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width="100%" height="100%" style={{ position: "absolute", inset: 0, opacity: 0.16, mixBlendMode: "multiply" }}>
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={frame % 12} />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#grain)" />
      </svg>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, transparent 55%, rgba(40,25,10,0.35) 100%)" }} />
    </AbsoluteFill>
  );
};

/** 鏡頭緩慢推近（Vox 常見的 Ken Burns） */
export const Push: React.FC<{ from?: number; to?: number; x?: number; y?: number; children: React.ReactNode }> = ({ from = 1, to = 1.06, x = 0, y = 0, children }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = lin(frame, 0, durationInFrames, 0, 1);
  const s = from + (to - from) * p;
  return <AbsoluteFill style={{ transform: `translate(${x * p}px, ${y * p}px) scale(${s})` }}>{children}</AbsoluteFill>;
};

/** 撕紙邊的多邊形（固定 seed，每次渲染一樣） */
export const tornClip = (seed: string, jag = 1.4, n = 28) => {
  const pts: string[] = [];
  const r = (i: number) => random(`${seed}-${i}`) * jag;
  for (let i = 0; i <= n; i++) pts.push(`${(i / n) * 100}% ${r(i)}%`);
  for (let i = 0; i <= n; i++) pts.push(`${100 - r(i + 100)}% ${(i / n) * 100}%`);
  for (let i = n; i >= 0; i--) pts.push(`${(i / n) * 100}% ${100 - r(i + 200)}%`);
  for (let i = n; i >= 0; i--) pts.push(`${r(i + 300)}% ${(i / n) * 100}%`);
  return `polygon(${pts.join(",")})`;
};

/** 剪貼照片：白邊＋陰影＋傾斜，從畫面外甩進來 */
export const CutOut: React.FC<{
  src: string; x: number; y: number; w: number; h?: number; rot?: number; delay?: number;
  from?: "left" | "right" | "top" | "bottom" | "drop"; border?: number; torn?: boolean; round?: boolean;
  fit?: "cover" | "contain"; pos?: string; style?: React.CSSProperties; children?: React.ReactNode;
}> = ({ src, x, y, w, h, rot = 0, delay = 0, from = "drop", border = 10, torn = false, round = false, fit = "cover", pos = "center", style, children }) => {
  const p = useIn(delay, 14, 0.9);
  const off = (1 - p) * 1400;
  const [dx, dy] = { left: [-off, 0], right: [off, 0], top: [0, -off], bottom: [0, off], drop: [0, 0] }[from];
  const sc = from === "drop" ? interpolate(p, [0, 1], [1.35, 1]) : 1;
  const op = from === "drop" ? Math.min(1, p * 3) : 1;
  const r = rot + (1 - p) * (from === "left" ? -14 : 14);
  return (
    <div
      style={{
        position: "absolute", left: x, top: y, width: w, height: h,
        transform: `translate(-50%, -50%) translate(${dx}px, ${dy}px) rotate(${r}deg) scale(${sc})`, opacity: op,
        filter: "drop-shadow(0 14px 18px rgba(30,20,5,0.35))", ...style,
      }}
    >
      <div style={{ background: C.white, padding: border, width: "100%", height: "100%", boxSizing: "border-box", clipPath: torn ? tornClip(src) : undefined, borderRadius: round ? "50%" : 2 }}>
        <Img src={staticFile(src)} style={{ width: "100%", height: h ? "100%" : undefined, objectFit: fit, objectPosition: pos, display: "block", borderRadius: round ? "50%" : 0, filter: "contrast(1.05) saturate(0.85)" }} />
      </div>
      {children}
    </div>
  );
};

/** 螢光筆：文字後方的黃色色塊由左往右刷開 */
export const Highlight: React.FC<{ at: number; color?: string; children: React.ReactNode; dur?: number }> = ({ at, color = C.yellow, children, dur = 10 }) => {
  const frame = useCurrentFrame();
  const p = lin(frame, at, at + dur);
  return (
    <span style={{ position: "relative", display: "inline-block", zIndex: 0 }}>
      <span style={{ position: "absolute", left: "-0.12em", right: "-0.12em", top: "0.12em", bottom: "0.02em", background: color, transform: `scaleX(${p}) skewX(-8deg)`, transformOrigin: "left", zIndex: -1, borderRadius: 4 }} />
      {children}
    </span>
  );
};

/** 手繪線條（SVG path 依序畫出） */
export const Draw: React.FC<{ d: string; at: number; dur?: number; color?: string; width?: number; style?: React.CSSProperties; viewBox?: string; w: number; h: number; x: number; y: number; head?: boolean }> = ({ d, at, dur = 14, color = C.red, width = 9, viewBox, w, h, x, y, head = false, style }) => {
  const frame = useCurrentFrame();
  const p = lin(frame, at, at + dur);
  return (
    <svg width={w} height={h} viewBox={viewBox ?? `0 0 ${w} ${h}`} style={{ position: "absolute", left: x, top: y, overflow: "visible", ...style }}>
      <defs>
        <marker id={`ah-${at}`} viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill={color} />
        </marker>
      </defs>
      <path d={d} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} markerEnd={head && p > 0.95 ? `url(#ah-${at})` : undefined} />
    </svg>
  );
};

/** 打字機文字（逐字出現） */
export const Typed: React.FC<{ text: string; at: number; cps?: number; style?: React.CSSProperties }> = ({ text, at, cps = 1.4, style }) => {
  const frame = useCurrentFrame();
  const n = Math.max(0, Math.floor((frame - at) * cps));
  return <span style={{ fontFamily: typewriter, ...style }}>{text.slice(0, n)}</span>;
};

/** 標籤紙條（貼上去的感覺） */
export const Tag: React.FC<{ x: number; y: number; at: number; rot?: number; bg?: string; color?: string; size?: number; children: React.ReactNode; font?: string; anchor?: "center" | "left" }> = ({ x, y, at, rot = -2, bg = C.ink, color = C.white, size = 40, children, font = typewriter, anchor = "center" }) => {
  const p = useIn(at, 11, 0.6);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(${anchor === "center" ? "-50%" : "0"}, -50%) rotate(${rot}deg) scale(${interpolate(p, [0, 1], [1.6, 1])})`, opacity: Math.min(1, p * 2.5), background: bg, color, fontFamily: font, fontSize: size, padding: "0.25em 0.6em", whiteSpace: "nowrap", boxShadow: "0 8px 14px rgba(0,0,0,0.25)", clipPath: tornClip(`tag-${at}-${x}`, 2.5, 14) }}>
      {children}
    </div>
  );
};

/** 手寫註記 */
export const Note: React.FC<{ x: number; y: number; at: number; rot?: number; size?: number; color?: string; children: React.ReactNode }> = ({ x, y, at, rot = -4, size = 52, color = C.red, children }) => {
  const frame = useCurrentFrame();
  const p = lin(frame, at, at + 8);
  return <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) rotate(${rot}deg)`, fontFamily: hand, fontSize: size, color, opacity: p, clipPath: `inset(0 ${(1 - p) * 100}% 0 0)`, whiteSpace: "nowrap" }}>{children}</div>;
};

/** 音效：在場景內第 at 格播放 */
export const Sfx: React.FC<{ name: string; at: number; volume?: number }> = ({ name, at, volume = 0.5 }) => (
  <Sequence from={Math.max(0, Math.round(at))} durationInFrames={90} layout="none">
    <Html5Audio src={staticFile(`sfx/${name}.wav`)} volume={volume} />
  </Sequence>
);

/** 雙語字幕：上英（黃）下中（白） */
export const Captions: React.FC<{ caps: { en: string; zh: string; from: number; dur: number }[] }> = ({ caps }) => {
  const frame = useCurrentFrame();
  const c = caps.find((k) => frame >= k.from && frame < k.from + k.dur + 6);
  if (!c) return null;
  const p = lin(frame, c.from, c.from + 5);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 46, display: "flex", flexDirection: "column", alignItems: "center", gap: 6, opacity: p }}>
      <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 36, color: C.yellow, background: "rgba(20,20,20,0.82)", padding: "4px 18px", maxWidth: 1600, textAlign: "center" }}>{c.en}</div>
      <div style={{ fontFamily: zhFont, fontWeight: 700, fontSize: 40, color: C.white, background: "rgba(20,20,20,0.82)", padding: "4px 18px", maxWidth: 1600, textAlign: "center" }}>{c.zh}</div>
    </div>
  );
};
