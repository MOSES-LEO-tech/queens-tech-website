import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="bg-ink px-6 pb-10 pt-24 text-paper md:px-10">
      <div className="grid grid-cols-2 gap-10 border-b border-white/10 pb-16 md:grid-cols-12">
        <div className="col-span-2 md:col-span-5">
          <h3 className="text-display text-4xl md:text-6xl">We Set To Satisfy</h3>
          <p className="mt-6 max-w-sm text-sm text-white/60">Queen's Tech Supplies Ltd — your trusted partner for printing, branding, graphic design, and stationery supply in Uganda and across East Africa.</p>
        </div>
        <div>
          <p className="text-eyebrow !text-white/40">Services</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link to="/printing">Printing</Link></li>
            <li><Link to="/branding">Branding</Link></li>
            <li><Link to="/graphics-designing">Graphics</Link></li>
            <li><Link to="/about">About</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-eyebrow !text-white/40">Company</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link to="/about">About</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>
        <div className="md:col-span-2">
          <p className="text-eyebrow !text-white/40">Contact</p>
          <p className="mt-4 text-sm">qtsuppliesltd@gmail.com</p>
          <p className="text-sm">+256 702 426 123</p>
        </div>
        <div className="md:col-span-2">
          <p className="text-eyebrow !text-white/40">Social</p>
          <p className="mt-4 text-sm">Facebook</p>
          <p className="text-sm">Instagram</p>
        </div>
      </div>
      <div className="mt-8 flex flex-col items-start justify-between gap-4 text-xs text-white/40 md:flex-row md:items-center">
        <span>© {new Date().getFullYear()} Queen's Tech Supplies Ltd. All rights reserved.</span>
        <div className="flex gap-6">
          <span>Privacy Policy</span>
          <span>Terms of Service</span>
        </div>
      </div>
    </footer>
  );
}
