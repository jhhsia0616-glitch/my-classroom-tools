import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { colors, enFont, zhFont } from "../theme";
import { useSpringIn } from "./common";

const TAGLINE = "Learning English in the Age of AI";

/** 場景 1：頁首照片緩慢推近 + 校徽 + 科名 + 打字機標語 */
export const IntroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [0, 150], [1.05, 1.18]);
  const logo = useSpringIn(10, 10);
  const title = useSpringIn(25);
  const chars = Math.floor(
    interpolate(frame, [55, 110], [0, TAGLINE.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );
  const cursorOn = Math.floor(frame / 8) % 2 === 0;

  return (
    <AbsoluteFill style={{ backgroundColor: colors.navyDeep }}>
      <Img
        src={staticFile("assets/hero.png")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `scale(${zoom})`,
        }}
      />
      <AbsoluteFill
        style={{
          background: `linear-gradient(180deg, rgba(18,35,63,0.55) 0%, rgba(18,35,63,0.85) 100%)`,
        }}
      />
      <AbsoluteFill
        style={{ justifyContent: "center", alignItems: "center", gap: 28 }}
      >
        <Img
          src={staticFile("assets/logo.png")}
          style={{
            width: 190,
            height: 190,
            borderRadius: "50%",
            border: `6px solid ${colors.white}`,
            boxShadow: "0 12px 40px rgba(0,0,0,0.4)",
            transform: `scale(${logo}) rotate(${interpolate(logo, [0, 1], [-90, 0])}deg)`,
          }}
        />
        <div
          style={{
            fontFamily: zhFont,
            fontWeight: 900,
            fontSize: 128,
            color: colors.white,
            letterSpacing: 12,
            opacity: title,
            transform: `translateY(${interpolate(title, [0, 1], [60, 0])}px)`,
            textShadow: "0 6px 30px rgba(0,0,0,0.5)",
          }}
        >
          泰山高中英文科
        </div>
        <div
          style={{
            fontFamily: enFont,
            fontWeight: 600,
            fontSize: 52,
            color: colors.gold,
            height: 64,
          }}
        >
          {TAGLINE.slice(0, chars)}
          <span style={{ opacity: cursorOn && frame < 130 ? 1 : 0 }}>|</span>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
