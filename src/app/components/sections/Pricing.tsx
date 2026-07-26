import { motion } from "motion/react";
import { Check } from "lucide-react";
import { useState } from "react";
import { SectionHeading } from "../common/SectionHeading";
import { MagneticButton } from "../common/MagneticButton";
import { fadeUp, staggerContainer } from "../lib/motion";

const PLANS = [
  {
    name: "Starter",
    monthly: 0,
    yearly: 0,
    tag: "For side projects",
    features: ["Up to 3 projects", "Core motion library", "Community support", "Light & dark themes"],
    featured: false,
  },
  {
    name: "Studio",
    monthly: 29,
    yearly: 290,
    tag: "For growing teams",
    features: [
      "Unlimited projects",
      "Full component suite",
      "Priority support",
      "Advanced animations",
      "Team collaboration",
    ],
    featured: true,
  },
  {
    name: "Enterprise",
    monthly: 99,
    yearly: 990,
    tag: "For organizations",
    features: [
      "Everything in Studio",
      "SSO & audit logs",
      "Dedicated manager",
      "Custom motion system",
      "99.9% uptime SLA",
    ],
    featured: false,
  },
];

export function Pricing() {
  const [yearly, setYearly] = useState(false);

  return (
    <section id="pricing" className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionHeading
        eyebrow="Pricing"
        title="Plans that scale with your ambition"
        subtitle="Start free, upgrade when you're ready. No hidden fees, cancel anytime."
      />

      <div className="mt-8 flex items-center justify-center gap-3">
        <span className={`text-sm ${!yearly ? "text-foreground" : "text-muted-foreground"}`}>Monthly</span>
        <button
          onClick={() => setYearly((y) => !y)}
          aria-label="Toggle billing period"
          className="relative h-7 w-12 rounded-full bg-secondary p-1"
        >
          <motion.span
            layout
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
            className={`block size-5 rounded-full bg-gradient-to-br from-[#6ee7f9] to-[#7c3aed] ${yearly ? "ml-5" : ""}`}
          />
        </button>
        <span className={`text-sm ${yearly ? "text-foreground" : "text-muted-foreground"}`}>
          Yearly <span className="text-[#6ee7f9]">-17%</span>
        </span>
      </div>

      <motion.div
        variants={staggerContainer(0.12)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-60px" }}
        className="mt-14 grid gap-6 lg:grid-cols-3"
      >
        {PLANS.map((p) => {
          const price = yearly ? p.yearly : p.monthly;
          return (
            <motion.div
              key={p.name}
              variants={fadeUp}
              whileHover={{ y: -10 }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className={`relative flex flex-col rounded-3xl border p-8 ${
                p.featured
                  ? "border-transparent bg-gradient-to-b from-[#7c3aed]/15 to-transparent shadow-[0_20px_70px_rgba(124,58,237,0.35)]"
                  : "border-border glass"
              }`}
            >
              {p.featured && (
                <>
                  <span className="absolute -inset-px -z-10 rounded-3xl bg-gradient-to-b from-[#6ee7f9] via-[#7c3aed] to-[#4f46e5] opacity-60 blur-[2px]" />
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-[#6ee7f9] to-[#7c3aed] px-3 py-1 text-xs text-black">
                    Most popular
                  </span>
                </>
              )}
              <p className="text-sm text-muted-foreground">{p.tag}</p>
              <h3 className="mt-1 text-2xl">{p.name}</h3>
              <div className="mt-5 flex items-end gap-1">
                <span className="text-5xl">${price}</span>
                <span className="mb-1.5 text-muted-foreground">/{yearly ? "yr" : "mo"}</span>
              </div>

              <ul className="mt-6 flex-1 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-sm">
                    <span className="grid size-5 place-items-center rounded-full bg-[#6ee7f9]/15 text-[#6ee7f9]">
                      <Check className="size-3" />
                    </span>
                    <span className="text-muted-foreground">{f}</span>
                  </li>
                ))}
              </ul>

              <MagneticButton
                className={`mt-8 w-full rounded-2xl px-6 py-3.5 text-center ${
                  p.featured
                    ? "bg-gradient-to-r from-[#6ee7f9] to-[#7c3aed] text-black shadow-[0_10px_40px_rgba(124,58,237,0.4)]"
                    : "border border-border text-foreground hover:bg-foreground/5"
                }`}
                strength={0.2}
              >
                {price === 0 ? "Get started free" : "Choose " + p.name}
              </MagneticButton>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
