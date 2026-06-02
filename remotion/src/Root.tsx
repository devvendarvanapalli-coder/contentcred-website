import { Composition } from "remotion";
import { ContentCredVideo } from "./ContentCredVideo";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="ContentCredVideo"
      component={ContentCredVideo}
      durationInFrames={150}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};
