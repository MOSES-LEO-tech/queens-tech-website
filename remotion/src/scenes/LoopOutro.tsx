import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export const LoopOutro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  // 72 frames = 3 seconds

  // Fade the whole scene to the dark blue base color for seamless loop
  // Frame 0-36: hold visible content briefly
  // Frame 36-72: fade to base background (dark blue) to match frame 0 of composition

  // Background gradient intensity transitions back to start
  const bgAlpha = interpolate(frame, [36, 72], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Content fades out
  const contentOpacity = interpolate(frame, [24, 60], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // CTA text appears before fade
  const ctaOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const ctaY = interpolate(frame, [0, 20], [20, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Accent line pulse
  const lineScale = interpolate(frame, [0, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Overlay that fades to base dark for loop transition */}
      <AbsoluteFill
        style={{
          backgroundColor: "#0d0f2b",
          opacity: bgAlpha,
        }}
      />

      {/* Content */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          opacity: contentOpacity,
          textAlign: "center",
        }}
      >
        {/* CTA */}
        <p
          style={{
            opacity: ctaOpacity,
            transform: `translateY(${ctaY}px)`,
            fontSize: 40,
            fontWeight: 700,
            color: "#ffffff",
            fontFamily: "'Space Grotesk', sans-serif",
            letterSpacing: "-0.02em",
            margin: 0,
          }}
        >
          Your Brand. Elevated.
        </p>

        <p
          style={{
            opacity: ctaOpacity,
            transform: `translateY(${ctaY}px)`,
            fontSize: 18,
            color: "rgba(255,255,255,0.5)",
            fontFamily: "'Inter', sans-serif",
            margin: "16px 0 0",
          }}
        >
          queentechsupplies.com
        </p>

        {/* Red accent line */}
        <div
          style={{
            margin: "24px auto 0",
            width: 80,
            height: 3,
            backgroundColor: "#CC2936",
            borderRadius: 2,
            transform: `scaleX(${lineScale})`,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
