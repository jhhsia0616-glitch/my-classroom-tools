import {
  AbsoluteFill,
  Html5Audio,
  Img,
  interpolate,
  Sequence,

  staticFile,
  useCurrentFrame,

} from "remotion";
import { colors, enFont, zhFont } from "../theme";
import type { Cue } from "../timeline";

// ───────── 角色設定 ─────────
// 老師：網站上的老師素描肖像。學生：依校規去識別化，用插畫人物 + 座號。
// 若取得學生（與家長）同意，可把 photo 改成照片檔名，例如 "assets/student-a.jpg"。
export const CHARACTERS = {
  teacher: { label: "老師", photo: "assets/teacher.jpg" as string | null },
  a: { label: "12 號同學", photo: null as string | null },
  b: { label: "25 號同學", photo: null as string | null },
};

const OUTLINE =
  "0 0 8px rgba(0,0,0,0.9), 3px 3px 0 #000, -3px -3px 0 #000, 3px -3px 0 #000, -3px 3px 0 #000, 0 3px 0 #000, 0 -3px 0 #000, 3px 0 0 #000, -3px 0 0 #000";

/** 左上角節目標籤（仿小劇場）：vibe check + English TSSH */
export const ShowBadge: React.FC = () => (
  <div style={{ position: "absolute", left: 50, top: 40, display: "flex", alignItems: "center", gap: 18 }}>
    <div
      style={{
        padding: "10px 30px",
        borderRadius: 999,
        background: colors.gold,
        color: colors.navyDeep,
        fontFamily: enFont,
        fontWeight: 800,
        fontSize: 42,
        boxShadow: "0 6px 20px rgba(0,0,0,0.35)",
      }}
    >
      vibe check
    </div>
    <div style={{ color: colors.white, textShadow: OUTLINE }}>
      <div style={{ fontFamily: enFont, fontWeight: 800, fontSize: 30, letterSpacing: 2 }}>English TSSH</div>
      <div style={{ fontFamily: zhFont, fontWeight: 700, fontSize: 24 }}>AI 語言小劇場</div>
    </div>
  </div>
);

/** 底部雙語字幕：黃色英文、白色中文（仿小劇場） */
export const Subtitle: React.FC<{ en?: string; zh?: string }> = ({ en, zh }) => (
  <div style={{ position: "absolute", left: 80, right: 80, bottom: 54, textAlign: "center" }}>
    {en && (
      <div style={{ fontFamily: enFont, fontWeight: 800, fontSize: 60, color: "#FFD84D", textShadow: OUTLINE }}>
        {en}
      </div>
    )}
    {zh && (
      <div
        style={{
          fontFamily: zhFont,
          fontWeight: 700,
          fontSize: 50,
          color: colors.white,
          textShadow: OUTLINE,
          marginTop: 8,
        }}
      >
        {zh}
      </div>
    )}
  </div>
);

/** 播放一句配音（可選擇同時顯示字幕） */
export const Line: React.FC<{ cue: Cue; subtitle?: boolean; hold?: number }> = ({ cue, subtitle = true, hold = 12 }) => (
  <Sequence from={cue.from} durationInFrames={cue.dur + hold} layout="none">
    <Html5Audio src={staticFile(`voice/${cue.id}.wav`)} />
    {subtitle && <Subtitle en={cue.en} zh={cue.zh} />}
  </Sequence>
);

/** 把句子中的 vibe check 標成金色 */
export const Highlight: React.FC<{ text: string; color?: string }> = ({ text, color = colors.gold }) => {
  const parts = text.split(/(vibe check)/i);
  return (
    <>
      {parts.map((p, i) =>
        /vibe check/i.test(p) ? (
          <span key={i} style={{ color }}>
            {p}
          </span>
        ) : (
          <span key={i}>{p}</span>
        ),
      )}
    </>
  );
};

/** 教室背景（網站上的教室照片，模糊處理避免搶戲） */
export const ClassroomBg: React.FC<{ dim?: number }> = ({ dim = 0.35 }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: colors.navyDeep }}>
      <Img
        src={staticFile("assets/hero.png")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          filter: "blur(7px) saturate(1.1)",
          transform: `scale(${1.08 + frame * 0.0004})`,
        }}
      />
      <AbsoluteFill style={{ background: `rgba(18,35,63,${dim})` }} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0) 60%, rgba(0,0,0,0.55) 100%)" }} />
    </AbsoluteFill>
  );
};

// ───────── 學生插畫人物 ─────────
type Mood = "neutral" | "nervous" | "happy";

const STUDENT_LOOK = {
  a: { bg: "#BFE6E2", hair: "#2B1D16", long: true, glasses: false, jacket: colors.white },
  b: { bg: "#FFD9C9", hair: "#1C1C24", long: false, glasses: true, jacket: colors.navy },
};

export const StudentAvatar: React.FC<{ variant: "a" | "b"; talking: boolean; mood: Mood }> = ({
  variant,
  talking,
  mood,
}) => {
  const frame = useCurrentFrame();
  const look = STUDENT_LOOK[variant];
  const blink = (frame + (variant === "a" ? 0 : 37)) % 95 < 4;
  const open = talking ? 0.25 + 0.75 * Math.abs(Math.sin(frame * 0.55) * Math.cos(frame * 0.23)) : 0;
  const skin = "#F7D7BE";
  const browTilt = mood === "nervous" ? 8 : mood === "happy" ? -4 : 0;
  return (
    <svg viewBox="0 0 340 400" width="100%" height="100%" style={{ display: "block" }}>
      <rect width="340" height="400" fill={look.bg} />
      {look.long && <path d="M68 190 Q60 80 170 70 Q280 80 272 190 L285 360 L55 360 Z" fill={look.hair} />}
      {/* 制服 */}
      <path d="M40 400 Q50 300 170 288 Q290 300 300 400 Z" fill={look.jacket} />
      <path d="M128 294 L170 345 L212 294" fill="none" stroke={variant === "a" ? colors.navy : colors.white} strokeWidth="12" />
      {variant === "a" && <path d="M150 320 L170 335 L190 320 L190 350 L170 338 L150 350 Z" fill={colors.coral} />}
      <rect x="148" y="235" width="44" height="62" rx="16" fill={skin} />
      {/* 臉 */}
      <ellipse cx="170" cy="182" rx="82" ry="94" fill={skin} />
      <circle cx="122" cy="212" r="14" fill="#F59C9C" opacity="0.35" />
      <circle cx="218" cy="212" r="14" fill="#F59C9C" opacity="0.35" />
      {/* 頭髮（前） */}
      {look.long ? (
        <path d="M86 175 Q88 82 170 80 Q252 82 254 175 Q236 118 170 116 Q112 120 86 175 Z" fill={look.hair} />
      ) : (
        <path d="M86 178 Q78 78 170 74 Q262 78 254 178 Q242 124 205 116 Q165 138 125 116 Q96 128 86 178 Z" fill={look.hair} />
      )}
      {/* 眉毛 */}
      <line x1="122" y1={156 + browTilt} x2="154" y2={156 - browTilt / 2} stroke={look.hair} strokeWidth="7" strokeLinecap="round" />
      <line x1="186" y1={156 - browTilt / 2} x2="218" y2={156 + browTilt} stroke={look.hair} strokeWidth="7" strokeLinecap="round" />
      {/* 眼睛 */}
      {mood === "happy" && !talking ? (
        <>
          <path d="M126 188 Q140 174 154 188" fill="none" stroke="#222" strokeWidth="6" strokeLinecap="round" />
          <path d="M186 188 Q200 174 214 188" fill="none" stroke="#222" strokeWidth="6" strokeLinecap="round" />
        </>
      ) : (
        <>
          <ellipse cx="140" cy="185" rx="9" ry={blink ? 1.5 : 11} fill="#222" />
          <ellipse cx="200" cy="185" rx="9" ry={blink ? 1.5 : 11} fill="#222" />
        </>
      )}
      {look.glasses && (
        <g fill="none" stroke="#333" strokeWidth="5">
          <circle cx="140" cy="185" r="25" />
          <circle cx="200" cy="185" r="25" />
          <line x1="165" y1="185" x2="175" y2="185" />
        </g>
      )}
      {/* 嘴巴 */}
      {talking ? (
        <ellipse cx="170" cy="236" rx={14 + open * 4} ry={4 + open * 13} fill="#8A2B2B" />
      ) : mood === "happy" ? (
        <path d="M142 226 Q170 258 198 226 Z" fill="#8A2B2B" />
      ) : mood === "nervous" ? (
        <path d="M148 238 Q156 230 164 238 Q172 246 180 238 Q188 230 194 238" fill="none" stroke="#8A2B2B" strokeWidth="5" strokeLinecap="round" />
      ) : (
        <path d="M152 232 Q170 244 188 232" fill="none" stroke="#8A2B2B" strokeWidth="5" strokeLinecap="round" />
      )}
      {/* 緊張的汗滴 */}
      {mood === "nervous" && (
        <path
          d={`M262 ${120 + (frame % 40) * 0.6} q-12 20 0 28 q12 -8 0 -28 Z`}
          fill="#7CC7F2"
          stroke="#3A8BC2"
          strokeWidth="2"
        />
      )}
    </svg>
  );
};

// ───────── 角色卡（照片或插畫 + 名牌 + 說話動畫） ─────────
const SoundWave: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <div style={{ display: "flex", gap: 8, alignItems: "flex-end", height: 44 }}>
      {[0, 1, 2, 3, 4].map((i) => (
        <div
          key={i}
          style={{
            width: 12,
            borderRadius: 6,
            background: colors.gold,
            height: 12 + Math.abs(Math.sin(frame * 0.35 + i * 1.3)) * 32,
          }}
        />
      ))}
    </div>
  );
};

export const CharacterCard: React.FC<{
  who: "teacher" | "a" | "b";
  talking: boolean;
  mood?: Mood;
  width?: number;
  height?: number;
  showLabel?: boolean;
  dimWhenIdle?: boolean;
}> = ({ who, talking, mood = "neutral", width = 340, height = 400, showLabel = true, dimWhenIdle = true }) => {
  const frame = useCurrentFrame();
  const ch = CHARACTERS[who];
  // 說話時放大、亮起
  const s = talking ? 1.05 : 1;
  const bob = talking ? Math.sin(frame * 0.3) * 4 : 0;
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
      <div style={{ height: 44, opacity: talking ? 1 : 0 }}>
        <SoundWave />
      </div>
      <div
        style={{
          width,
          height,
          borderRadius: 26,
          overflow: "hidden",
          border: `${talking ? 8 : 5}px solid ${talking ? colors.gold : colors.white}`,
          boxShadow: talking ? `0 0 40px ${colors.gold}AA, 0 16px 40px rgba(0,0,0,0.5)` : "0 14px 34px rgba(0,0,0,0.45)",
          transform: `translateY(${bob}px) scale(${s})`,
          filter: !talking && dimWhenIdle ? "brightness(0.82)" : "none",
          background: colors.white,
        }}
      >
        {ch.photo ? (
          <Img src={staticFile(ch.photo)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 25%" }} />
        ) : (
          <StudentAvatar variant={who as "a" | "b"} talking={talking} mood={mood} />
        )}
      </div>
      {showLabel && (
        <div
          style={{
            marginTop: 6,
            padding: "6px 26px",
            borderRadius: 999,
            background: talking ? colors.gold : colors.navyDeep,
            color: talking ? colors.navyDeep : colors.white,
            fontFamily: zhFont,
            fontWeight: 800,
            fontSize: 32,
          }}
        >
          {ch.label}
        </div>
      )}
    </div>
  );
};

/** 目前正在說話的角色 */
export const speakingAt = (cues: Cue[], frame: number) => {
  const c = cues.find((q) => frame >= q.from && frame < q.from + q.dur);
  return c?.who;
};

export const talks = (who: string | undefined, me: "teacher" | "a" | "b") => who === me || (who === "ab" && me !== "teacher");

export { interpolate };
