import { createFileRoute } from "@tanstack/react-router";
import { RevealText, FadeIn } from "@/components/primitives/RevealText";
import { Placeholder } from "@/components/primitives/Placeholder";
import { SiteFooter } from "@/components/footer/SiteFooter";

export const Route = createFileRoute("/graphics-designing")({
  head: () => ({
    meta: [
      { title: "Graphics Designing — Queen's Tech Supplies Ltd" },
      { name: "description", content: "Professional graphic design services from Queen's Tech: logo design, branding, print design, digital graphics, infographics, packaging design, and custom illustrations." },
    ],
  }),
  component: GraphicsPage,
});

const services = [
  { title: "Logo Design & Branding", body: "Unique, recognizable logos and cohesive branding that reflect your company's values, including color schemes, typography, and brand guidelines." },
  { title: "Print Design", body: "From business cards and brochures to flyers and posters — eye-catching visuals with clear messaging that bring your brand to life on paper." },
  { title: "Digital Graphics", body: "Custom graphics for websites, social media, and online ads to help you stand out in the digital space and increase your online presence." },
  { title: "Infographics & Data Visualization", body: "Complex information turned into simple, beautiful visuals that communicate effectively and leave a lasting impression." },
  { title: "Packaging Design", body: "Packaging that looks appealing, aligns with your brand, attracts customers, and communicates your product's value on the shelf." },
  { title: "Custom Illustrations", body: "For projects that need a personal touch — custom illustrations that capture the unique character of your brand or message." },
];

function GraphicsPage() {
  return (
    <main>
      <section className="bg-paper px-6 pb-24 pt-40 md:px-10 md:pb-32 md:pt-48">
        <p className="text-eyebrow">Services</p>
        <h1 className="mt-6 max-w-5xl text-display text-[10vw] leading-[0.95] md:text-[6vw]">
          <RevealText as="span">Bringing your ideas to life</RevealText>
        </h1>
      </section>

      <section className="bg-paper px-6 pb-32 md:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <FadeIn className="md:col-span-5">
            <Placeholder ratio="4/5" label="GRAPHICS_IMAGE" src="/assets/site-images/curve.png" />
          </FadeIn>
          <div className="md:col-span-7">
            <FadeIn>
              <p className="text-lg text-ink-muted">
                At Queen's Tech Supplies Ltd, we offer a full range of creative and professional graphic design services to make your brand visually compelling and memorable. Our team of experienced designers works closely with you to understand your goals, translating them into impactful designs that connect with your audience and enhance your brand's identity.
              </p>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="bg-paper px-6 pb-32 md:px-10">
        <h2 className="text-display text-3xl md:text-5xl">Our Graphic Design Services</h2>
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {services.map((s, i) => (
            <FadeIn key={i} delay={i * 0.08}>
              <div className="border border-line p-6">
                <span className="text-eyebrow text-ink-faint">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-display text-xl">{s.title}</h3>
                <p className="mt-3 text-sm text-ink-muted">{s.body}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
