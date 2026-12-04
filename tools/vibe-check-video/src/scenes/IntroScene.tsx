import { AbsoluteFill, Img, interpolate, staticFile } from "remotion";
import { colors, enFont, zhFont } from "../theme";
import { useSpringIn } from "./common";
import { ClassroomBg } from "./ui";

/** 片頭：AI 語言小劇場 × vibe check */
export const IntroScene: React.FC = () => {
  const logo = useSpringIn(0, 12);
  const kicker = useSpringIn(8);
  const word = useSpringIn(16, 9);
  const sub = useSpringIn(32);
  return (
    <AbsoluteFill>
      <ClassroomBg dim={0.72} />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", gap: 18 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20, opacity: logo, transform: `scale(${logo})` }}>
          <Img src={staticFile("assets/logo.png")} style={{ width: 90, height: 90, borderRadius: "50%", border: `4px solid ${colors.white}` }} />
          <div style={{ fontFamily: enFont, fontWeight: 800, fontSize: 40, color: colors.white, letterSpacing: 4 }}>
            English TSSH
          </div>
        </div>
        <div
          style={{
            fontFamily: zhFont,
            fontWeight: 800,
            fontSize: 44,
            color: colors.gold,
            letterSpacing: 8,
            opacity: kicker,
            transform: `translateY(${interpolate(kicker, [0, 1], [30, 0])}px)`,
          }}
        >
          AI 語言小劇場・流行口語短句
        </div>
        <div
          style={{
            fontFamily: enFont,
            fontWeight: 800,
            fontSize: 230,
            color: colors.white,
            lineHeight: 1,
            transform: `scale(${interpolate(word, [0, 1], [0.4, 1])}) rotate(${interpolate(word, [0, 1], [-6, 0])}deg)`,
            opacity: word,
            textShadow: "0 12px 40px rgba(0,0,0,0.5)",
          }}
        >
          vibe check
        </div>
        <div style={{ width: interpolate(sub, [0, 1], [0, 520]), height: 12, borderRadius: 6, background: colors.gold }} />
        <div style={{ fontFamily: zhFont, fontWeight: 700, fontSize: 56, color: colors.white, opacity: sub, marginTop: 8 }}>
          確認一下，大家的狀態如何？
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
