import { motion } from "framer-motion";
import diary1 from "@/assets/diary-1.jpg";
import diary2 from "@/assets/diary-2.jpg";
import diary3 from "@/assets/diary-3.jpg";
import diary4 from "@/assets/diary-4.jpg";
import diary5 from "@/assets/diary-5.jpg";
import diary6 from "@/assets/diary-6.jpg";
import heroFamily from "@/assets/hero-family.jpg";
import heroSalwar from "@/assets/hero-salwar.jpg";

import heroPanjabi from "@/assets/hero-panjabi.jpg";
import heroSabila from "@/assets/hero-sabila.jpg";

type Cell =
  | { type: "img"; src: string; alt: string; cls: string }
  | { type: "tile"; small: string; big: string; cls: string; align?: "tl" | "bl"; bg?: string };

const cells: Cell[] = [
  {
    type: "img",
    src: heroPanjabi,
    alt: "Men in panjabi",
    cls: "md:col-span-3 md:row-span-1 aspect-[4/3] md:aspect-auto md:min-h-[220px]",
  },
  {
    type: "img",
    src: diary1,
    alt: "Customer in yellow",
    cls: "md:col-span-4 aspect-[4/3] md:aspect-auto md:min-h-[220px]",
  },
  {
    type: "img",
    src: diary2,
    alt: "Customer panjabi",
    cls: "md:col-span-5 aspect-[4/3] md:aspect-auto md:min-h-[220px]",
  },
  {
    type: "img",
    src: heroFamily,
    alt: "Family wearing the collection",
    cls: "md:col-span-7 aspect-[16/9] md:aspect-auto md:min-h-[260px]",
  },
  {
    type: "img",
    src: diary3,
    alt: "Customer salwar",
    cls: "md:col-span-5 aspect-[4/3] md:aspect-auto md:min-h-[260px]",
  },
  {
    type: "img",
    src: diary4,
    alt: "Customer saree",
    cls: "md:col-span-4 aspect-[3/4] md:aspect-auto md:min-h-[280px]",
  },
  {
    type: "img",
    src: diary5,
    alt: "Customer black saree",
    cls: "md:col-span-4 aspect-[4/3] md:aspect-auto md:min-h-[280px]",
  },
  {
    type: "img",
    src: heroSalwar,
    alt: "Elegant salwar",
    cls: "md:col-span-4 aspect-[4/3] md:aspect-auto md:min-h-[280px]",
  },
  {
    type: "img",
    src: heroSabila,
    alt: "Sabila collection",
    cls: "md:col-span-4 aspect-[4/3] md:aspect-auto md:min-h-[240px]",
  },
  {
    type: "img",
    src: heroFamily,
    alt: "Family collection",
    cls: "md:col-span-4 aspect-[4/3] md:aspect-auto md:min-h-[240px]",
  },
  {
    type: "img",
    src: diary6,
    alt: "Couple wearing the collection",
    cls: "md:col-span-4 aspect-[4/3] md:aspect-auto md:min-h-[240px]",
  },
];


export default function CustomerDiaries() {
  return (
    <section className="bg-muted py-10 md:py-14">
      <div className="mx-auto max-w-[1500px] px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 flex flex-col items-end text-right md:mb-14"
        >
          <h2 className="font-display text-5xl leading-none text-primary md:text-7xl">
            Customers
          </h2>
          <p className="mt-2 font-display italic text-2xl text-primary/80 md:text-4xl">
            Diaries
          </p>
        </motion.div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-12 md:gap-4">
          {cells.map((c, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: (i % 4) * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className={`col-span-2 overflow-hidden rounded-md ${c.cls}`}
            >
              {c.type === "img" ? (
                <div className="group h-full w-full overflow-hidden">
                  <img
                    src={c.src}
                    alt={c.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              ) : (
                <div
                  className={`relative flex h-full w-full flex-col overflow-hidden bg-primary p-6 text-primary-foreground md:p-10 ${
                    c.align === "tl" ? "justify-start" : "justify-end"
                  }`}
                >
                  {c.bg && (
                    <>
                      <img
                        src={c.bg}
                        alt=""
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                      <div className="absolute inset-0 bg-primary/70 mix-blend-multiply" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                    </>
                  )}
                  <p className="relative text-sm uppercase tracking-[0.2em] opacity-90">
                    {c.small}
                  </p>
                  <p className="relative font-display text-3xl leading-tight md:text-5xl">
                    {c.big}
                  </p>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
