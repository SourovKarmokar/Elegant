import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { newArrivals } from "@/lib/data";
import ProductCard from "@/components/product/ProductCard";

export default function NewArrivals() {
  const ref = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  const scroll = (dir: 1 | -1) => {
    ref.current?.scrollBy({ left: dir * 360, behavior: "smooth" });
  };

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const id = setInterval(() => {
      if (paused) return;
      const maxScroll = el.scrollWidth - el.clientWidth;
      if (el.scrollLeft >= maxScroll - 4) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        el.scrollBy({ left: 320, behavior: "smooth" });
      }
    }, 2800);
    return () => clearInterval(id);
  }, [paused]);

  return (
    <section className="bg-background py-6 md:py-8">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-7 flex items-end justify-between gap-3"
        >
          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.4em] text-primary">Just Dropped</p>
            <h2 className="font-display text-4xl text-secondary md:text-5xl">
              New Arrivals
            </h2>
          </div>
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
        </motion.div>
      </div>

      <div
        ref={ref}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={() => setPaused(true)}
        onTouchEnd={() => setPaused(false)}
        className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-6 md:gap-7 md:px-10"
      >
        {newArrivals.map((p) => (
          <div
            key={p.id}
            className="w-[75%] flex-shrink-0 snap-start sm:w-[45%] md:w-[32%] lg:w-[23%]"
          >
            <ProductCard product={p} />
          </div>
        ))}
        <div className="w-2 flex-shrink-0" />
      </div>
    </section>
  );
}
