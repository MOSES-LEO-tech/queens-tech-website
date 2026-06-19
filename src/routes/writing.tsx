import { createFileRoute } from "@tanstack/react-router";
import { RevealText, FadeIn } from "@/components/primitives/RevealText";
import { SiteFooter } from "@/components/footer/SiteFooter";

export const Route = createFileRoute("/writing")({
  head: () => ({
    meta: [
      { title: "{{WRITING_TITLE}}" },
      { name: "description", content: "{{WRITING_DESCRIPTION}}" },
    ],
  }),
  component: WritingPage,
});

const posts = Array.from({ length: 5 }, (_, i) => ({
  i,
  title: `{{POST_${i + 1}_TITLE}}`,
  date: `{{POST_${i + 1}_DATE}}`,
  excerpt: `{{POST_${i + 1}_EXCERPT}}`,
}));

function WritingPage() {
  return (
    <main>
      <section className="bg-paper px-6 pb-20 pt-40 md:px-10 md:pt-48">
        <p className="text-eyebrow">{`{{WRITING_EYEBROW}}`}</p>
        <h1 className="mt-6 text-display text-[10vw] leading-[0.95] md:text-[6vw]">
          <RevealText as="span">{`{{WRITING_HEADLINE}}`}</RevealText>
        </h1>
      </section>
      <section className="bg-paper px-6 pb-32 md:px-10">
        <ul>
          {posts.map((p, i) => (
            <li key={p.i}>
              <FadeIn delay={i * 0.05}>
                <a href="#" className="group block border-t border-line py-10">
                  <div className="flex items-baseline justify-between gap-6">
                    <div className="flex-1">
                      <h3 className="text-display text-3xl transition-opacity group-hover:opacity-60 md:text-5xl">
                        {p.title}
                      </h3>
                      <p className="mt-3 max-w-2xl text-ink-muted">{p.excerpt}</p>
                    </div>
                    <span className="shrink-0 text-xs text-ink-muted">{p.date}</span>
                  </div>
                </a>
              </FadeIn>
            </li>
          ))}
        </ul>
      </section>
      <SiteFooter />
    </main>
  );
}
