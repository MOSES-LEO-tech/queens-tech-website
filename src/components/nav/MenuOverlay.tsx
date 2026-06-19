import { AnimatePresence, motion } from "framer-motion";
import { Link } from "@tanstack/react-router";

const links = [
  { to: "/", label: "Index" },
  { to: "/work", label: "Work" },
  { to: "/tech", label: "Approach" },
  { to: "/writing", label: "Writing" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function MenuOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          animate={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-40 bg-[oklch(0.13_0.005_80)] text-white"
        >
          <div className="flex h-full flex-col px-6 pb-10 pt-28 md:px-10 md:pt-32">
            <nav className="flex-1">
              <ul className="space-y-2 md:space-y-4">
                {links.map((l, i) => (
                  <li key={l.to} className="overflow-hidden">
                    <motion.div
                      initial={{ y: "110%" }}
                      animate={{ y: "0%" }}
                      exit={{ y: "110%" }}
                      transition={{
                        duration: 0.7,
                        delay: 0.15 + i * 0.06,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <Link
                        to={l.to}
                        onClick={onClose}
                        className="group block text-[12vw] leading-[0.95] tracking-[-0.04em] md:text-[7vw]"
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        <span className="inline-flex items-baseline gap-4">
                          <span className="text-xs opacity-40 md:text-sm">
                            0{i + 1}
                          </span>
                          <span className="transition-opacity group-hover:opacity-60">
                            {l.label}
                          </span>
                        </span>
                      </Link>
                    </motion.div>
                  </li>
                ))}
              </ul>
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="grid grid-cols-1 gap-8 border-t border-white/10 pt-8 text-sm md:grid-cols-4"
            >
              <div>
                <p className="text-eyebrow !text-white/40">Contact</p>
                <p className="mt-3">qtsuppliesltd@gmail.com</p>
                <p>+256 702 426 123</p>
              </div>
              <div>
                <p className="text-eyebrow !text-white/40">Located</p>
                <p className="mt-3">Kampala</p>
                <p>Uganda</p>
              </div>
              <div>
                <p className="text-eyebrow !text-white/40">Social</p>
                <p className="mt-3">Facebook</p>
                <p>Instagram</p>
              </div>
              <div className="md:text-right">
                <p className="text-eyebrow !text-white/40">Currently</p>
                <p className="mt-3">Open for business</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
