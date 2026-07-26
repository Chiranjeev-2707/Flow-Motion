import { AnimatePresence, motion } from "motion/react";
import { Check, Loader2, Send } from "lucide-react";
import { useState } from "react";
import { SectionHeading } from "../common/SectionHeading";

interface FormState {
  name: string;
  email: string;
  message: string;
}

type Errors = Partial<Record<keyof FormState, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact() {
  const [form, setForm] = useState<FormState>({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const validate = (): boolean => {
    const next: Errors = {};
    if (!form.name.trim()) next.name = "Please enter your name";
    if (!form.email.trim()) next.email = "Please enter your email";
    else if (!EMAIL_RE.test(form.email)) next.email = "Enter a valid email address";
    if (!form.message.trim()) next.message = "Tell us a little about your project";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const update = (key: keyof FormState, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("sending");
    // Simulated submission — swap for a real endpoint when wiring a backend.
    setTimeout(() => {
      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
      setTimeout(() => setStatus("idle"), 3200);
    }, 1400);
  };

  const field = (key: keyof FormState, label: string, type = "text", area = false) => (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={key} className="text-sm text-muted-foreground">
        {label}
      </label>
      {area ? (
        <textarea
          id={key}
          rows={4}
          value={form[key]}
          onChange={(e) => update(key, e.target.value)}
          className="resize-none rounded-2xl border border-border bg-[var(--input-background)] px-4 py-3 text-foreground outline-none transition-colors focus:border-[#6ee7f9] focus:ring-2 focus:ring-[#6ee7f9]/30"
        />
      ) : (
        <input
          id={key}
          type={type}
          value={form[key]}
          onChange={(e) => update(key, e.target.value)}
          className="rounded-2xl border border-border bg-[var(--input-background)] px-4 py-3 text-foreground outline-none transition-colors focus:border-[#6ee7f9] focus:ring-2 focus:ring-[#6ee7f9]/30"
        />
      )}
      <AnimatePresence>
        {errors[key] && (
          <motion.span
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="text-sm text-[#f43f5e]"
          >
            {errors[key]}
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );

  return (
    <section id="contact" className="relative mx-auto max-w-3xl px-6 py-28">
      <SectionHeading
        eyebrow="Contact"
        title="Let's build something remarkable"
        subtitle="Tell us about your project and we'll get back within one business day."
      />

      <motion.form
        onSubmit={submit}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="glass mt-14 flex flex-col gap-5 rounded-3xl border border-border p-8"
        noValidate
      >
        <div className="grid gap-5 sm:grid-cols-2">
          {field("name", "Name")}
          {field("email", "Email", "email")}
        </div>
        {field("message", "Project details", "text", true)}

        <button
          type="submit"
          disabled={status !== "idle"}
          className="group relative mt-2 flex items-center justify-center gap-2 overflow-hidden rounded-2xl bg-gradient-to-r from-[#6ee7f9] to-[#7c3aed] px-6 py-4 text-black shadow-[0_10px_40px_rgba(124,58,237,0.4)] transition-shadow hover:shadow-[0_14px_60px_rgba(124,58,237,0.6)] disabled:opacity-90"
        >
          <AnimatePresence mode="wait" initial={false}>
            {status === "idle" && (
              <motion.span
                key="idle"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="flex items-center gap-2"
              >
                Send message <Send className="size-4 transition-transform group-hover:translate-x-1" />
              </motion.span>
            )}
            {status === "sending" && (
              <motion.span
                key="sending"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-2"
              >
                <Loader2 className="size-4 animate-spin" /> Sending…
              </motion.span>
            )}
            {status === "sent" && (
              <motion.span
                key="sent"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-2"
              >
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 400, damping: 15 }}
                >
                  <Check className="size-4" />
                </motion.span>
                Message sent!
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </motion.form>
    </section>
  );
}
