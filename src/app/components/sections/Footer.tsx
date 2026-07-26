import { motion } from "motion/react";
import { Github, Linkedin, Sparkles, Twitter, Youtube } from "lucide-react";

const COLUMNS = [
  { title: "Product", links: ["Features", "Pricing", "Changelog", "Roadmap"] },
  { title: "Company", links: ["About", "Careers", "Blog", "Press"] },
  { title: "Resources", links: ["Docs", "Community", "Guides", "Support"] },
];

const SOCIALS = [
  { icon: Twitter, label: "Twitter" },
  { icon: Github, label: "GitHub" },
  { icon: Linkedin, label: "LinkedIn" },
  { icon: Youtube, label: "YouTube" },
];

export function Footer() {
  return (
    <footer className="relative mx-auto max-w-6xl px-6 pb-12">
      <div className="glass rounded-3xl border border-border p-10">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2 font-display">
              <span className="grid size-8 place-items-center rounded-lg bg-gradient-to-br from-[#6ee7f9] to-[#7c3aed] text-black">
                <Sparkles className="size-4" />
              </span>
              <span className="text-lg">Flow Motion</span>
            </div>
            <p className="mt-4 max-w-xs text-sm text-muted-foreground">
              The motion-first toolkit for teams who ship interfaces that feel alive.
            </p>
            <div className="mt-5 flex gap-2">
              {SOCIALS.map((s) => (
                <motion.a
                  key={s.label}
                  href="#"
                  aria-label={s.label}
                  whileHover={{ y: -4 }}
                  className="grid size-10 place-items-center rounded-xl border border-border text-muted-foreground transition-colors hover:border-[#6ee7f9]/50 hover:text-[#6ee7f9]"
                >
                  <s.icon className="size-4" />
                </motion.a>
              ))}
            </div>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h4 className="text-sm">{col.title}</h4>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="group relative inline-block text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {l}
                      <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-[#6ee7f9] transition-all duration-300 group-hover:w-full" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} Flow Motion Studio. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="transition-colors hover:text-foreground">Privacy</a>
            <a href="#" className="transition-colors hover:text-foreground">Terms</a>
            <a href="#" className="transition-colors hover:text-foreground">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
