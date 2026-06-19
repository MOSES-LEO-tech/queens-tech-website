import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Placeholder } from "@/components/primitives/Placeholder";
import { sampleImages } from "@/lib/sample-media";


const steps = [
  { k: "O1", label: "Consultation — We discuss your needs, brand goals, and project scope." },
  { k: "O2", label: "Design — Our creative team crafts concepts that align with your vision." },
  { k: "O3", label: "Proofing — You review and approve designs before production begins." },
  { k: "O4", label: "Pre-press — Files are optimized for the highest print quality." },
  { k: "O5", label: "Production — State-of-the-art machinery prints at 15,000 copies/hour." },
  { k: "O6", label: "Finishing — Cutting, binding, laminating, and quality inspection." },
  { k: "O7", label: "Delivery — Completed materials arrive on time, guaranteed." },
];

export function HorizontalTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-78%"]);

  return (
    <section ref={ref} className="relative h-[400vh] bg-ink text-paper">
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <div className="px-6 pb-12 md:px-10">
          <p className="text-eyebrow !text-white/60">Our Process</p>
          <h2 className="mt-4 text-display text-3xl md:text-5xl">From concept to completion</h2>
        </div>
        <motion.div style={{ x }} className="flex gap-6 px-6 md:gap-10 md:px-10">
          {steps.map((s, i) => (
            <div key={s.k} className="w-[80vw] shrink-0 md:w-[42vw]">
              <div className="flex items-baseline justify-between text-xs text-white/60">
                <span>{s.k}</span>
                <span>
                  {String(i + 1).padStart(2, "0")} / {String(steps.length).padStart(2, "0")}
                </span>
              </div>
              <div className="mt-4">
                <Placeholder ratio="4/3" label={`STEP_${i + 1}_IMG`} src={sampleImages.steps[i % sampleImages.steps.length]} />
              </div>
              <h3 className="mt-6 text-display text-2xl md:text-3xl">{s.label}</h3>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
