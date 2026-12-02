import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { colors, enFont, zhFont } from "../theme";

/** 從 delay 格開始的彈簧進場值（0 → 1） */
export const useSpringIn = (delay = 0, damping = 14) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - delay, fps, config: { damping } });
};

/** 場景標題：中文大字 + 英文小字，由下往上浮現 */
export const SceneTitle: React.FC<{
  zh: string;
  en: string;
  delay?: number;
  dark?: boolean;
  align?: "left" | "center";
}> = ({ zh, en, delay = 0, dark = false, align = "left" }) => {
  const p = useSpringIn(delay);
  const textColor = dark ? colors.white : colors.navy;
  return (
    <div
      style={{
        textAlign: align,
        opacity: p,
        transform: `translateY(${interpolate(p, [0, 1], [40, 0])}px)`,
      }}
    >
      <div
        style={{
          fontFamily: enFont,
          fontWeight: 800,
          fontSize: 30,
          letterSpacing: 6,
          color: colors.gold,
          textTransform: "uppercase",
        }}
      >
        {en}
      </div>
      <div
        style={{
          fontFamily: zhFont,
          fontWeight: 900,
          fontSize: 84,
          color: textColor,
          lineHeight: 1.15,
          marginTop: 6,
        }}
      >
        {zh}
      </div>
      <div
        style={{
          width: interpolate(p, [0, 1], [0, 140]),
          height: 8,
          borderRadius: 4,
          background: colors.gold,
          marginTop: 18,
          marginLeft: align === "center" ? "auto" : 0,
          marginRight: align === "center" ? "auto" : 0,
        }}
      />
    </div>
  );
};
