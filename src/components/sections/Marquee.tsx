export function Marquee() {
  const phrase = "We Set To Satisfy —";
  const items = Array.from({ length: 8 }, () => phrase);
  return (
    <section className="overflow-hidden border-y border-line bg-paper py-10">
      <div className="flex w-max animate-marquee gap-12 whitespace-nowrap">
        {[...items, ...items].map((t, i) => (
          <span key={i} className="text-display text-3xl md:text-5xl">
            {t}
          </span>
        ))}
      </div>
    </section>
  );
}
