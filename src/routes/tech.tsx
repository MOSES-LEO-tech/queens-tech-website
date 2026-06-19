import { createFileRoute } from "@tanstack/react-router";
import { RevealText, FadeIn } from "@/components/primitives/RevealText";
import { SiteFooter } from "@/components/footer/SiteFooter";
import { Placeholder } from "@/components/primitives/Placeholder";

export const Route = createFileRoute("/tech")({
  head: () => ({
    meta: [
      { title: "{{TECH_TITLE}}" },
      { name: "description", content: "{{TECH_DESCRIPTION}}" },
    ],
  }),
  component: TechPage,
});

function TechPage() {
  return (
    <main>
      <section className="bg-ink px-6 pb-32 pt-40 text-paper md:px-10 md:pt-48">
        <p className="text-eyebrow !text-white/60">{`{{TECH_EYEBROW}}`}</p>
        <h1 className="mt-6 max-w-5xl text-display text-[10vw] leading-[0.95] md:text-[6vw]">
          <RevealText as="span">{`{{TECH_HEADLINE}}`}</RevealText>
        </h1>
        <p className="mt-12 max-w-xl text-white/70">{`{{TECH_LEAD}}`}</p>
      </section>
      <section className="bg-paper px-6 py-28 md:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <FadeIn>
              <Placeholder ratio="4/5" label="TECH_DIAGRAM" />
            </FadeIn>
          </div>
          <div className="md:col-span-7">
            {[1, 2, 3, 4].map((n) => (
              <FadeIn key={n} delay={n * 0.05}>
                <div className="border-t border-line py-8">
                  <span className="text-eyebrow">0{n}</span>
                  <h3 className="mt-3 text-display text-3xl">{`{{TECH_POINT_${n}_TITLE}}`}</h3>
                  <p className="mt-4 max-w-xl text-ink-muted">{`{{TECH_POINT_${n}_BODY}}`}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
