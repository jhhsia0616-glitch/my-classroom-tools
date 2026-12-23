import React from "react";
import { Html5Audio, interpolate, Sequence, staticFile } from "remotion";
import { Check, Fill, Hook, Multi, Outro, Overview, Q47, Q48, Q50 } from "./scenes";
import { SCENES, TOTAL_FRAMES } from "./timeline";
import { Captions } from "./vox";

const COMPONENTS = { hook: Hook, overview: Overview, fill: Fill, q47: Q47, q48: Q48, multi: Multi, q50: Q50, check: Check, outro: Outro };
const MUSIC = 0.09; // 背景音樂壓低，讓旁白清楚

export const MixedGuide: React.FC = () => (
  <>
    <Html5Audio
      src={staticFile("music/bgm.wav")}
      volume={(f) => interpolate(f, [0, 20, TOTAL_FRAMES - 60, TOTAL_FRAMES], [0, MUSIC, MUSIC, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
    />
    {SCENES.map((sc) => {
      const Scene = COMPONENTS[sc.id];
      return (
        <Sequence key={sc.id} from={sc.start} durationInFrames={sc.dur} name={sc.id}>
          <Scene sc={sc} />
          <Sequence from={sc.voFrom} layout="none">
            <Html5Audio src={staticFile(`voice/${sc.id}.wav`)} />
          </Sequence>
          <Captions caps={sc.caps} />
        </Sequence>
      );
    })}
  </>
);
