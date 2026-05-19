import { motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import samayra from "@/assets/styled-samayra.png";
import rawshan from "@/assets/styled-rawshan.png";
import fahrin from "@/assets/styled-fahrin.png";
import farzana from "@/assets/styled-farzana.png";
import manjita from "@/assets/styled-manjita.png";
import sadia from "@/assets/styled-sadia.png";
import ashfionadi from "@/assets/styled-ashfionadi.png";
import sunehra from "@/assets/styled-sunehra.png";
import diary1 from "@/assets/diary-1.jpg";
import diary2 from "@/assets/diary-2.jpg";
import diary3 from "@/assets/diary-3.jpg";
import diary4 from "@/assets/diary-4.jpg";
import diary5 from "@/assets/diary-5.jpg";
import diary6 from "@/assets/diary-6.jpg";

const items = [
  { name: "SAMAYRA AFREEN", product: "SAMAYRA", img: samayra },
  { name: "RAWSHAN", product: "RAWSHAN", img: rawshan },
  { name: "FAHRIN FAIZA", product: "NURAY 2PC", img: fahrin },
  { name: "FARZANA AKTER", product: "FARZANA", img: farzana },
  { name: "MANJITA ROY", product: "MANJITA", img: manjita },
  { name: "SADIA ISLAM", product: "SADIA", img: sadia },
  { name: "ASHFIONADI", product: "ASHFIONADI", img: ashfionadi },
  { name: "SUNEHRA TASNIM", product: "SUNEHRA", img: sunehra },
  { name: "NUSRAT JAHAN", product: "AALIA", img: diary1 },
  { name: "TASNIA RAHMAN", product: "ZARIN", img: diary2 },
  { name: "MAISHA AHMED", product: "REENA", img: diary3 },
  { name: "RAFIA HOSSAIN", product: "MEHER", img: diary4 },
  { name: "TANIA AKTER", product: "NOOR", img: diary5 },
  { name: "SHAILA KHAN", product: "AYESHA", img: diary6 },
];

export default function StyledByYou() {
  // Duplicate for seamless loop
  const loop = [...items, ...items];

  return (
    <section className="bg-background py-10 md:py-14">
      <div className="mx-auto max-w-[1500px] px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 flex items-center justify-center gap-4 md:gap-8"
        >
          <span className="hidden h-px flex-1 max-w-[260px] bg-border md:block" />
          <h2 className="font-display text-5xl italic text-secondary md:text-7xl">
            St<span className="text-primary">y</span>led
          </h2>
          <span className="hidden h-px flex-1 max-w-[260px] bg-border md:block" />
        </motion.div>
        <p className="-mt-8 mb-10 text-center font-display text-2xl text-secondary md:text-3xl">
          by you
        </p>
      </div>

      <div
        className="group relative overflow-hidden"
        style={{
          maskImage:
            "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
        }}
      >
        <div className="flex w-max animate-styled-marquee gap-4 md:gap-6 group-hover:[animation-play-state:paused]">
          {loop.map((it, i) => (
            <div
              key={`${it.name}-${i}`}
              className="group/card w-[220px] flex-none sm:w-[260px] md:w-[300px]"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-muted">
                <img
                  src={it.img}
                  alt={it.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover/card:scale-105"
                />
                <button
                  type="button"
                  aria-label={`Shop ${it.product}`}
                  className="absolute right-3 top-3 inline-flex items-center justify-center rounded-full bg-background/95 p-2 text-secondary shadow-card transition hover:bg-primary hover:text-primary-foreground"
                >
                  <ShoppingBag className="h-4 w-4" />
                </button>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 to-transparent p-4">
                  <p className="text-center text-xs font-medium uppercase tracking-[0.25em] text-white">
                    {it.name}
                  </p>
                </div>
              </div>
              <div className="mt-4 text-center">
                <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                  Wearing our
                </p>
                <p className="mt-1 font-display text-lg text-secondary md:text-xl">
                  {it.product}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
