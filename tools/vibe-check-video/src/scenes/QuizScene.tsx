import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import lines from "../lines.json";
import { colors, enFont, zhFont } from "../theme";
import { COUNTDOWN_FROM, QUIZ_A, QUIZ_Q, REVEAL } from "../timeline";
import { SceneTitle, useSpringIn } from "./common";
import { CharacterCard, Line, ShowBadge } from "./ui";

const Option: React.FC<{ letter: string; text: string; index: number }> = ({ letter, text, index }) => {
  const frame = useCurrentFrame();
  const p = useSpringIn(QUIZ_Q.from + 20 + index * 10, 12);
  const revealed = frame >= REVEAL;
  const correct = index === lines.quiz.answerIndex;
  const bg = !revealed ? colors.white : correct ? colors.teal : "#C9D0DC";
  const fg = !revealed ? colors.navyDeep : correct ? colors.white : "#6B778C";
  const pop = revealed && correct ? 1 + 0.05 * Math.max(0, 1 - (frame - REVEAL) / 10) : 1;
  return (
    <div
      style={{
        width: 1100,
        display: "flex",
        alignItems: "center",
        gap: 30,
        padding: "26px 40px",
        borderRadius: 26,
        background: bg,
        color: fg,
        boxShadow: "0 12px 30px rgba(0,0,0,0.3)",
        opacity: p,
        transform: `translateX(${interpolate(p, [0, 1], [-200, 0])}px) scale(${pop})`,
      }}
    >
      <div
        style={{
          width: 80,
          height: 80,
          borderRadius: "50%",
          background: !revealed ? colors.navy : correct ? colors.white : "#9AA5B8",
          color: !revealed ? colors.white : correct ? colors.teal : colors.white,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          fontFamily: enFont,
          fontWeight: 800,
          fontSize: 44,
        }}
      >
        {revealed ? (correct ? "✓" : "✗") : letter}
      </div>
      <div
        style={{
          fontFamily: enFont,
          fontWeight: 800,
          fontSize: 60,
          textDecoration: revealed && !correct ? "line-through" : "none",
        }}
      >
        {text}
      </div>
    </div>
  );
};

const Countdown: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame - COUNTDOWN_FROM;
  if (t < 0 || frame >= REVEAL) return null;
  const n = 3 - Math.floor(t / 30);
  const within = (t % 30) / 30;
  return (
    <div
      style={{
        position: "absolute",
        right: 200,
        top: 470,
        width: 220,
        height: 220,
        borderRadius: "50%",
        background: colors.coral,
        color: colors.white,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: enFont,
        fontWeight: 800,
        fontSize: 140,
        transform: `scale(${interpolate(within, [0, 0.25, 1], [1.4, 1, 0.95])})`,
        boxShadow: "0 16px 40px rgba(0,0,0,0.35)",
      }}
    >
      {n}
    </div>
  );
};

/** 小測驗：選出正確的說法 */
export const QuizScene: React.FC = () => {
  const frame = useCurrentFrame();
  const q = useSpringIn(QUIZ_Q.from, 12);
  const student = useSpringIn(QUIZ_A.from - 10, 12);
  const talking = frame >= QUIZ_A.from && frame < QUIZ_A.from + QUIZ_A.dur;
  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 30% 30%, ${colors.navy} 0%, ${colors.navyDeep} 80%)` }}>
      <ShowBadge />
      <div style={{ position: "absolute", left: 110, top: 140 }}>
        <SceneTitle zh="考考你" en="Quiz" dark />
      </div>
      <div
        style={{
          position: "absolute",
          left: 520,
          top: 170,
          fontFamily: zhFont,
          fontWeight: 900,
          fontSize: 64,
          color: colors.white,
          opacity: q,
        }}
      >
        😥 {lines.quiz.question}
      </div>
      <div style={{ position: "absolute", left: 110, top: 400, display: "flex", flexDirection: "column", gap: 40 }}>
        {lines.quiz.options.map((o, i) => (
          <Option key={o} letter={String.fromCharCode(65 + i)} text={o} index={i} />
        ))}
      </div>
      <Countdown />
      <div
        style={{
          position: "absolute",
          right: 150,
          top: 330,
          opacity: student,
          transform: `translateY(${interpolate(student, [0, 1], [80, 0])}px)`,
        }}
      >
        <CharacterCard who={QUIZ_A.who as "a"} talking={talking} mood="happy" width={300} height={350} />
      </div>
      <Line cue={QUIZ_Q} />
      <Line cue={QUIZ_A} />
    </AbsoluteFill>
  );
};
