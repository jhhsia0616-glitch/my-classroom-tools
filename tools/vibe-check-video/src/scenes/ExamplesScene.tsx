import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { colors, enFont, zhFont } from "../theme";
import { EXAMPLE_CUES, type Cue } from "../timeline";
import { SceneTitle, useSpringIn } from "./common";
import { CharacterCard, Highlight, Line, ShowBadge } from "./ui";

const Row: React.FC<{ cue: Cue; index: number }> = ({ cue, index }) => {
  const frame = useCurrentFrame();
  const p = useSpringIn(cue.from - 12, 13);
  const talking = frame >= cue.from && frame < cue.from + cue.dur;
  const done = frame >= cue.from + cue.dur + 20;
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 36,
        padding: "16px 40px 16px 20px",
        borderRadius: 28,
        background: done ? "rgba(255,255,255,0.12)" : colors.white,
        opacity: p * (done ? 0.75 : 1),
        transform: `translateX(${interpolate(p, [0, 1], [200, 0])}px)`,
      }}
    >
      <div style={{ marginTop: -44 }}>
        <CharacterCard who={cue.who as "teacher" | "a" | "b"} talking={talking} width={140} height={150} showLabel={false} dimWhenIdle={false} />
      </div>
      <div>
        <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
          <span style={{ fontFamily: enFont, fontWeight: 800, fontSize: 30, color: colors.coral }}>{`0${index + 1}`}</span>
          <span
            style={{
              padding: "4px 18px",
              borderRadius: 999,
              background: colors.teal,
              color: colors.white,
              fontFamily: zhFont,
              fontWeight: 700,
              fontSize: 26,
            }}
          >
            {cue.tag}
          </span>
        </div>
        <div style={{ fontFamily: enFont, fontWeight: 800, fontSize: 54, color: done ? colors.white : colors.navyDeep, marginTop: 6 }}>
          <Highlight text={cue.en ?? ""} color={done ? colors.gold : colors.coral} />
        </div>
        <div style={{ fontFamily: zhFont, fontWeight: 700, fontSize: 38, color: done ? "#D7DEEA" : "#4A5874" }}>{cue.zh}</div>
      </div>
    </div>
  );
};

/** 實用例句：三種常見用法 */
export const ExamplesScene: React.FC = () => (
  <AbsoluteFill style={{ background: `linear-gradient(135deg, ${colors.navy} 0%, ${colors.navyDeep} 100%)` }}>
    <ShowBadge />
    <div style={{ position: "absolute", left: 110, top: 140 }}>
      <SceneTitle zh="實用例句" en="Examples" dark />
    </div>
    <div style={{ position: "absolute", left: 640, right: 90, top: 140, display: "flex", flexDirection: "column", gap: 34 }}>
      {EXAMPLE_CUES.map((c, i) => (
        <Row key={c.id} cue={c} index={i} />
      ))}
    </div>
    {EXAMPLE_CUES.map((c) => (
      <Line key={c.id} cue={c} subtitle={false} />
    ))}
  </AbsoluteFill>
);
