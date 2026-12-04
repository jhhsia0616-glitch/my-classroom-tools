import { AbsoluteFill, interpolate, random, Sequence, useCurrentFrame } from "remotion";
import { colors, enFont, zhFont } from "../theme";
import { SKIT_CUES } from "../timeline";
import { useSpringIn } from "./common";
import { CharacterCard, ClassroomBg, Line, ShowBadge, speakingAt, talks } from "./ui";

const LAST = SKIT_CUES[SKIT_CUES.length - 1];

/** 「通過！」印章 + 彩紙 */
const Passed: React.FC = () => {
  const frame = useCurrentFrame();
  const p = useSpringIn(0, 8);
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {Array.from({ length: 60 }).map((_, i) => {
        const x = random(`x${i}`) * 1920;
        const speed = 6 + random(`s${i}`) * 10;
        const y = -40 + frame * speed - random(`d${i}`) * 300;
        const c = [colors.gold, colors.coral, colors.teal, colors.white][i % 4];
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x + Math.sin(frame / 8 + i) * 20,
              top: y,
              width: 16,
              height: 26,
              background: c,
              borderRadius: 4,
              transform: `rotate(${frame * 8 + i * 30}deg)`,
            }}
          />
        );
      })}
      <div
        style={{
          position: "absolute",
          left: 760,
          top: 120,
          padding: "16px 40px",
          border: `8px solid ${colors.teal}`,
          borderRadius: 20,
          color: colors.teal,
          background: "rgba(255,255,255,0.92)",
          fontFamily: enFont,
          fontWeight: 800,
          fontSize: 64,
          transform: `rotate(-8deg) scale(${interpolate(p, [0, 1], [2.2, 1])})`,
          opacity: p,
          boxShadow: "0 12px 30px rgba(0,0,0,0.35)",
        }}
      >
        PASSED ✓
      </div>
    </AbsoluteFill>
  );
};

/** 情境短劇：老師在小考前做 vibe check */
export const SkitScene: React.FC = () => {
  const frame = useCurrentFrame();
  const who = speakingAt(SKIT_CUES, frame);
  // 學生心情：s2 起緊張，最後一句變開心
  const mood = frame >= LAST.from ? "happy" : frame >= SKIT_CUES[1].from ? "nervous" : "neutral";
  const enter = useSpringIn(0, 14);
  const place = (delay: number) => ({
    opacity: enter,
    transform: `translateY(${interpolate(enter, [0, 1], [120 + delay, 0])}px)`,
  });

  return (
    <AbsoluteFill>
      <ClassroomBg />
      <ShowBadge />
      <div style={{ position: "absolute", left: 230, top: 150, ...place(0) }}>
        <CharacterCard who="teacher" talking={talks(who, "teacher")} width={380} height={440} />
      </div>
      <div style={{ position: "absolute", left: 1010, top: 190, ...place(40) }}>
        <CharacterCard who="a" talking={talks(who, "a")} mood={mood} />
      </div>
      <div style={{ position: "absolute", left: 1420, top: 190, ...place(80) }}>
        <CharacterCard who="b" talking={talks(who, "b")} mood={mood} />
      </div>
      {/* 情境說明 */}
      <div
        style={{
          position: "absolute",
          right: 50,
          top: 48,
          padding: "8px 24px",
          borderRadius: 12,
          background: "rgba(18,35,63,0.8)",
          color: colors.white,
          fontFamily: zhFont,
          fontWeight: 700,
          fontSize: 30,
          opacity: enter,
        }}
      >
        📍 情境：小考前的教室
      </div>
      <Sequence from={LAST.from + 10} layout="none">
        <Passed />
      </Sequence>
      {SKIT_CUES.map((c) => (
        <Line key={c.id} cue={c} hold={14} />
      ))}
    </AbsoluteFill>
  );
};
