import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Placeholder } from "@/components/primitives/Placeholder";
import { sampleImages } from "@/lib/sample-media";


const slides = [
  { k: 0, label: "Pull-up Banners" },
  { k: 1, label: "Custom Signage" },
  { k: 2, label: "Stickers & Labels" },
  { k: 3, label: "Event Displays" },
];

export function IndustriesStack() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % slides.length), 4000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative overflow-hidden bg-ink text-paper">
      <div className="grid grid-cols-1 md:grid-cols-2">
        <div className="relative aspect-square md:aspect-auto md:min-h-[80vh]">
          <AnimatePresence mode="popLayout">
            <motion.div
              key={i}
              initial={{ clipPath: "inset(100% 0 0 0)" }}
              animate={{ clipPath: "inset(0% 0 0 0)" }}
              exit={{ clipPath: "inset(0 0 100% 0)" }}
              transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
              className="absolute inset-0"
            >
              <Placeholder ratio="1/1" label={`INDUSTRY_${i + 1}_IMG`} src={sampleImages.industries[i % sampleImages.industries.length]} className="h-full !rounded-none" />
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="flex flex-col justify-between p-6 md:p-12">
          <div>
            <p className="text-eyebrow !text-white/60">Products</p>
            <h2 className="mt-4 text-display text-3xl md:text-5xl">Large format printing</h2>
          </div>
          <div className="mt-12">
            <ul className="space-y-3">
              {slides.map((s) => (
                <li key={s.k}>
                  <button
                    onClick={() => setI(s.k)}
                    className={`flex w-full items-baseline justify-between border-b border-white/10 py-4 text-left transition-colors ${
                      i === s.k ? "text-white" : "text-white/40 hover:text-white/70"
                    }`}
                  >
                    <span className="text-display text-2xl md:text-4xl">{s.label}</span>
                    <span className="text-xs">{String(s.k + 1).padStart(2, "0")}</span>
                  </button>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex items-center justify-between text-xs text-white/60">
              <span>
                {String(i + 1).padStart(2, "0")} ≥ {String(slides.length).padStart(2, "0")}
              </span>
              <span>Proper print. Proper impact.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
