import { motion } from "motion/react";
import { fadeUp, staggerContainer } from "../lib/motion";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
}

export function SectionHeading({ eyebrow, title, subtitle, align = "center" }: SectionHeadingProps) {
  return (
    <motion.div
      variants={staggerContainer(0.15)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      className={`flex flex-col gap-4 ${align === "center" ? "items-center text-center" : "items-start text-left"}`}
    >
      <motion.span
        variants={fadeUp}
        className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground"
      >
        <span className="size-1.5 rounded-full bg-[#6ee7f9]" />
        {eyebrow}
      </motion.span>
      <motion.h2 variants={fadeUp} className="max-w-3xl text-4xl sm:text-5xl">
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p variants={fadeUp} className="max-w-2xl text-lg text-muted-foreground">
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  );
}
