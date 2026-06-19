// Queen's Tech Supplies -- real site images extracted from queenstechsupplies.com
// Fallback to Unsplash only when real images aren't available

const site = (filename: string) => `/assets/site-images/${filename}`;

const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const sampleImages = {
  heroBg: site("watch-bg-slide-1.jpg"),
  stateA: site("printer-1.png"),
  stateB: site("queens-book-6-copy.png"),
  feature: [
    site("printer-1.png"),
    site("branding.png"),
    site("image-graphics-1.png"),
    site("stationery.png"),
  ],
  steps: [
    u("photo-1573164713714-d95e436ab8d6", 1200), // Consultation meeting
    u("photo-1542744173-8e7e53415bb0", 1200),   // Design/creative
    u("photo-1454165804606-c3d57bc86b40", 1200), // Proofing/review
    u("photo-1532619675605-1ede6c2ed2b0", 1200), // Pre-press/setup
    u("photo-1581090464777-f3220bbe1b8b", 1200), // Printing press
    u("photo-1553877522-43269d4ea984", 1200),    // Finishing/quality
    u("photo-1580674684081-7617fbf3d745", 1200), // Delivery/logistics
  ],
  industries: [
    site("pull-up banner.png"),
    site("custom signage.jpg"),
    site("Sticke-and-label.jpg"),
    site("event display.jpg"),
  ],
  solutions: [
    site("Digital and offset.jpg"),
    site("lt-technologies-Copy-22.png"),
    site("id-cards-labels.webp"),
  ],
  sticky1: site("printer-1.png"),
  sticky3: site("queens-book-1-3.png"),
  logos: [
    "/assets/logos/Healthplus pharma.png",
    "/assets/logos/menzies aviation.png",
    "/assets/logos/nkumba-university-nu-logo-png_seeklogo-550328.png",
    "/assets/logos/Equity_Group_Logo.png",
    "/assets/logos/The Observer.png",
    "/assets/logos/BSL.png",
    "/assets/logos/jubilee-insurance.png",
  ],
};

export const sampleVideo = "/hero-showcase.mp4";
