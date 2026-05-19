import { useRef } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { featuredProducts } from "@/lib/data";
import ProductCard from "@/components/product/ProductCard";

export default function FeaturedProducts() {
  const ref = useRef<HTMLDivElement>(null);
  const scroll = (dir: 1 | -1) => {
    ref.current?.scrollBy({ left: dir * 360, behavior: "smooth" });
  };

  return (
    <section className="bg-muted py-6 md:py-8">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-7 flex flex-col items-start justify-between gap-3 md:flex-row md:items-end"
        >
          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.4em] text-primary">Editor's Pick</p>
            <h2 className="font-display text-4xl text-secondary md:text-5xl">
              Featured Collection
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="/collection"
              className="text-sm font-semibold uppercase tracking-wider text-secondary gold-underline"
            >
              View All →
            </a>
            <div className="hidden gap-2 md:flex">
              <button
                aria-label="Scroll left"
                onClick={() => scroll(-1)}
                className="grid h-11 w-11 place-items-center rounded-full border border-secondary/20 text-secondary transition-all hover:border-primary hover:bg-primary"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                aria-label="Scroll right"
                onClick={() => scroll(1)}
                className="grid h-11 w-11 place-items-center rounded-full border border-secondary/20 text-secondary transition-all hover:border-primary hover:bg-primary"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div
          ref={ref}
          className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth md:gap-7"
        >
          {featuredProducts.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="w-[75%] flex-shrink-0 snap-start sm:w-[45%] md:w-[32%] lg:w-[23%]"
            >
              <ProductCard product={p} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
