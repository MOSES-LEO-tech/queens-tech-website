import {
  AbsoluteFill,
  Img,
  spring,
  useCurrentFrame,
  useVideoConfig,
  staticFile,
  interpolate,
} from "remotion";

export const LogoIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Logo scale: spring from 0 to 1, peaks at frame 30 then settles
  const logoScale = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 80, mass: 0.8 },
  });

  // Tagline fade in after logo starts appearing
  const taglineOpacity = interpolate(frame, [24, 48], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const taglineY = interpolate(frame, [24, 48], [30, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Subtle background pulse
  const pulseScale = interpolate(frame, [0, 36], [0.9, 1], {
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
        gap: 40,
      }}
    >
      {/* Subtle radial pulse behind logo */}
      <div
        style={{
          position: "absolute",
          width: 400,
          height: 400,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(46,49,146,0.3) 0%, transparent 70%)",
          transform: `scale(${pulseScale})`,
        }}
      />

      {/* Logo */}
      <div
        style={{
          transform: `scale(${logoScale})`,
        }}
      >
        <Img
          src={staticFile("/assets/logo.png")}
          style={{
            width: 180,
            height: "auto",
          }}
        />
      </div>

      {/* Tagline */}
      <div
        style={{
          opacity: taglineOpacity,
          transform: `translateY(${taglineY}px)`,
          textAlign: "center",
        }}
      >
        <p
          style={{
            fontSize: 42,
            fontWeight: 700,
            color: "#ffffff",
            fontFamily: "'Space Grotesk', sans-serif",
            letterSpacing: "-0.02em",
            margin: 0,
          }}
        >
          Queen&apos;s Tech Supplies
        </p>
        <p
          style={{
            fontSize: 20,
            color: "rgba(255,255,255,0.6)",
            fontFamily: "'Inter', sans-serif",
            margin: "8px 0 0",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
          }}
        >
          We Set To Satisfy
        </p>
      </div>
    </AbsoluteFill>
  );
};
