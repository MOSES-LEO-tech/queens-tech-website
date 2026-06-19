import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

// Product images with labels
const PRODUCTS = [
  {
    src: staticFile("/assets/site-images/printer-1.png"),
    label: "Printing Solutions",
    accent: "#2E3192",
  },
  {
    src: staticFile("/assets/site-images/Digital and offset.jpg"),
    label: "Digital & Offset",
    accent: "#CC2936",
  },
  {
    src: staticFile("/assets/site-images/branding.png"),
    label: "Branding",
    accent: "#2E3192",
  },
  {
    src: staticFile("/assets/site-images/pull-up banner.png"),
    label: "Pull-Up Banners",
    accent: "#CC2936",
  },
  {
    src: staticFile("/assets/site-images/custom signage.jpg"),
    label: "Custom Signage",
    accent: "#2E3192",
  },
  {
    src: staticFile("/assets/site-images/event display.jpg"),
    label: "Event Displays",
    accent: "#CC2936",
  },
];

const ITEM_DURATION = 36; // frames per product (1.5s @ 24fps)

function ProductItem({
  src,
  label,
  accent,
  index,
}: {
  src: string;
  label: string;
  accent: string;
  index: number;
}) {
  const frame = useCurrentFrame();
  const localFrame = frame - index * ITEM_DURATION;

  // Entrance animation
  const enterProgress = spring({
    frame: localFrame,
    fps: 24,
    config: { damping: 14, stiffness: 60 },
    durationInFrames: ITEM_DURATION,
  });

  // Ken Burns: subtle zoom + slight pan
  const scale = interpolate(enterProgress, [0, 1], [1.0, 1.06]);
  const xShift = interpolate(localFrame, [0, ITEM_DURATION], [-8, 8], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Image opacity fades in
  const imageOpacity = interpolate(localFrame, [0, 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Label animates in from below
  const labelY = interpolate(localFrame, [4, 16], [20, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const labelOpacity = interpolate(localFrame, [4, 16], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Exit: fade out in last 8 frames
  const exitOpacity = localFrame > ITEM_DURATION - 8
    ? interpolate(localFrame, [ITEM_DURATION - 8, ITEM_DURATION], [1, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 1;

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        opacity: exitOpacity,
      }}
    >
      {/* Product image with Ken Burns */}
      <div
        style={{
          width: "65%",
          maxWidth: 700,
          aspectRatio: "16/10",
          borderRadius: 12,
          overflow: "hidden",
          transform: `scale(${scale}) translateX(${xShift}%)`,
          opacity: imageOpacity,
          boxShadow: "0 20px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.08)",
        }}
      >
        <Img
          src={src}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </div>

      {/* Label */}
      <div
        style={{
          marginTop: 28,
          opacity: labelOpacity,
          transform: `translateY(${labelY}px)`,
          display: "flex",
          alignItems: "center",
          gap: 12,
        }}
      >
        <div
          style={{
            width: 24,
            height: 3,
            backgroundColor: accent,
            borderRadius: 2,
          }}
        />
        <span
          style={{
            fontSize: 26,
            fontWeight: 600,
            color: "#ffffff",
            fontFamily: "'Inter', sans-serif",
            letterSpacing: "-0.01em",
          }}
        >
          {label}
        </span>
      </div>
    </AbsoluteFill>
  );
}

export const ProductSlideshow: React.FC = () => {
  return (
    <AbsoluteFill>
      {PRODUCTS.map((product, i) => (
        <ProductItem
          key={i}
          src={product.src}
          label={product.label}
          accent={product.accent}
          index={i}
        />
      ))}
    </AbsoluteFill>
  );
};
