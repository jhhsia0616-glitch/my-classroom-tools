import { AbsoluteFill, interpolate } from "remotion";
import { colors, enFont, zhFont } from "../theme";
import { TIP_CUE } from "../timeline";
import { SceneTitle, useSpringIn } from "./common";
import { Line, ShowBadge } from "./ui";

const Card: React.FC<{ icon: string; zh: string; en: string; say: string; bg: string; fg: string; delay: number }> = ({
  icon,
  zh,
  en,
  say,
  bg,
  fg,
  delay,
}) => {
  const p = useSpringIn(delay, 12);
  return (
    <div
      style={{
        width: 760,
        minHeight: 400,
        borderRadius: 34,
        background: bg,
        color: fg,
        padding: "36px 50px",
        boxSizing: "border-box",
        boxShadow: "0 20px 50px rgba(0,0,0,0.35)",
        opacity: p,
        transform: `translateY(${interpolate(p, [0, 1], [60, 0])}px)`,
      }}
    >
      <div style={{ fontSize: 80 }}>{icon}</div>
      <div style={{ fontFamily: zhFont, fontWeight: 900, fontSize: 56, marginTop: 10 }}>{zh}</div>
      <div style={{ fontFamily: enFont, fontWeight: 600, fontSize: 30, opacity: 0.8 }}>{en}</div>
      <div style={{ fontFamily: enFont, fontWeight: 800, fontSize: 48, marginTop: 30 }}>“{say}”</div>
    </div>
  );
};

/** 使用小提醒：口語 vs 正式 */
export const TipScene: React.FC = () => (
  <AbsoluteFill style={{ background: `linear-gradient(135deg, ${colors.navy} 0%, ${colors.navyDeep} 100%)` }}>
    <ShowBadge />
    <div style={{ position: "absolute", left: 110, top: 140 }}>
      <SceneTitle zh="使用小提醒" en="Tip" dark />
    </div>
    <div style={{ position: "absolute", top: 340, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 70 }}>
      <Card icon="😎" zh="朋友之間・輕鬆聊天" en="Casual" say="Vibe check!" bg={colors.teal} fg={colors.white} delay={TIP_CUE.from + 15} />
      <Card
        icon="👔"
        zh="正式場合・課堂報告"
        en="Formal"
        say="How is everyone feeling?"
        bg={colors.coral}
        fg={colors.white}
        delay={TIP_CUE.from + 120}
      />
    </div>
    <Line cue={TIP_CUE} />
  </AbsoluteFill>
);
