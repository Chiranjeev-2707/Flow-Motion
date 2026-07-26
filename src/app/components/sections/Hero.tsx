import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, Play, Star } from "lucide-react";
import { useRef } from "react";
import { staggerContainer, wordReveal, fadeUp } from "../lib/motion";
import { MagneticButton } from "../common/MagneticButton";

const HEADLINE = ["Build", "interfaces", "that", "feel", "alive."];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);

  const scrollDown = () => document.getElementById("features")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="hero"
      ref={ref}
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pt-28"
    >
      <motion.div style={{ y, opacity, scale }} className="mx-auto max-w-5xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-border glass px-4 py-1.5 text-sm text-muted-foreground"
        >
          <span className="flex -space-x-1">
            {[0, 1, 2].map((i) => (
              <Star key={i} className="size-3.5 fill-[#6ee7f9] text-[#6ee7f9]" />
            ))}
          </span>
          Trusted by 12,000+ product teams
        </motion.div>

        <motion.h1
          variants={staggerContainer(0.1, 0.1)}
          initial="hidden"
          animate="show"
          className="mx-auto max-w-4xl text-5xl leading-[1.05] sm:text-7xl lg:text-8xl"
        >
          {HEADLINE.map((word, i) => (
            <span key={i} className="mx-[0.18em] inline-block overflow-hidden align-bottom">
              <motion.span
                variants={wordReveal}
                className={`inline-block ${i === 4 ? "text-gradient" : ""}`}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </motion.h1>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="show"
          transition={{ delay: 0.6 }}
          className="mx-auto mt-8 max-w-2xl text-lg text-muted-foreground sm:text-xl"
        >
          Flow Motion is the motion-first product studio toolkit — ship immersive, buttery-smooth
          experiences with a design system engineered for craft and performance.
        </motion.p>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          transition={{ delay: 0.8 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <MagneticButton
            onClick={scrollDown}
            className="group flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#6ee7f9] to-[#7c3aed] px-7 py-4 text-black shadow-[0_10px_40px_rgba(124,58,237,0.4)] transition-shadow hover:shadow-[0_14px_60px_rgba(124,58,237,0.6)]"
          >
            Start building
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </MagneticButton>
          <MagneticButton
            className="flex items-center gap-2 rounded-2xl border border-border glass px-7 py-4 text-foreground transition-colors hover:bg-foreground/5"
            strength={0.25}
          >
            <Play className="size-4" />
            Watch the reel
          </MagneticButton>
        </motion.div>

        {/* Floating preview card */}
        <motion.div
          initial={{ opacity: 0, y: 60, rotateX: 20 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ delay: 1, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto mt-16 max-w-3xl"
          style={{ perspective: 1000 }}
        >
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="glass overflow-hidden rounded-3xl border border-border p-2 shadow-[0_30px_80px_rgba(0,0,0,0.35)]"
          >
            <div className="rounded-2xl bg-gradient-to-br from-[#0b1120] to-[#131a2e] p-6">
              <div className="mb-4 flex items-center gap-2">
                <span className="size-3 rounded-full bg-[#f43f5e]" />
                <span className="size-3 rounded-full bg-[#fbbf24]" />
                <span className="size-3 rounded-full bg-[#34d399]" />
              </div>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: "Engagement", value: "+42%", w: "78%" },
                  { label: "Retention", value: "+31%", w: "62%" },
                  { label: "Velocity", value: "+58%", w: "88%" },
                ].map((s, i) => (
                  <motion.div
                    key={s.label}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.3 + i * 0.15 }}
                    className="rounded-xl bg-white/5 p-4 text-left"
                  >
                    <p className="font-mono text-xs uppercase tracking-wider text-white/50">
                      {s.label}
                    </p>
                    <p className="mt-1 text-2xl text-white">{s.value}</p>
                    <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: s.w }}
                        transition={{ delay: 1.5 + i * 0.15, duration: 1, ease: "easeOut" }}
                        className="h-full rounded-full bg-gradient-to-r from-[#6ee7f9] to-[#7c3aed]"
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scrollDown}
        aria-label="Scroll to content"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="flex h-10 w-6 justify-center rounded-full border-2 border-muted-foreground/40 p-1.5">
          <motion.span
            animate={{ y: [0, 10, 0], opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.6, repeat: Infinity }}
            className="size-1.5 rounded-full bg-muted-foreground"
          />
        </div>
      </motion.button>
    </section>
  );
}
