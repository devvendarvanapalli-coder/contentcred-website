import { Composition } from "remotion";
import { Sequencer } from "./Sequencer";
import { CLIPS, FPS, WIDTH, HEIGHT } from "./clips";

/** Total reel duration = sum of all trimmed clip lengths */
function totalDuration(): number {
  return CLIPS.reduce((acc, c) => acc + (c.endAt - c.startFrom), 0);
}

export const RemotionRoot: React.FC = () => (
  <Composition
    id="MukttthaReel"
    component={Sequencer}
    durationInFrames={totalDuration()}
    fps={FPS}
    width={WIDTH}
    height={HEIGHT}
  />
);
