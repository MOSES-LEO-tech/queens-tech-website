import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Placeholder } from "@/components/primitives/Placeholder";
import { RevealText } from "@/components/primitives/RevealText";
import { sampleImages } from "@/lib/sample-media";


export function BeforeAfterPinned() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const clipInset = useTransform(scrollYProgress, [0.1, 0.9], [100, 0]);
  const clipPath = useTransform(clipInset, (v) => `inset(0 ${v}% 0 0)`);
  const dividerLeft = useTransform(clipInset, (v) => `${100 - v}%`);
  const labelOpacity = useTransform(scrollYProgress, [0.4, 0.6], [0, 1]);

  return (
    <section ref={ref} className="relative h-[260vh] bg-paper">
      <div className="sticky top-0 flex h-screen flex-col justify-between overflow-hidden px-6 py-20 md:px-10">
        <div className="flex items-start justify-between gap-10">
          <div className="max-w-md">
            <p className="text-eyebrow">Quality Difference</p>
            <h2 className="mt-4 text-display text-3xl md:text-5xl">
              <RevealText as="span">See the Queens Tech difference</RevealText>
            </h2>
          </div>
          <p className="hidden max-w-sm text-sm text-ink-muted md:block">
            Professional printing transforms ordinary materials into powerful brand assets. Compare typical output with our premium results.
          </p>
        </div>

        <div className="relative mx-auto aspect-[16/10] w-full max-w-5xl">
          <Placeholder ratio="16/10" label="STATE_A_IMAGE" src={sampleImages.stateA} className="absolute inset-0" />
          <motion.div style={{ clipPath }} className="absolute inset-0">
            <Placeholder ratio="16/10" label="STATE_B_IMAGE" src={sampleImages.stateB} className="absolute inset-0" />
          </motion.div>
          <motion.div style={{ left: dividerLeft }} className="absolute top-0 h-full w-px bg-white/80" />

        </div>

        <div className="flex items-center justify-between text-xs">
          <span>Ordinary</span>
          <motion.span style={{ opacity: labelOpacity }} className="text-eyebrow">
            10x Better Quality
          </motion.span>
          <span>Premium</span>
        </div>
      </div>
    </section>
  );
}
