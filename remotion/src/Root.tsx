import { Composition } from "remotion";
import { HeroShowcase } from "./compositions/HeroShowcase";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="HeroShowcase"
        component={HeroShowcase}
        durationInFrames={360}
        fps={24}
        width={1280}
        height={720}
      />
    </>
  );
};
