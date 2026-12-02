import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { colors, enFont, zhFont } from "../theme";
import { SceneTitle, useSpringIn } from "./common";

// 31 部影片縮圖（v01–v25 英語、v26–v31 日語），取 12 部排成 3×4 牆
const THUMBS = [1, 6, 4, 21, 7, 9, 26, 15, 2, 12, 28, 30].map((n) =>
  staticFile(`assets/yt/v${String(n).padStart(2, "0")}.jpg`),
);

// 依序跳出的口語字卡
const CHIPS: { text: string; x: number; y: number; color: string; delay: number }[] = [
  { text: "No cap!", x: 40, y: 360, color: colors.coral, delay: 60 },
  { text: "snatched", x: 330, y: 360, color: colors.gold, delay: 75 },
  { text: "Let him cook!", x: 40, y: 490, color: colors.teal, delay: 90 },
  { text: "めんどい", x: 440, y: 490, color: colors.coral, delay: 105 },
  { text: "vibe check", x: 40, y: 620, color: colors.gold, delay: 120 },
];

const Thumb: React.FC<{ src: string; index: number }> = ({ src, index }) => {
  const p = useSpringIn(8 + index * 5, 12);
  return (
    <Img
      src={src}
      style={{
        width: 340,
        height: 191,
        objectFit: "cover",
        borderRadius: 14,
        boxShadow: "0 10px 30px rgba(0,0,0,0.45)",
        opacity: p,
        transform: `scale(${interpolate(p, [0, 1], [0.6, 1])}) rotate(${interpolate(p, [0, 1], [index % 2 ? 8 : -8, 0])}deg)`,
      }}
    />
  );
};

const Chip: React.FC<(typeof CHIPS)[number]> = ({ text, x, y, color, delay }) => {
  const frame = useCurrentFrame();
  const p = useSpringIn(delay, 9);
  const bob = Math.sin((frame - delay) / 12) * 6;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y + bob,
        padding: "16px 34px",
        borderRadius: 999,
        background: color,
        color: colors.navyDeep,
        fontFamily: enFont,
        fontWeight: 800,
        fontSize: 44,
        boxShadow: "0 10px 30px rgba(0,0,0,0.35)",
        transform: `scale(${p})`,
        whiteSpace: "nowrap",
      }}
    >
      {text}
    </div>
  );
};

/** 場景 2：AI 語言小劇場 — 影片縮圖牆 + 口語字卡 + 數字 */
export const TheaterScene: React.FC = () => {
  const frame = useCurrentFrame();
  const drift = interpolate(frame, [0, 225], [0, -60]);
  const stat = useSpringIn(150, 12);

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 70% 40%, ${colors.navy} 0%, ${colors.navyDeep} 70%)`,
      }}
    >
      {/* 右側縮圖牆，緩慢往上漂移 */}
      <div
        style={{
          position: "absolute",
          right: 60,
          top: 120 + drift,
          display: "grid",
          gridTemplateColumns: "repeat(3, 340px)",
          gap: 22,
        }}
      >
        {THUMBS.map((src, i) => (
          <Thumb key={i} src={src} index={i} />
        ))}
      </div>

      {/* 左側文字區 */}
      <div style={{ position: "absolute", left: 110, top: 110, width: 760 }}>
        <SceneTitle zh="AI 語言小劇場" en="AI Language Mini Theater" dark />
      </div>
      <div style={{ position: "absolute", left: 70, top: 0, width: 800, height: 1080 }}>
        {CHIPS.map((c) => (
          <Chip key={c.text} {...c} />
        ))}
      </div>
      <div
        style={{
          position: "absolute",
          left: 110,
          bottom: 90,
          fontFamily: zhFont,
          color: colors.white,
          opacity: stat,
          transform: `translateY(${interpolate(stat, [0, 1], [30, 0])}px)`,
        }}
      >
        <span style={{ fontFamily: enFont, fontWeight: 800, fontSize: 120, color: colors.gold }}>
          31
        </span>
        <span style={{ fontSize: 50, fontWeight: 700, marginLeft: 16 }}>
          部 AI 口語短劇・英日雙語
        </span>
      </div>
    </AbsoluteFill>
  );
};
