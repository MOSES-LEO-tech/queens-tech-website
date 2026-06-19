import { FadeIn, RevealText } from "@/components/primitives/RevealText";

const items = [
  { title: "Best Quality", body: "We prioritize excellence in every project, ensuring your brand is represented with the highest standards." },
  { title: "Experienced Team", body: "Our skilled team brings years of experience delivering professional results that align with your vision." },
  { title: "Custom Solutions", body: "Every service is unique. We tailor solutions to meet your specific needs, from branding to finished design." },
];

export function AdvantageGrid() {
  return (
    <section className="bg-paper px-6 py-28 md:px-10 md:py-40">
      <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="text-eyebrow">Why Choose Us</p>
          <h2 className="mt-4 text-display text-4xl md:text-6xl">
            <RevealText as="span">Built on trust, driven by quality</RevealText>
          </h2>
        </div>
        <div className="md:col-span-7">
          <FadeIn>
            <p className="text-lg text-ink-muted">
              We believe in delivering quality, reliability, and creativity in every service we offer. Our dedication to helping businesses make a meaningful impact sets us apart from the rest.
            </p>
          </FadeIn>
          <div className="mt-16 grid grid-cols-1 gap-10 md:grid-cols-3">
            {items.map((it, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="border-t border-line pt-6">
                  <span className="text-eyebrow">0{i + 1}</span>
                  <h3 className="mt-4 text-display text-xl">{it.title}</h3>
                  <p className="mt-3 text-sm text-ink-muted">{it.body}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
