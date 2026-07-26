import { AnimatePresence, motion, useScroll, useMotionValueEvent } from "motion/react";
import { Menu, Moon, Sun, X, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";
import { useScrollSpy } from "./lib/useScrollSpy";
import { MagneticButton } from "./common/MagneticButton";

const LINKS = [
  { id: "features", label: "Features" },
  { id: "stats", label: "Impact" },
  { id: "process", label: "Process" },
  { id: "pricing", label: "Pricing" },
  { id: "testimonials", label: "Voices" },
  { id: "contact", label: "Contact" },
];

interface NavbarProps {
  theme: "dark" | "light";
  onToggleTheme: () => void;
}

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const ids = useMemo(() => LINKS.map((l) => l.id), []);
  const active = useScrollSpy(ids);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 24));

  const go = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4"
    >
      <nav
        className={`flex w-full max-w-6xl items-center justify-between rounded-2xl px-4 py-3 transition-all duration-500 sm:px-6 ${
          scrolled ? "glass shadow-[0_8px_40px_rgba(0,0,0,0.18)]" : "border border-transparent"
        }`}
      >
        <button onClick={() => go("hero")} className="flex items-center gap-2 font-display">
          <span className="grid size-8 place-items-center rounded-lg bg-gradient-to-br from-[#6ee7f9] to-[#7c3aed] text-black">
            <Sparkles className="size-4" />
          </span>
          <span className="text-lg tracking-tight">Flow Motion</span>
        </button>

        <ul className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <li key={l.id}>
              <button
                onClick={() => go(l.id)}
                className="relative rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {active === l.id && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-lg bg-foreground/8"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className={`relative ${active === l.id ? "text-foreground" : ""}`}>
                  {l.label}
                </span>
              </button>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            onClick={onToggleTheme}
            aria-label="Toggle color theme"
            className="grid size-10 place-items-center rounded-xl border border-border text-foreground transition-colors hover:bg-foreground/5"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={theme}
                initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
                transition={{ duration: 0.3 }}
              >
                {theme === "dark" ? <Sun className="size-5" /> : <Moon className="size-5" />}
              </motion.span>
            </AnimatePresence>
          </button>

          <div className="hidden md:block">
            <MagneticButton
              onClick={() => go("contact")}
              className="rounded-xl bg-gradient-to-r from-[#6ee7f9] to-[#7c3aed] px-5 py-2.5 text-sm text-black shadow-[0_8px_30px_rgba(124,58,237,0.35)] transition-shadow hover:shadow-[0_10px_40px_rgba(124,58,237,0.55)]"
            >
              Get started
            </MagneticButton>
          </div>

          <button
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            className="grid size-10 place-items-center rounded-xl border border-border md:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="glass absolute inset-x-4 top-20 rounded-2xl p-3 md:hidden"
          >
            {LINKS.map((l, i) => (
              <motion.button
                key={l.id}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => go(l.id)}
                className={`block w-full rounded-xl px-4 py-3 text-left transition-colors hover:bg-foreground/5 ${
                  active === l.id ? "text-foreground" : "text-muted-foreground"
                }`}
              >
                {l.label}
              </motion.button>
            ))}
            <button
              onClick={() => go("contact")}
              className="mt-2 w-full rounded-xl bg-gradient-to-r from-[#6ee7f9] to-[#7c3aed] px-4 py-3 text-black"
            >
              Get started
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
