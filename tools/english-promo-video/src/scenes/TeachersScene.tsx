import { AbsoluteFill, Img, interpolate, staticFile } from "remotion";
import { colors, zhFont } from "../theme";
import { SceneTitle, useSpringIn } from "./common";

// 18 位老師的 AI 素描頭像（來自網站「師資陣容」頁）
const TEACHERS = Array.from({ length: 18 }, (_, i) =>
  staticFile(`assets/teachers/t${String(i + 1).padStart(2, "0")}.jpg`),
);

const Portrait: React.FC<{ src: string; index: number }> = ({ src, index }) => {
  // 由中間往兩側依序翻出
  const col = index % 9;
  const order = Math.abs(col - 4) + Math.floor(index / 9) * 2;
  const p = useSpringIn(20 + order * 6, 13);
  return (
    <div
      style={{
        width: 180,
        height: 216,
        borderRadius: 16,
        overflow: "hidden",
        boxShadow: "0 8px 24px rgba(31,58,104,0.25)",
        border: `4px solid ${colors.white}`,
        opacity: p,
        transform: `perspective(800px) rotateY(${interpolate(p, [0, 1], [90, 0])}deg)`,
      }}
    >
      <Img src={src} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    </div>
  );
};

/** 場景 3：師資陣容 — 18 張頭像翻牌 */
export const TeachersScene: React.FC = () => {
  const caption = useSpringIn(110);
  return (
    <AbsoluteFill style={{ backgroundColor: colors.light, alignItems: "center" }}>
      <div style={{ marginTop: 80 }}>
        <SceneTitle zh="師資陣容" en="Faculty Members" align="center" />
      </div>
      <div
        style={{
          marginTop: 50,
          display: "grid",
          gridTemplateColumns: "repeat(9, 180px)",
          gap: 18,
        }}
      >
        {TEACHERS.map((src, i) => (
          <Portrait key={i} src={src} index={i} />
        ))}
      </div>
      <div
        style={{
          marginTop: 44,
          fontFamily: zhFont,
          fontWeight: 700,
          fontSize: 46,
          color: colors.navy,
          opacity: caption,
        }}
      >
        專業、熱情，陪你把英文用出來
      </div>
    </AbsoluteFill>
  );
};
