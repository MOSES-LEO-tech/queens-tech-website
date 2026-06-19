import { createFileRoute } from "@tanstack/react-router";
import { RevealText, FadeIn } from "@/components/primitives/RevealText";
import { Placeholder } from "@/components/primitives/Placeholder";
import { SiteFooter } from "@/components/footer/SiteFooter";

export const Route = createFileRoute("/branding")({
  head: () => ({
    meta: [
      { title: "Branding Services — Queen's Tech Supplies Ltd" },
      { name: "description", content: "Build your brand identity with Queen's Tech. Promotional materials, indoor & outdoor signage, and customized branding solutions that make an impact." },
    ],
  }),
  component: BrandingPage,
});

function BrandingPage() {
  return (
    <main>
      <section className="bg-paper px-6 pb-24 pt-40 md:px-10 md:pb-32 md:pt-48">
        <p className="text-eyebrow">Services</p>
        <h1 className="mt-6 max-w-5xl text-display text-[10vw] leading-[0.95] md:text-[6vw]">
          <RevealText as="span">Branding that makes an impact</RevealText>
        </h1>
      </section>

      <section className="bg-paper px-6 pb-32 md:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <FadeIn className="md:col-span-5">
            <Placeholder ratio="4/5" label="BRANDING_IMAGE" />
          </FadeIn>
          <div className="md:col-span-7">
            <FadeIn>
              <p className="text-lg text-ink-muted">
                There's a reason we call ourselves a brand agency. A brand isn't just a logo, website, or color scheme — it's an identity. It's the way you convey everything your business is in a message that your audience can readily understand.
              </p>
            </FadeIn>
            <FadeIn delay={0.1}>
              <p className="mt-6 text-lg text-ink-muted">
                Whether you need an A2 poster or a billboard, we can cater for all shapes, sizes, and print stock. Visit us today to discuss your needs and we guarantee we can help.
              </p>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="bg-ink px-6 py-24 text-paper md:px-10 md:py-32">
        <div className="mx-auto max-w-5xl text-center">
          <FadeIn>
            <h2 className="text-display text-3xl md:text-5xl">Promotional Materials</h2>
            <p className="mt-6 text-lg text-white/70">
              Put your stamps on the world and promote your business in a unique way. Queen's Tech offers more than just paper-based printing — we provide a full variety of branded promotional products to help your business grow.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="bg-paper px-6 py-24 md:px-10 md:py-32">
        <div className="grid grid-cols-1 gap-8 text-center md:grid-cols-2">
          <FadeIn>
            <div className="border border-line p-10">
              <Placeholder ratio="16/9" label="SIGNS_IMG" src="/assets/site-images/branding-22-5.png" />
              <h3 className="mt-6 text-display text-2xl">Indoor & Outdoor Signs</h3>
              <p className="mt-3 text-ink-muted">3D/2D backlit signs, monument signs, reception signs, directional signs, traffic signs, office and lobby signs for complete brand visibility.</p>
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div className="border border-line p-10">
              <Placeholder ratio="16/9" label="DTF_IMG" src="/assets/site-images/branding-22-7.png" />
              <h3 className="mt-6 text-display text-2xl">DTF Branding</h3>
              <p className="mt-3 text-ink-muted">Direct-to-film branding for apparel and textiles. High-quality, durable prints that elevate uniforms, merchandise, and promotional wear.</p>
            </div>
          </FadeIn>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
