import {
  AbsoluteFill,
  Img,
  interpolate,
  random,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { colors, zhFont } from "../theme";
import { SceneTitle, useSpringIn } from "./common";

const POSTERS = [
  {
    src: staticFile("assets/poster-speech.png"),
    caption: "英語演講比賽　北二區優勝",
    from: -1,
    tilt: -4,
    delay: 20,
  },
  {
    src: staticFile("assets/poster-vocab.png"),
    caption: "英文單字比賽　北區二等獎",
    from: 1,
    tilt: 4,
    delay: 40,
  },
];

/** 飄落的金色亮片 */
const Sparkles: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <>
      {Array.from({ length: 40 }, (_, i) => {
        const x = random(`x${i}`) * 1920;
        const speed = 2 + random(`s${i}`) * 3;
        const y = ((random(`y${i}`) * 1080 + frame * speed) % 1180) - 100;
        const size = 6 + random(`r${i}`) * 10;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: size,
              height: size,
              borderRadius: "50%",
              background: colors.gold,
              opacity: 0.25 + random(`o${i}`) * 0.5,
            }}
          />
        );
      })}
    </>
  );
};

const Poster: React.FC<(typeof POSTERS)[number]> = ({ src, caption, from, tilt, delay }) => {
  const p = useSpringIn(delay, 13);
  return (
    <div
      style={{
        opacity: p,
        transform: `translateX(${interpolate(p, [0, 1], [from * 900, 0])}px) rotate(${interpolate(p, [0, 1], [tilt * 3, tilt])}deg)`,
        textAlign: "center",
      }}
    >
      <Img
        src={src}
        style={{
          width: 760,
          borderRadius: 18,
          border: `6px solid ${colors.gold}`,
          boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
        }}
      />
      <div
        style={{
          marginTop: 30,
          fontFamily: zhFont,
          fontWeight: 900,
          fontSize: 46,
          color: colors.white,
        }}
      >
        {caption}
      </div>
    </div>
  );
};

/** 場景 4：優異表現 — 兩張得獎海報滑入 + 金色亮片 */
export const AwardsScene: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 30%, ${colors.navy} 0%, ${colors.navyDeep} 75%)`,
        alignItems: "center",
      }}
    >
      <Sparkles />
      <div style={{ marginTop: 70 }}>
        <SceneTitle zh="優異表現" en="Awards" dark align="center" />
      </div>
      <div style={{ marginTop: 60, display: "flex", gap: 80 }}>
        {POSTERS.map((p) => (
          <Poster key={p.caption} {...p} />
        ))}
      </div>
    </AbsoluteFill>
  );
};
