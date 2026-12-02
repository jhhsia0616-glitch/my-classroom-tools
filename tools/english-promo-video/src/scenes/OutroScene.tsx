import {
  AbsoluteFill,
  Img,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { colors, enFont, zhFont } from "../theme";
import { useSpringIn } from "./common";

const RESOURCES = [
  { src: "assets/res-career.jpg", zh: "職場英語", en: "Career English" },
  { src: "assets/res-university.jpg", zh: "大學資源", en: "University Partnerships" },
  { src: "assets/res-diverse.jpg", zh: "多元學習", en: "Diverse Learning" },
  { src: "assets/res-global.jpg", zh: "國際教育", en: "Global Exchange" },
];

const Tile: React.FC<(typeof RESOURCES)[number] & { index: number }> = ({
  src,
  zh,
  en,
  index,
}) => {
  const p = useSpringIn(index * 10, 14);
  return (
    <div
      style={{
        position: "relative",
        overflow: "hidden",
        borderRadius: 20,
        opacity: p,
        transform: `scale(${interpolate(p, [0, 1], [0.85, 1])})`,
      }}
    >
      <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(180deg, rgba(0,0,0,0) 35%, rgba(18,35,63,0.97) 88%)",
        }}
      />
      <div style={{ position: "absolute", left: 32, bottom: 26, color: colors.white }}>
        <div style={{ fontFamily: zhFont, fontWeight: 900, fontSize: 54 }}>{zh}</div>
        <div style={{ fontFamily: enFont, fontWeight: 600, fontSize: 26, color: colors.gold }}>
          {en}
        </div>
      </div>
    </div>
  );
};

const ResourcesGrid: React.FC = () => {
  const frame = useCurrentFrame();
  const out = interpolate(frame, [80, 100], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill
      style={{
        padding: 60,
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gridTemplateRows: "1fr 1fr",
        gap: 30,
        opacity: out,
        transform: `scale(${interpolate(out, [0, 1], [1.08, 1])})`,
      }}
    >
      {RESOURCES.map((r, i) => (
        <Tile key={r.zh} {...r} index={i} />
      ))}
    </AbsoluteFill>
  );
};

const EndCard: React.FC = () => {
  const logo = useSpringIn(0, 11);
  const title = useSpringIn(12);
  const sub = useSpringIn(24);
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", gap: 26 }}>
      <Img
        src={staticFile("assets/logo.png")}
        style={{
          width: 220,
          height: 220,
          borderRadius: "50%",
          border: `6px solid ${colors.white}`,
          transform: `scale(${logo})`,
        }}
      />
      <div
        style={{
          fontFamily: zhFont,
          fontWeight: 900,
          fontSize: 110,
          color: colors.white,
          letterSpacing: 10,
          opacity: title,
          transform: `translateY(${interpolate(title, [0, 1], [40, 0])}px)`,
        }}
      >
        泰山高中英文科
      </div>
      <div
        style={{
          fontFamily: enFont,
          fontWeight: 600,
          fontSize: 46,
          color: colors.gold,
          opacity: sub,
        }}
      >
        Learning English in the Age of AI
      </div>
      <div
        style={{
          marginTop: 20,
          padding: "14px 40px",
          borderRadius: 999,
          border: `3px solid ${colors.white}`,
          fontFamily: zhFont,
          fontWeight: 700,
          fontSize: 36,
          color: colors.white,
          opacity: sub,
        }}
      >
        搜尋「泰山英文科」
      </div>
    </AbsoluteFill>
  );
};

/** 場景 5：四大學習資源快閃 → 片尾校徽與標語 */
export const OutroScene: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: colors.navyDeep }}>
      <Sequence durationInFrames={100}>
        <ResourcesGrid />
      </Sequence>
      <Sequence from={95}>
        <EndCard />
      </Sequence>
    </AbsoluteFill>
  );
};
