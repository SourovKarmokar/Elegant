import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { promoBanners } from "@/lib/data";

function PromoBanner({ banner, index }: { banner: typeof promoBanners[number]; index: number }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.08, 1.02, 1.08]);

  const reversed = index % 2 !== 0;

  return (
    <motion.a
      ref={ref}
      href={banner.href}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="group relative block aspect-[21/9] overflow-hidden rounded-3xl shadow-luxury md:aspect-[3/1]"
    >
      <motion.img
        src={banner.image}
        alt={banner.title}
        loading="lazy"
        style={{ y, scale }}
        className="absolute inset-0 h-[120%] w-full object-cover"
      />
      <div
        className={`absolute inset-0 ${
          reversed
            ? "bg-gradient-to-l from-secondary/90 via-secondary/45 to-transparent"
            : "bg-gradient-to-r from-secondary/90 via-secondary/45 to-transparent"
        }`}
      />
      {/* Subtle vignette */}
      <div className="absolute inset-0 bg-gradient-to-t from-secondary/60 via-transparent to-transparent" />

      <div
        className={`absolute inset-0 flex items-center p-8 md:p-16 ${
          reversed ? "justify-end text-right" : "justify-start"
        }`}
      >
        <div className="max-w-md text-white">
          <p className="mb-3 text-[10px] uppercase tracking-[0.5em] text-primary">
            {banner.eyebrow}
          </p>
          <h3 className="font-display text-4xl leading-[1.05] md:text-6xl">
            {banner.title}
          </h3>
          <p className="mt-5 text-sm text-white/80 md:text-base">{banner.subtitle}</p>
          <span
            className={`mt-8 inline-flex items-center gap-3 rounded-full border border-primary/50 bg-primary/10 px-6 py-3 text-xs font-semibold uppercase tracking-[0.25em] text-primary backdrop-blur transition-all group-hover:bg-primary group-hover:text-secondary group-hover:shadow-[0_18px_50px_-10px_rgba(255,204,0,0.6)] ${
              reversed ? "flex-row-reverse" : ""
            }`}
          >
            {banner.cta}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </motion.a>
  );
}

export default function PromoBanners() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-[1400px] space-y-8 px-6 md:px-10">
        {promoBanners.map((b, i) => (
          <PromoBanner key={b.title} banner={b} index={i} />
        ))}
      </div>
    </section>
  );
}
