import { AbsoluteFill, Img, interpolate, staticFile } from "remotion";
import { colors, enFont, zhFont } from "../theme";
import { useSpringIn } from "./common";
import { ClassroomBg } from "./ui";

/** 片尾：今日重點 + 下集見 */
export const OutroScene: React.FC = () => {
  const a = useSpringIn(0, 12);
  const b = useSpringIn(12, 10);
  const c = useSpringIn(28);
  const d = useSpringIn(48);
  return (
    <AbsoluteFill>
      <ClassroomBg dim={0.78} />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", gap: 16 }}>
        <div style={{ fontFamily: zhFont, fontWeight: 800, fontSize: 46, color: colors.gold, letterSpacing: 8, opacity: a }}>
          今天學會了
        </div>
        <div
          style={{
            fontFamily: enFont,
            fontWeight: 800,
            fontSize: 190,
            color: colors.white,
            lineHeight: 1.05,
            opacity: b,
            transform: `scale(${interpolate(b, [0, 1], [0.6, 1])})`,
          }}
        >
          vibe check
        </div>
        <div style={{ fontFamily: zhFont, fontWeight: 700, fontSize: 52, color: colors.white, opacity: c }}>
          ＝ 確認一下大家的心情、現場的氣氛
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 22, marginTop: 50, opacity: d }}>
          <Img src={staticFile("assets/logo.png")} style={{ width: 100, height: 100, borderRadius: "50%", border: `4px solid ${colors.white}` }} />
          <div style={{ color: colors.white }}>
            <div style={{ fontFamily: zhFont, fontWeight: 900, fontSize: 46 }}>泰山高中英文科・AI 語言小劇場</div>
            <div style={{ fontFamily: enFont, fontWeight: 600, fontSize: 32, color: colors.gold }}>
              English TSSH · See you next time!
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
