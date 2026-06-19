import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Placeholder } from "@/components/primitives/Placeholder";
import { sampleImages } from "@/lib/sample-media";


const features = [
  { key: "F1", title: "Printing", body: "High-quality printing solutions for all your needs, from business cards and flyers to large-format banners and custom materials. Our state-of-the-art machinery runs at 15,000 copies per hour." },
  { key: "F2", title: "Branding", body: "Building your identity with strategies and visuals that reflect your values and connect with your audience. From promotional materials to indoor and outdoor signage." },
  { key: "F3", title: "Graphics Designing", body: "Creative and professional designs to bring your ideas to life, including logos, social media graphics, print design, packaging, custom illustrations, and infographics." },
  { key: "F4", title: "Stationery Supply", body: "A reliable supplier of printed stationery and customized items to keep your office well-equipped and organized. Quality products delivered on time, every time." },
];

export function StickyFeatureSwap() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <section ref={ref} className="relative bg-paper">
      <div className="px-6 py-24 md:px-10">
        <p className="text-eyebrow">Core Services</p>
      </div>
      <div className="relative" style={{ height: `${features.length * 100}vh` }}>
        <div className="sticky top-0 grid h-screen grid-cols-1 items-center gap-8 px-6 md:grid-cols-12 md:px-10">
          <div className="md:col-span-5">
            {features.map((f, i) => {
              const start = i / features.length;
              const end = (i + 1) / features.length;
              const opacity = useTransform(
                scrollYProgress,
                [start - 0.05, start + 0.05, end - 0.05, end + 0.05],
                [0, 1, 1, 0],
              );
              const y = useTransform(
                scrollYProgress,
                [start, end],
                [0, -30],
              );
              return (
                <motion.div
                  key={f.key}
                  style={{ opacity, y }}
                  className="absolute max-w-md"
                >
                  <span className="text-eyebrow">0{i + 1} / 0{features.length}</span>
                  <h3 className="mt-4 text-display text-4xl md:text-6xl">{f.title}</h3>
                  <p className="mt-6 text-ink-muted">{f.body}</p>
                </motion.div>
              );
            })}
          </div>
          <div className="relative md:col-span-7">
            <div className="relative mx-auto aspect-square w-full max-w-xl">
              {features.map((f, i) => {
                const start = i / features.length;
                const end = (i + 1) / features.length;
                const opacity = useTransform(
                  scrollYProgress,
                  [start - 0.05, start + 0.05, end - 0.05, end + 0.05],
                  [0, 1, 1, 0],
                );
                const scale = useTransform(scrollYProgress, [start, end], [1.05, 0.95]);
                return (
                  <motion.div
                    key={f.key}
                    style={{ opacity, scale }}
                    className="absolute inset-0"
                  >
                    <Placeholder ratio="1/1" label={f.title} src={sampleImages.feature[i]} />
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
      {/*
        Two anchored comparison panels
        The first panel is fixed, the second scrolls into view on top of it.
      */}
      <div className="relative h-[200vh]">
        <div className="sticky top-0 flex min-h-[100svh] items-center bg-paper px-6 md:px-10">
          <div className="grid w-full gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="text-eyebrow">Our Services</p>
              <h2 className="mt-4 text-display text-4xl md:text-6xl">Everything your brand needs</h2>
              {/* Shared CTA */}
              <p className="mt-6 text-ink-muted">
                From concept to completion, we handle every aspect of your printing and branding project with precision and care. Let's build something memorable together.
              </p>
            </div>
            <div className="md:col-span-7">
              <Placeholder ratio="16/9" label="SERVICES_OVERVIEW" src="/assets/site-images/queens-book-24.png" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
