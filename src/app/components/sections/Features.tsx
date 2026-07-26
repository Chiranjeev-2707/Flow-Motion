import { motion } from "motion/react";
import { Gauge, Layers, Palette, ShieldCheck, Sparkles, Workflow } from "lucide-react";
import { SectionHeading } from "../common/SectionHeading";
import { TiltCard } from "../common/TiltCard";
import { fadeUp, staggerContainer } from "../lib/motion";

const FEATURES = [
  {
    icon: Sparkles,
    title: "Motion primitives",
    desc: "A curated library of spring-based transitions tuned for 60fps on every device.",
  },
  {
    icon: Palette,
    title: "Adaptive theming",
    desc: "Token-driven color systems that flip between light and dark without a flicker.",
  },
  {
    icon: Layers,
    title: "Composable blocks",
    desc: "Drop-in sections that assemble into polished pages in minutes, not weeks.",
  },
  {
    icon: Gauge,
    title: "Performance first",
    desc: "Lazy rendering and GPU-friendly effects keep bundles lean and interactions crisp.",
  },
  {
    icon: ShieldCheck,
    title: "Accessible by default",
    desc: "Semantic markup, focus rings, and reduced-motion support baked into every part.",
  },
  {
    icon: Workflow,
    title: "Design-to-code sync",
    desc: "Stay in flow with a workflow that mirrors your design source of truth exactly.",
  },
];

export function Features() {
  return (
    <section id="features" className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionHeading
        eyebrow="Capabilities"
        title="Everything you need to ship with craft"
        subtitle="A complete motion and design toolkit that scales from a landing page to an entire product."
      />

      <motion.div
        variants={staggerContainer(0.1)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-60px" }}
        className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        {FEATURES.map((f) => (
          <motion.div key={f.title} variants={fadeUp}>
            <TiltCard className="group h-full">
              <div className="relative h-full overflow-hidden rounded-3xl border border-border glass p-7 transition-colors hover:border-[#6ee7f9]/40">
                {/* gradient border glow */}
                <div className="pointer-events-none absolute -inset-px rounded-3xl bg-gradient-to-br from-[#6ee7f9]/0 via-[#7c3aed]/0 to-[#4f46e5]/0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div
                  className="mb-5 grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-[#6ee7f9]/20 to-[#7c3aed]/20 text-[#6ee7f9]"
                  style={{ transform: "translateZ(40px)" }}
                >
                  <motion.span
                    whileHover={{ rotate: 12, scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <f.icon className="size-6" />
                  </motion.span>
                </div>
                <h3 className="mb-2 text-xl" style={{ transform: "translateZ(30px)" }}>
                  {f.title}
                </h3>
                <p className="text-muted-foreground" style={{ transform: "translateZ(20px)" }}>
                  {f.desc}
                </p>
              </div>
            </TiltCard>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
