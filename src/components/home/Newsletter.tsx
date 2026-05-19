import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Sparkles } from "lucide-react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <section className="relative isolate overflow-hidden py-14 text-white md:py-20 ink-radial">
      {/* Decorative grain + light bloom */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.35]" style={{
        backgroundImage:
          "radial-gradient(circle at 20% 30%, rgba(255,204,0,0.18), transparent 45%), radial-gradient(circle at 80% 70%, rgba(255,204,0,0.12), transparent 50%)",
      }} />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[680px] w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[140px]" />

      {/* Thin gold rule */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto max-w-3xl px-6 text-center md:px-10"
      >
        <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-white/[0.04] px-4 py-1.5 text-[10px] uppercase tracking-[0.4em] text-primary backdrop-blur">
          <Sparkles className="h-3 w-3" />
          The Inner Circle
        </div>

        <h2 className="mt-2 font-display text-4xl leading-[1.05] text-balance md:text-6xl">
          Be first to the next <em className="text-primary">drop</em>
        </h2>
        <p className="mx-auto mt-5 max-w-lg text-sm text-white/70 md:text-base">
          Subscribe for early access to editorial drops, private previews, and an exclusive
          10% off your first order.
        </p>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSubmitted(true);
          }}
          className="relative mx-auto mt-10 flex max-w-md flex-col gap-3 sm:flex-row"
        >
          <div className="relative flex-1">
            <Mail className="pointer-events-none absolute left-5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              className="w-full rounded-full border border-white/15 bg-white/[0.04] py-4 pl-12 pr-5 text-sm text-white placeholder-white/40 outline-none backdrop-blur transition-colors focus:border-primary focus:bg-white/[0.07]"
            />
          </div>
          <button
            type="submit"
            className="relative inline-flex items-center justify-center rounded-full bg-gradient-gold px-8 py-4 text-sm font-semibold uppercase tracking-wider text-secondary transition-transform hover:scale-[1.03] gold-pulse"
          >
            {submitted ? "Subscribed ✓" : "Subscribe"}
          </button>
        </form>

        <p className="mt-5 text-[11px] uppercase tracking-[0.3em] text-white/40">
          No spam · Unsubscribe anytime
        </p>
      </motion.div>
    </section>
  );
}
