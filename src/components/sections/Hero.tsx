import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useEffect, useCallback } from "react";
import { RevealText } from "@/components/primitives/RevealText";

/**
 * Hero section — video-first entrance pattern.
 *
 * Behavior:
 * - Text is invisible on load (opacity:0, visibility:hidden, no transition).
 * - On first video loop completion OR first user scroll → text reveals
 *   with 300ms opacity ease-in, followed by RevealText staggered animation.
 * - Once visible, state persists in sessionStorage across refreshes.
 * - Scroll-linked parallax (y/opacity fade) resumes normally after reveal.
 */

const SESSION_KEY = "qt-hero-text-visible";

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const scrollOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  // ── Session-backed visibility ──
  const [textRevealed, setTextRevealed] = useState(() =>
    sessionStorage.getItem(SESSION_KEY) === "true",
  );

  const [videoReady, setVideoReady] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const hasLooped = useRef(false);

  // Persist + lock permanently visible
  const reveal = useCallback(() => {
    if (textRevealed) return; // already visible — no-op (permanent lock)
    hasLooped.current = true;
    setTextRevealed(true);
    sessionStorage.setItem(SESSION_KEY, "true");
  }, [textRevealed]);

  // Defer video load so it never blocks LCP
  useEffect(() => {
    const timer = setTimeout(() => setVideoReady(true), 120);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (videoReady && videoRef.current) {
      videoRef.current.load();
    }
  }, [videoReady]);

  // ── Video: detect first complete playback ──
  useEffect(() => {
    const video = videoRef.current;
    if (!video || textRevealed) return;

    let prevTime = 0;
    const onTimeUpdate = () => {
      if (textRevealed) return;
      const ct = video.currentTime;
      // A loop happens when currentTime jumps from near-duration back to 0
      if (prevTime > video.duration - 0.5 && ct < 0.5 && !hasLooped.current) {
        reveal();
      }
      prevTime = ct;
    };

    video.addEventListener("timeupdate", onTimeUpdate);
    return () => video.removeEventListener("timeupdate", onTimeUpdate);
  }, [textRevealed, videoReady, reveal]);

  // ── Scroll: if user scrolls before video finishes, reveal immediately ──
  useEffect(() => {
    if (textRevealed) return;
    const onScroll = () => reveal();
    window.addEventListener("scroll", onScroll, { once: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [textRevealed, reveal]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-[100svh] items-end overflow-hidden bg-[#1a1f4e] text-paper"
      aria-label="Queen's Tech Supplies - Printing, Branding, Design & Supply Solutions"
      style={{ containIntrinsicSize: "100svh 100vw", contentVisibility: "visible" }}
    >
      {/* Static CSS gradient — renders instantly, zero layout shift */}
      <div
        className="absolute inset-0 bg-gradient-to-br from-[#2E3192]/90 via-[#1a1f4e] to-[#0d0f2b]"
        aria-hidden="true"
        style={{ willChange: videoReady ? "opacity" : "auto" }}
      />

      {/* Radial glow accent */}
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(46,49,146,0.4),transparent_50%)]"
        aria-hidden="true"
      />

      {/* Deferred video — loads after LCP, never blocks critical path */}
      <div className="absolute inset-0" aria-hidden="true">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          width={1280}
          height={720}
          poster="/assets/site-images/watch-bg-slide-1.jpg"
          className="absolute inset-0 h-full w-full object-cover"
          aria-hidden="true"
          disablePictureInPicture
          disableRemotePlayback
        >
          {videoReady && (
            <>
              <source src="/hero-showcase.webm" type="video/webm" />
              <source src="/hero-showcase.mp4" type="video/mp4" />
            </>
          )}
        </video>

        {/* Gradient overlay — strongest bottom-left (behind text), transparent top-right */}
        <div
          className="hero-video-overlay absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, rgba(46,49,146,0.65) 0%, rgba(26,31,78,0.35) 40%, transparent 70%)",
          }}
        />
      </div>

      {/* ── Text block: hidden on load, revealed by video completion or scroll ── */}
      <div
        style={{
          opacity: textRevealed ? undefined : 0,
          visibility: textRevealed ? "visible" : "hidden",
          transition: textRevealed ? "opacity 0.3s ease-in" : "none",
        }}
        className="relative z-10 w-full max-w-3xl px-6 pb-8 md:px-10 md:pb-12"
      >
        {/* Scroll-linked parallax wrapper */}
        <motion.div style={{ y, opacity: scrollOpacity }}>
          <p className="text-eyebrow !text-white/60">Printing &bull; Branding &bull; Design &bull; Supply</p>
          <h1 className="mt-3 text-display text-[12vw] leading-[0.9] md:text-[8vw]">
            <RevealText as="span" stagger={0.08} delay={0.1} className="!whitespace-nowrap">
              Queen&rsquo;s Tech
            </RevealText>
            <br />
            <RevealText as="span" stagger={0.06} delay={0.25} className="italic opacity-80">
              Supplies Ltd
            </RevealText>
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={textRevealed ? { opacity: 1, y: 0 } : undefined}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="mt-4 max-w-md text-sm leading-relaxed text-white/60 md:text-base"
          >
            Quality printing, branding &amp; design solutions — 10+ years across Uganda and East Africa.
          </motion.p>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="absolute bottom-6 right-6 z-10 flex items-center gap-3 text-xs text-white/60 md:bottom-10 md:right-10"
      >
        <span className="h-px w-10 bg-white/40" />
        <span>Scroll</span>
      </motion.div>
    </section>
  );
}
