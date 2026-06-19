import { createFileRoute } from "@tanstack/react-router";
import { RevealText, FadeIn } from "@/components/primitives/RevealText";
import { Placeholder } from "@/components/primitives/Placeholder";
import { SiteFooter } from "@/components/footer/SiteFooter";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Queen's Tech Supplies Ltd" },
      { name: "description", content: "Learn about Queen's Tech Supplies Ltd — a leading quality printing company in Uganda since 2009, providing printing, branding, graphic design, and general supply solutions." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <main>
      <section className="bg-paper px-6 pb-24 pt-40 md:px-10 md:pb-32 md:pt-48">
        <p className="text-eyebrow">About Us</p>
        <h1 className="mt-6 max-w-5xl text-display text-[10vw] leading-[0.95] md:text-[6vw]">
          <RevealText as="span">A decade of quality, reliability, and creative excellence</RevealText>
        </h1>
      </section>
      <section className="bg-paper px-6 pb-32 md:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <FadeIn className="md:col-span-7">
            <Placeholder ratio="4/5" label="ABOUT_PORTRAIT" src="/assets/site-images/queens-book-4-scaled.jpg" />
          </FadeIn>
          <div className="md:col-span-5">
            <FadeIn>
              <p className="text-lg text-ink-muted">
                Since 2009, Queen's Tech Supplies Ltd has been known for superior quality outputs and reliability, achieved through our commitment to a professional approach towards delivering satisfying service to our ever-growing clientele.
              </p>
            </FadeIn>
            <FadeIn delay={0.1}>
              <p className="mt-6 text-lg text-ink-muted">
                Our years of experience, professional practice, and deep understanding of market demand — combined with a natural love for being the best — have created a culture of excellence that permeates through all our staff at every level of print production.
              </p>
            </FadeIn>
            <FadeIn delay={0.2}>
              <p className="mt-6 text-lg text-ink-muted">
                We personally guarantee your complete satisfaction with all products we supply and services we provide. We stand behind the quality of every job produced in our print industry.
              </p>
            </FadeIn>
          </div>
        </div>
      </section>
      <section className="bg-ink px-6 py-24 text-paper md:px-10 md:py-32">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
          <div>
            <p className="text-eyebrow !text-white/60">Our Mission</p>
            <p className="mt-4 text-lg text-white/80">We empower businesses to shine through innovative branding solutions and exceptional printing quality.</p>
          </div>
          <div>
            <p className="text-eyebrow !text-white/60">Our Vision</p>
            <p className="mt-4 text-lg text-white/80">To revolutionize the printing industry with cutting-edge technology, sustainable practices, and unparalleled customer experience.</p>
          </div>
          <div>
            <p className="text-eyebrow !text-white/60">Our Goal</p>
            <p className="mt-4 text-lg text-white/80">Provide detailed creative graphic design services, highest quality printing, and sustainable branded promotional materials in the fastest and most economical way possible.</p>
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
