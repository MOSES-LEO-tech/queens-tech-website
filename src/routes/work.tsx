import { createFileRoute, Link } from "@tanstack/react-router";
import { FadeIn, RevealText } from "@/components/primitives/RevealText";
import { Placeholder } from "@/components/primitives/Placeholder";
import { SiteFooter } from "@/components/footer/SiteFooter";

export const Route = createFileRoute("/work")({
  head: () => ({
    meta: [
      { title: "{{WORK_TITLE}}" },
      { name: "description", content: "{{WORK_DESCRIPTION}}" },
    ],
  }),
  component: WorkPage,
});

const projects = Array.from({ length: 6 }, (_, i) => ({
  i,
  title: `{{PROJECT_${i + 1}_TITLE}}`,
  meta: `{{PROJECT_${i + 1}_META}}`,
}));

function WorkPage() {
  return (
    <main>
      <section className="bg-paper px-6 pb-20 pt-40 md:px-10 md:pt-48">
        <p className="text-eyebrow">{`{{WORK_EYEBROW}}`}</p>
        <h1 className="mt-6 text-display text-[10vw] leading-[0.95] md:text-[6vw]">
          <RevealText as="span">{`{{WORK_HEADLINE}}`}</RevealText>
        </h1>
      </section>
      <section className="bg-paper px-6 pb-32 md:px-10">
        <div className="grid grid-cols-1 gap-x-6 gap-y-16 md:grid-cols-2">
          {projects.map((p, i) => (
            <FadeIn key={p.i} delay={(i % 2) * 0.1}>
              <Link to="/" className="group block">
                <div className={i % 2 === 1 ? "md:translate-y-24" : ""}>
                  <Placeholder ratio="4/5" label={`PROJECT_${i + 1}_IMG`} />
                  <div className="mt-4 flex items-end justify-between">
                    <h3 className="text-display text-2xl">{p.title}</h3>
                    <span className="text-xs text-ink-muted">{p.meta}</span>
                  </div>
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
