import { motion } from "motion/react";
import { Quote } from "lucide-react";
import { SectionHeading } from "../common/SectionHeading";

const TESTIMONIALS = [
  {
    quote:
      "Flow Motion collapsed our design-to-ship time in half. The motion defaults alone made our product feel a category ahead.",
    name: "Ava Chen",
    role: "VP Product, Orbit",
  },
  {
    quote:
      "The attention to easing and detail is unreal. Our activation rate jumped 34% after the redesign launched.",
    name: "Marcus Reid",
    role: "Founder, Kelvin",
  },
  {
    quote:
      "Finally a system where the animations are performant by default. No jank, even on low-end devices.",
    name: "Priya Nair",
    role: "Eng Lead, Northwind",
  },
  {
    quote:
      "It feels handcrafted. Every hover, every transition — our customers keep telling us the app is beautiful.",
    name: "Diego Santos",
    role: "Design Director, Lumen",
  },
  {
    quote:
      "We replaced three tools with Flow Motion and shipped our marketing site in a weekend. Genuinely delightful.",
    name: "Hannah Weber",
    role: "CMO, Fathom",
  },
];

function Card({ t }: { t: (typeof TESTIMONIALS)[number] }) {
  return (
    <figure className="glass w-[340px] shrink-0 rounded-3xl border border-border p-7">
      <Quote className="size-8 text-[#6ee7f9]/60" />
      <blockquote className="mt-4 text-muted-foreground">"{t.quote}"</blockquote>
      <figcaption className="mt-6 flex items-center gap-3">
        <span className="grid size-11 place-items-center rounded-full bg-gradient-to-br from-[#6ee7f9] to-[#7c3aed] text-black">
          {t.name.charAt(0)}
        </span>
        <div>
          <p className="text-foreground">{t.name}</p>
          <p className="text-sm text-muted-foreground">{t.role}</p>
        </div>
      </figcaption>
    </figure>
  );
}

export function Testimonials() {
  const row = [...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <section id="testimonials" className="relative overflow-hidden py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Voices"
          title="Loved by teams who sweat the details"
          subtitle="Thousands of product builders trust Flow Motion to make their work feel effortless."
        />
      </div>

      <div className="relative mt-16 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <motion.div
          className="flex gap-5"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        >
          {row.map((t, i) => (
            <Card key={i} t={t} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
