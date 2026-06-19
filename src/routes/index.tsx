import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/sections/Hero";
import { BeforeAfterPinned } from "@/components/sections/BeforeAfterPinned";
import { StickyFeatureSwap } from "@/components/sections/StickyFeatureSwap";
import { HorizontalTimeline } from "@/components/sections/HorizontalTimeline";
import { AdvantageGrid } from "@/components/sections/AdvantageGrid";
import { TestimonialsCarousel } from "@/components/sections/TestimonialsCarousel";
import { IndustriesStack } from "@/components/sections/IndustriesStack";
import { SolutionCards } from "@/components/sections/SolutionCards";
import { ManifestoCTA } from "@/components/sections/ManifestoCTA";
import { Marquee } from "@/components/sections/Marquee";
import { SiteFooter } from "@/components/footer/SiteFooter";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Queen's Tech Supplies Ltd — We Set To Satisfy" },
      { name: "description", content: "One of the leading quality printing companies in Uganda, providing printing, branding, graphic design, and general supply solutions across East Africa." },
      { property: "og:title", content: "Queen's Tech Supplies Ltd — We Set To Satisfy" },
      { property: "og:description", content: "One of the leading quality printing companies in Uganda, providing printing, branding, graphic design, and general supply solutions across East Africa." },
    ],
    links: [
      // Preconnect to own origin for video streaming (saves ~50-100ms DNS/TCP/TLS on first byte)
      { rel: "preconnect", href: "/" },
      // Font preconnects
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" as const },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main>
      <Hero />
      <BeforeAfterPinned />
      <StickyFeatureSwap />
      <HorizontalTimeline />
      <AdvantageGrid />
      <TestimonialsCarousel />
      <IndustriesStack />
      <SolutionCards />
      <Marquee />
      <ManifestoCTA />
      <SiteFooter />
    </main>
  );
}
