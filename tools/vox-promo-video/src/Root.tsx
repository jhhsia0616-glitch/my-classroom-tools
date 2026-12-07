import { Composition } from "remotion";
import { FPS, HEIGHT, WIDTH } from "./theme";
import { TOTAL_FRAMES } from "./timeline";
import { VoxPromo } from "./VoxPromo";

export const RemotionRoot: React.FC = () => (
  <Composition id="VoxPromo" component={VoxPromo} durationInFrames={TOTAL_FRAMES} fps={FPS} width={WIDTH} height={HEIGHT} />
);
