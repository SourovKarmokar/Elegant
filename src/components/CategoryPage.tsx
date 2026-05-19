import { motion } from "framer-motion";
import { Link, useSearch } from "@tanstack/react-router";
import ProductCard from "@/components/product/ProductCard";
import { featuredProducts, newArrivals, megaMenus } from "@/lib/data";

type Props = {
  eyebrow: string;
  title: string;
  description: string;
};

export default function CategoryPage({ eyebrow, title, description }: Props) {
  const search = useSearch({ strict: false }) as { sub?: string };
  const sub = search?.sub?.trim() || "";

  const all = [...featuredProducts, ...newArrivals];
  const categoryMatch = all.filter(
    (p) => p.category.toLowerCase() === title.toLowerCase()
  );
  const base = categoryMatch.length ? categoryMatch : all;
  const products = sub
    ? base.filter((p) => p.title.toLowerCase().includes(sub.toLowerCase()))
    : base;

  const menu = megaMenus[title];
  const subItems = menu ? menu.groups.flatMap((g) => g.items) : [];

  return (
    <>
      <section className="bg-secondary pb-12 pt-28 text-white md:pb-16 md:pt-36">
        <div className="mx-auto max-w-[1400px] px-6 text-center md:px-10">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xs uppercase tracking-[0.4em] text-primary"
          >
            {eyebrow}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="mt-3 font-display text-5xl md:text-7xl"
          >
            {title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.15 }}
            className="mx-auto mt-4 max-w-xl text-sm text-white/70 md:text-base"
          >
            {description}
          </motion.p>
        </div>
      </section>

      {subItems.length > 0 && (
        <section className="sticky top-14 z-30 border-b border-border bg-white md:top-16">
          <div className="mx-auto max-w-[1400px] px-4 md:px-10">
            <div className="no-scrollbar flex gap-2 overflow-x-auto py-3">
              <Link
                to={"/" + title.toLowerCase()}
                search={{}}
                className={`shrink-0 rounded-full border px-4 py-1.5 text-xs font-medium uppercase tracking-wide transition ${
                  !sub
                    ? "border-primary bg-primary text-secondary"
                    : "border-border text-secondary hover:border-primary hover:text-primary"
                }`}
              >
                All
              </Link>
              {subItems.map((item) => (
                <Link
                  key={item}
                  to={"/" + title.toLowerCase()}
                  search={{ sub: item }}
                  className={`shrink-0 rounded-full border px-4 py-1.5 text-xs font-medium uppercase tracking-wide transition ${
                    sub === item
                      ? "border-primary bg-primary text-secondary"
                      : "border-border text-secondary hover:border-primary hover:text-primary"
                  }`}
                >
                  {item}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="bg-background py-10 md:py-16">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          {products.length === 0 ? (
            <p className="py-20 text-center text-sm text-muted-foreground">
              No products found in {sub || title}.
            </p>
          ) : (
            <div className="grid grid-cols-2 gap-5 md:gap-7 lg:grid-cols-4">
              {products.map((p, i) => (
                <motion.div
                  key={p.id + i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.4, delay: (i % 4) * 0.06 }}
                >
                  <ProductCard product={p} />
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
