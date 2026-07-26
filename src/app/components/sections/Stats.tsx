import { animate, motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { fadeUp, staggerContainer } from "../lib/motion";

interface Stat {
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
}

const STATS: Stat[] = [
  { label: "Projects shipped", value: 8400, suffix: "+" },
  { label: "Active users", value: 1.2, suffix: "M", decimals: 1 },
  { label: "Revenue generated", value: 340, prefix: "$", suffix: "M" },
  { label: "Enterprise clients", value: 620, suffix: "+" },
];

function Counter({ stat }: { stat: Stat }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, stat.value, {
      duration: 2,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(v),
    });
    return () => controls.stop();
  }, [inView, stat.value]);

  return (
    <span ref={ref}>
      {stat.prefix}
      {display.toFixed(stat.decimals ?? 0)}
      {stat.suffix}
    </span>
  );
}

export function Stats() {
  return (
    <section id="stats" className="relative mx-auto max-w-6xl px-6 py-20">
      <motion.div
        variants={staggerContainer(0.12)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-60px" }}
        className="grid grid-cols-2 gap-4 rounded-3xl border border-border glass p-8 sm:p-12 lg:grid-cols-4"
      >
        {STATS.map((s) => (
          <motion.div key={s.label} variants={fadeUp} className="text-center">
            <p className="text-4xl text-gradient sm:text-5xl">
              <Counter stat={s} />
            </p>
            <p className="mt-2 text-sm text-muted-foreground">{s.label}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
