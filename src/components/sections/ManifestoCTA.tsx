import { Link } from "@tanstack/react-router";
import { RevealText } from "@/components/primitives/RevealText";

export function ManifestoCTA() {
  return (
    <section className="bg-ink px-6 py-32 text-paper md:px-10 md:py-48">
      <div className="mx-auto max-w-5xl">
        <p className="text-eyebrow !text-white/60">Our Promise</p>
        <h2 className="mt-6 text-display text-[10vw] leading-[0.95] md:text-[6vw]">
          <RevealText as="span">Empowering businesses</RevealText>
          <br />
          <RevealText as="span" className="italic opacity-80" delay={0.2}>
            to shine brighter
          </RevealText>
        </h2>
        <p className="mt-10 max-w-xl text-white/70">
          We empower businesses through innovative branding solutions and exceptional printing quality. Our mission is to revolutionize the printing industry with cutting-edge technology, sustainable practices, and an unparalleled customer experience.
        </p>
        <div className="mt-12">
          <Link
            to="/contact"
            className="group inline-flex items-center gap-3 border-b border-white/30 pb-1 text-sm uppercase tracking-[0.2em]"
          >
            Start Your Project
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
