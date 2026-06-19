import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";

type Props = {
  onMenu: () => void;
  open: boolean;
};

export function TopBar({ onMenu, open }: Props) {
  return (
    <header className="fixed inset-x-0 top-0 z-50 mix-blend-difference">
      <div className="flex items-center justify-between px-6 py-5 md:px-10 md:py-7">
        <Link to="/" className="flex items-center gap-3 text-white">
          <img src="/assets/logo.png" alt="Queen's Tech Supplies" className="h-8 w-auto" />
          <span className="text-display text-[1.05rem] tracking-[0.04em]">QUEEN'S TECH</span>
        </Link>
        <button
          onClick={onMenu}
          className="group flex items-center gap-3 text-white"
          aria-label="Toggle menu"
        >
          <span className="text-eyebrow !text-white">{open ? "Close" : "Menu"}</span>
          <span className="relative flex h-3 w-7 flex-col justify-between">
            <motion.span
              animate={open ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }}
              className="block h-px w-full origin-center bg-white"
            />
            <motion.span
              animate={open ? { rotate: -45, y: -5 } : { rotate: 0, y: 0 }}
              className="block h-px w-full origin-center bg-white"
            />
          </span>
        </button>
      </div>
    </header>
  );
}
