import { Html5Audio, interpolate, staticFile } from "remotion";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { IntroScene } from "./scenes/IntroScene";
import { TheaterScene } from "./scenes/TheaterScene";
import { TeachersScene } from "./scenes/TeachersScene";
import { AwardsScene } from "./scenes/AwardsScene";
import { OutroScene } from "./scenes/OutroScene";

// 各場景長度（30 fps：30 格 = 1 秒）
const SCENES = {
  intro: 150,
  theater: 225,
  teachers: 180,
  awards: 180,
  outro: 225,
};
const TRANSITION = 15; // 轉場 0.5 秒，會和前後場景重疊

export const TOTAL_FRAMES =
  Object.values(SCENES).reduce((a, b) => a + b, 0) - TRANSITION * 4; // = 900（30 秒）

const timing = linearTiming({ durationInFrames: TRANSITION });

// 背景音樂：由 scripts/make-music.mjs 合成；想換成別首，把檔案放到 public/music/ 並改這裡的檔名
const MUSIC = "music/bgm.wav";
const MUSIC_VOLUME = 0.7;

export const PromoVideo: React.FC = () => {
  return (
    <>
    <Html5Audio
      src={staticFile(MUSIC)}
      volume={(f) =>
        interpolate(
          f,
          [0, 15, TOTAL_FRAMES - 45, TOTAL_FRAMES],
          [0, MUSIC_VOLUME, MUSIC_VOLUME, 0],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
        )
      }
    />
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={SCENES.intro}>
        <IntroScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={timing} />

      <TransitionSeries.Sequence durationInFrames={SCENES.theater}>
        <TheaterScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-right" })}
        timing={timing}
      />

      <TransitionSeries.Sequence durationInFrames={SCENES.teachers}>
        <TeachersScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-bottom" })}
        timing={timing}
      />

      <TransitionSeries.Sequence durationInFrames={SCENES.awards}>
        <AwardsScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={timing} />

      <TransitionSeries.Sequence durationInFrames={SCENES.outro}>
        <OutroScene />
      </TransitionSeries.Sequence>
    </TransitionSeries>
    </>
  );
};
