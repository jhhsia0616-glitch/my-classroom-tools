import { Composition } from "remotion";
import { FPS, HEIGHT, WIDTH } from "./theme";
import { TOTAL_FRAMES } from "./timeline";
import { VibeCheck } from "./VibeCheck";

export const RemotionRoot: React.FC = () => (
  <Composition id="VibeCheck" component={VibeCheck} durationInFrames={TOTAL_FRAMES} fps={FPS} width={WIDTH} height={HEIGHT} />
);
