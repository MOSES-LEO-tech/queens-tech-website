import { motion, useMotionValue } from "framer-motion";
import { useRef, useState } from "react";
import { Placeholder } from "@/components/primitives/Placeholder";
import { sampleImages } from "@/lib/sample-media";

const testimonials = [
  {
    quote: "Queens Tech has been our trusted printing partner for years. Their quality is consistently exceptional and they always deliver on time — even on our tightest deadlines.",
    attribution: "Healthplus Pharma",
    logoIndex: 0,
  },
  {
    quote: "What sets Queens Tech apart is their attention to detail. Every project, from business cards to large event banners, exceeds expectations. Truly a reliable partner.",
    attribution: "Menzies Aviation",
    logoIndex: 1,
  },
  {
    quote: "Their graphic design team transformed our brand identity completely. The new logo, stationery, and signage have elevated how our customers perceive us.",
    attribution: "Nkumba University",
    logoIndex: 2,
  },
  {
    quote: "I've worked with printers across East Africa. Queens Tech combines the best quality with the most responsive service. They genuinely care about your project's success.",
    attribution: "Equity Group",
    logoIndex: 3,
  },
  {
    quote: "Professional, reliable, and creative. Queens Tech delivers printing solutions that meet the highest standards of journalism and publishing.",
    attribution: "The Observer",
    logoIndex: 4,
  },
  {
    quote: "From branded merchandise to large-scale printing, Queens Tech consistently exceeds our expectations. A true partner in our growth.",
    attribution: "BSL",
    logoIndex: 5,
  },
  {
    quote: "Queens Tech understands what businesses in East Africa need. Their service is responsive, quality-driven, and always on time.",
    attribution: "Jubilee Insurance",
    logoIndex: 6,
  },
];

export function TestimonialsCarousel() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const x = useMotionValue(0);

  return (
    <section className="bg-paper px-6 py-28 md:px-10 md:py-40">
      <div className="flex items-end justify-between">
        <div>
          <p className="text-eyebrow">Testimonials</p>
          <h2 className="mt-4 text-display text-3xl md:text-5xl">What our clients say</h2>
        </div>
        <div className="hidden items-center gap-3 md:flex">
          <button
            onClick={() => setIndex((i) => Math.max(0, i - 1))}
            className="size-12 rounded-full border border-line hover:bg-ink hover:text-paper"
            aria-label="Previous"
          >
            ←
          </button>
          <button
            onClick={() => setIndex((i) => Math.min(testimonials.length - 1, i + 1))}
            className="size-12 rounded-full border border-line hover:bg-ink hover:text-paper"
            aria-label="Next"
          >
            →
          </button>
        </div>
      </div>

      <div ref={containerRef} className="mt-12 overflow-hidden">
        <motion.div
          drag="x"
          dragConstraints={{ left: -((testimonials.length - 1) * 100) + "%" as never, right: 0 } as never}
          style={{ x }}
          animate={{ x: `-${index * 100}%` }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex"
        >
          {testimonials.map((t, i) => (
            <div key={i} className="w-full shrink-0 px-2 md:px-4">
              <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
                <div className="md:col-span-3">
                  <Placeholder ratio="3/2" label={t.attribution} src={sampleImages.logos[t.logoIndex]} />
                </div>
                <div className="md:col-span-9">
                  <p className="text-display text-xl leading-snug md:text-3xl">"{t.quote}"</p>
                  <p className="mt-6 text-sm text-ink-muted">— {t.attribution}</p>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="mt-10 flex items-center gap-2">
        {testimonials.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`h-px w-10 transition-all ${index === i ? "bg-ink h-[2px]" : "bg-line"}`}
            aria-label={`Go to testimonial ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
