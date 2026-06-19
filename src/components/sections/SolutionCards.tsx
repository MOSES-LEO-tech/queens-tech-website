import { FadeIn } from "@/components/primitives/RevealText";
import { Placeholder } from "@/components/primitives/Placeholder";
import { sampleImages } from "@/lib/sample-media";


const cards = [
  { title: "Digital & Offset", body: "Our automated printing machinery runs at 15,000 copies per hour, handling everything from posters and pamphlets to brochures and full catalogs with exceptional quality and speed." },
  { title: "Large Format", body: "Create impactful displays with pull-up banners, custom signage, window graphics, wall murals, and floor decals. Perfect for advertising, events, and business promotions." },
  { title: "ID Cards & Labels", body: "High-quality Fargo and Epson plastic ID cards for schools, organizations, and companies. Plus stickers, labels, and packaging for product branding and promotional giveaways." },
];

export function SolutionCards() {
  return (
    <section className="bg-paper px-6 py-28 md:px-10 md:py-40">
      <div className="max-w-3xl">
        <p className="text-eyebrow">What We Offer</p>
        <h2 className="mt-4 text-display text-4xl md:text-6xl">Printing solutions for every need</h2>
      </div>
      <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
        {cards.map((c, i) => (
          <FadeIn key={i} delay={i * 0.08}>
            <article className="group flex h-full flex-col gap-6 border border-line p-6 transition-colors hover:bg-ink hover:text-paper">
              <Placeholder ratio="4/3" label={`SOLUTION_${i + 1}_IMG`} src={sampleImages.solutions[i % sampleImages.solutions.length]} />
              <div>
                <h3 className="text-display text-2xl">{c.title}</h3>
                <p className="mt-3 text-sm text-ink-muted group-hover:text-paper/70">
                  {c.body}
                </p>
              </div>
            </article>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
