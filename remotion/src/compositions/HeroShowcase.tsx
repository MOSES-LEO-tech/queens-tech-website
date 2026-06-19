import { AbsoluteFill, Sequence, useVideoConfig } from "remotion";
import { LogoIntro } from "../scenes/LogoIntro";
import { ProductSlideshow } from "../scenes/ProductSlideshow";
import { LoopOutro } from "../scenes/LoopOutro";

export const HeroShowcase: React.FC = () => {
  const { fps } = useVideoConfig();

  // 15 seconds @ 24fps = 360 frames
  // Scene 1: Logo intro      0-72fr   (3s)
  // Scene 2: Product showcase 72-288fr (9s) -- 6 products × 36fr each
  // Scene 3: Loop outro      288-360fr (3s)

  return (
    <AbsoluteFill style={{ backgroundColor: "#0d0f2b" }}>
      {/* Deep blue base background */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 30%, rgba(46,49,146,0.5) 0%, rgba(13,15,43,1) 70%)",
        }}
      />

      <Sequence from={0} durationInFrames={72}>
        <LogoIntro />
      </Sequence>

      <Sequence from={72} durationInFrames={216}>
        <ProductSlideshow />
      </Sequence>

      <Sequence from={288} durationInFrames={72}>
        <LoopOutro />
      </Sequence>

      {/* Subtle red accent line at bottom */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 3,
          background:
            "linear-gradient(90deg, transparent 0%, rgba(204,41,54,0.6) 50%, transparent 100%)",
        }}
      />
    </AbsoluteFill>
  );
};
