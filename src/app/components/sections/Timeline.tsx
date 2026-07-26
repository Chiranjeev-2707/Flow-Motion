import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Compass, PenTool, Rocket, TestTube } from "lucide-react";
import { SectionHeading } from "../common/SectionHeading";

const STEPS = [
  {
    icon: Compass,
    step: "01",
    title: "Discover & align",
    desc: "We map goals, audience, and constraints into a sharp product narrative and success metrics.",
  },
  {
    icon: PenTool,
    step: "02",
    title: "Design in motion",
    desc: "Interfaces are prototyped with real transitions so the feel is validated before a line of code.",
  },
  {
    icon: TestTube,
    step: "03",
    title: "Build & refine",
    desc: "Componentized, tested, and performance-profiled — every interaction tuned to 60fps.",
  },
  {
    icon: Rocket,
    step: "04",
    title: "Launch & scale",
    desc: "Ship with confidence, then iterate with analytics-driven motion and layout experiments.",
  },
];

export function Timeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start center", "end center"] });
  const height = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="process" className="relative mx-auto max-w-4xl px-6 py-28">
      <SectionHeading
        eyebrow="Process"
        title="From idea to launch, in four moves"
        subtitle="A proven cadence that keeps craft high and timelines predictable."
      />

      <div ref={ref} className="relative mt-16 pl-8 sm:pl-0">
        {/* Track */}
        <div className="absolute left-8 top-0 h-full w-px bg-border sm:left-1/2 sm:-translate-x-1/2" />
        <motion.div
          style={{ height }}
          className="absolute left-8 top-0 w-px bg-gradient-to-b from-[#6ee7f9] via-[#7c3aed] to-[#4f46e5] sm:left-1/2 sm:-translate-x-1/2"
        />

        <div className="space-y-12">
          {STEPS.map((s, i) => (
            <motion.div
              key={s.step}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className={`relative flex items-start gap-6 sm:w-1/2 ${
                i % 2 === 0 ? "sm:pr-12 sm:text-right" : "sm:ml-auto sm:pl-12"
              }`}
            >
              {/* Node */}
              <span
                className={`absolute -left-8 top-1 grid size-8 place-items-center rounded-full border border-border glass text-[#6ee7f9] sm:left-auto ${
                  i % 2 === 0 ? "sm:-right-4" : "sm:-left-4"
                }`}
              >
                <s.icon className="size-4" />
              </span>

              <div className={`glass w-full rounded-2xl border border-border p-6 ${i % 2 === 0 ? "sm:text-right" : ""}`}>
                <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#6ee7f9]">
                  {s.step}
                </span>
                <h3 className="mt-2 text-xl">{s.title}</h3>
                <p className="mt-2 text-muted-foreground">{s.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
