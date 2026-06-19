import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.4 });
  const [hover, setHover] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    // Don't show custom cursor on touch devices
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      if (!visible) setVisible(true);
    };
    const over = (e: MouseEvent) => {
      const t = e.target as HTMLElement | null;
      if (!t) return;
      setHover(!!t.closest("a,button,[data-cursor-hover],input,textarea,label"));
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    // Hide native cursor on html when custom cursor is active
    document.documentElement.classList.add("cursor-none-deep");
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
      document.documentElement.classList.remove("cursor-none-deep");
    };
  }, [x, y, visible]);

  return (
    <motion.div
      aria-hidden
      style={{ x: sx, y: sy, opacity: visible ? 1 : 0 }}
      className="pointer-events-none fixed left-0 top-0 z-[9999]"
    >
      {/* Outer ring */}
      <motion.div
        animate={{
          scale: hover ? 1.6 : 1,
          borderColor: hover ? "oklch(0.55 0.22 25 / 0.8)" : "oklch(0.55 0.22 25 / 0.35)",
        }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="-translate-x-1/2 -translate-y-1/2 size-8 rounded-full border"
        style={{ borderColor: "oklch(0.55 0.22 25 / 0.35)" }}
      />
      {/* Inner dot -- brand accent red */}
      <motion.div
        animate={{ scale: hover ? 2.8 : 1 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 size-1.5 rounded-full"
        style={{ background: "oklch(0.55 0.22 25)" }}
      />
    </motion.div>
  );
}
