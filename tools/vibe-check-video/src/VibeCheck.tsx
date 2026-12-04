import { Html5Audio, interpolate, staticFile } from "remotion";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { ExamplesScene } from "./scenes/ExamplesScene";
import { IntroScene } from "./scenes/IntroScene";
import { MeaningScene } from "./scenes/MeaningScene";
import { OutroScene } from "./scenes/OutroScene";
import { QuizScene } from "./scenes/QuizScene";
import { SkitScene } from "./scenes/SkitScene";
import { TipScene } from "./scenes/TipScene";
import { EXAMPLES, INTRO, MEANING, OUTRO, QUIZ, SKIT, TIP, TOTAL_FRAMES, TRANSITION } from "./timeline";

const timing = linearTiming({ durationInFrames: TRANSITION });
const MUSIC_VOLUME = 0.13; // 背景音樂壓低，讓配音清楚

export const VibeCheck: React.FC = () => (
  <>
    <Html5Audio
      src={staticFile("music/bgm.wav")}
      volume={(f) =>
        interpolate(f, [0, 20, TOTAL_FRAMES - 45, TOTAL_FRAMES], [0, MUSIC_VOLUME, MUSIC_VOLUME, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      }
    />
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={INTRO}>
        <IntroScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={timing} />
      <TransitionSeries.Sequence durationInFrames={SKIT}>
        <SkitScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={timing} />
      <TransitionSeries.Sequence durationInFrames={MEANING}>
        <MeaningScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={timing} />
      <TransitionSeries.Sequence durationInFrames={EXAMPLES}>
        <ExamplesScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({ direction: "from-bottom" })} timing={timing} />
      <TransitionSeries.Sequence durationInFrames={TIP}>
        <TipScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={timing} />
      <TransitionSeries.Sequence durationInFrames={QUIZ}>
        <QuizScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={timing} />
      <TransitionSeries.Sequence durationInFrames={OUTRO}>
        <OutroScene />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  </>
);
