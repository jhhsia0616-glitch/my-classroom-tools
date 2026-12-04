import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { colors, enFont, zhFont } from "../theme";
import { MEANING_CUE, WORD_CUE } from "../timeline";
import { SceneTitle, useSpringIn } from "./common";
import { Line, ShowBadge } from "./ui";

const Part: React.FC<{ en: string; zh: string; delay: number }> = ({ en, zh, delay }) => {
  const p = useSpringIn(delay, 12);
  return (
    <div
      style={{
        width: 520,
        padding: "28px 0",
        borderRadius: 26,
        background: "rgba(255,255,255,0.08)",
        border: `3px solid rgba(255,255,255,0.25)`,
        textAlign: "center",
        opacity: p,
        transform: `translateY(${interpolate(p, [0, 1], [40, 0])}px)`,
      }}
    >
      <div style={{ fontFamily: enFont, fontWeight: 800, fontSize: 80, color: colors.gold }}>{en}</div>
      <div style={{ fontFamily: zhFont, fontWeight: 700, fontSize: 48, color: colors.white, marginTop: 6 }}>{zh}</div>
    </div>
  );
};

/** 意思解說：vibe + check 拆解 */
export const MeaningScene: React.FC = () => {
  const frame = useCurrentFrame();
  const word = useSpringIn(5, 10);
  const saying = frame >= WORD_CUE.from && frame < WORD_CUE.from + WORD_CUE.dur;
  const result = useSpringIn(MEANING_CUE.from + 70, 12);
  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 40%, ${colors.navy} 0%, ${colors.navyDeep} 75%)` }}>
      <ShowBadge />
      <div style={{ position: "absolute", left: 110, top: 140 }}>
        <SceneTitle zh="這是什麼意思？" en="Meaning" dark />
      </div>
      <div style={{ position: "absolute", right: 120, top: 290, textAlign: "right", opacity: word }}>
        <div
          style={{
            fontFamily: enFont,
            fontWeight: 800,
            fontSize: 130,
            color: colors.white,
            transform: `scale(${saying ? 1.06 : 1})`,
            transformOrigin: "right center",
          }}
        >
          🔊 vibe check
        </div>
        <div style={{ fontFamily: enFont, fontWeight: 600, fontSize: 44, color: colors.teal }}>/vaɪb tʃɛk/ (n.)</div>
      </div>
      <div style={{ position: "absolute", top: 530, left: 0, right: 0, display: "flex", justifyContent: "center", alignItems: "center", gap: 40 }}>
        <Part en="vibe" zh="感覺、氛圍" delay={MEANING_CUE.from} />
        <div style={{ fontFamily: enFont, fontWeight: 800, fontSize: 90, color: colors.white, opacity: useSpringIn(MEANING_CUE.from + 15) }}>+</div>
        <Part en="check" zh="檢查、確認" delay={MEANING_CUE.from + 25} />
      </div>
      <div
        style={{
          position: "absolute",
          top: 790,
          left: 0,
          right: 0,
          textAlign: "center",
          fontFamily: zhFont,
          fontWeight: 900,
          fontSize: 62,
          color: colors.navyDeep,
          opacity: result,
          transform: `scale(${interpolate(result, [0, 1], [0.8, 1])})`,
        }}
      >
        <span style={{ background: colors.gold, padding: "12px 40px", borderRadius: 20 }}>
          ＝ 確認大家現在的心情／現場的氣氛
        </span>
      </div>
      <Line cue={WORD_CUE} subtitle={false} />
      <Line cue={MEANING_CUE} />
    </AbsoluteFill>
  );
};
