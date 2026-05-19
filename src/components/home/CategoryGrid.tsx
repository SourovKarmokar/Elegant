import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { categories } from "@/lib/data";

export default function CategoryGrid() {
  return (
    <section className="py-6 md:py-8">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="mb-7 flex flex-col items-start justify-between gap-3 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.4em] text-primary">Shop By</p>
            <h2 className="font-display text-4xl text-secondary md:text-5xl">
              Curated Categories
            </h2>
          </div>
          <p className="max-w-sm text-sm text-muted-foreground">
            Eight worlds of craft — discover the silhouette that speaks to you.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
          {categories.map((c, i) => (
            <motion.a
              key={c.name}
              href={c.href}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: (i % 4) * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group relative aspect-[4/5] overflow-hidden rounded-3xl bg-muted shadow-card transition-shadow hover:shadow-luxury"
            >
              <img
                src={c.image}
                alt={c.name}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 via-secondary/25 to-transparent transition-opacity group-hover:from-secondary/95" />

              {/* Animated gold border reveal */}
              <span className="pointer-events-none absolute inset-3 rounded-2xl border border-primary/0 transition-all duration-500 group-hover:inset-2 group-hover:border-primary/60" />

              <div className="absolute inset-x-0 bottom-0 p-6 md:p-7">
                <p className="text-[10px] uppercase tracking-[0.35em] text-primary/90">
                  Collection {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-2 font-display text-2xl text-white md:text-3xl">{c.name}</h3>
                <div className="mt-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-primary opacity-0 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0 translate-y-2">
                  Explore
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
