import { createFileRoute } from "@tanstack/react-router";
import { RevealText, FadeIn } from "@/components/primitives/RevealText";
import { Placeholder } from "@/components/primitives/Placeholder";
import { SiteFooter } from "@/components/footer/SiteFooter";

export const Route = createFileRoute("/printing")({
  head: () => ({
    meta: [
      { title: "Printing Services — Queen's Tech Supplies Ltd" },
      { name: "description", content: "High-quality printing solutions from Queen's Tech. Digital, offset, and large format printing at 15,000 copies per hour, plus Fargo & Epson plastic ID cards." },
    ],
  }),
  component: PrintingPage,
});

function PrintingPage() {
  return (
    <main>
      <section className="bg-paper px-6 pb-24 pt-40 md:px-10 md:pb-32 md:pt-48">
        <p className="text-eyebrow">Services</p>
        <h1 className="mt-6 max-w-5xl text-display text-[10vw] leading-[0.95] md:text-[6vw]">
          <RevealText as="span">Professional printing solutions</RevealText>
        </h1>
      </section>

      <section className="bg-paper px-6 pb-32 md:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <FadeIn className="md:col-span-5">
            <Placeholder ratio="4/5" label="PRINTING_IMAGE" src="/assets/site-images/printer-1.png" />
          </FadeIn>
          <div className="md:col-span-7">
            <FadeIn>
              <p className="text-lg text-ink-muted">
                Our state-of-the-art automated printing machinery runs at 15,000 copies per hour, and our ambitious standby team takes advantage of the huge spectrum of digital possibilities for outstanding productivity with a significant increase in speed and effectiveness.
              </p>
            </FadeIn>
            <FadeIn delay={0.1}>
              <p className="mt-6 text-lg text-ink-muted">
                Our product line includes posters, pamphlets, brochures, catalogues, information magazines, direct mail, calendars, PR magazines, digital signage systems, POP materials, novelties, and any other advertising materials you may need.
              </p>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="bg-muted px-6 py-24 md:px-10 md:py-32">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-5 md:col-start-8">
            <FadeIn>
              <h2 className="text-display text-3xl md:text-4xl">Digital & Offset Printing</h2>
              <p className="mt-4 text-lg text-ink-muted">
                From business cards and letterheads to high-volume catalogs and magazines — our digital and offset presses deliver sharp, vibrant results every time.
              </p>
            </FadeIn>
          </div>
          <div className="md:col-span-7 md:col-start-1 md:row-start-1">
            <Placeholder ratio="4/3" label="DIGITAL_PRINTING_IMG" />
          </div>
        </div>
      </section>

      <section className="bg-paper px-6 py-24 md:px-10 md:py-32">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <FadeIn className="md:col-span-5">
            <h2 className="text-display text-3xl md:text-4xl">Large Format Printing</h2>
            <p className="mt-4 text-lg text-ink-muted">
              Create impactful displays with pull-up banners, custom signage, window graphics, wall murals, and floor decals. Perfect for conferences, retail spaces, exhibitions, and outdoor advertising.
            </p>
          </FadeIn>
          <div className="md:col-span-7">
            <Placeholder ratio="4/3" label="LARGE_FORMAT_IMG" />
          </div>
        </div>
      </section>

      <section className="bg-muted px-6 py-24 md:px-10 md:py-32">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-5 md:col-start-8">
            <FadeIn>
              <h2 className="text-display text-3xl md:text-4xl">Fargo & Epson ID Cards</h2>
              <p className="mt-4 text-lg text-ink-muted">
                High-quality plastic ID cards for schools, government organizations, private companies, and individuals. We can manage every aspect of the ID card design and printing process — from initial design and setup through to printing and personalization.
              </p>
            </FadeIn>
          </div>
          <div className="md:col-span-7 md:col-start-1 md:row-start-1">
            <Placeholder ratio="4/3" label="ID_CARDS_IMG" src="/assets/site-images/lt-technologies-Copy-22.png" />
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
