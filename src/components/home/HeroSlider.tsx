import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { heroSlides } from "@/lib/data";

export default function HeroSlider() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const [selected, setSelected] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [mounted, setMounted] = useState(false);

  /* Detect viewport after mount to avoid SSR mismatch */
  useEffect(() => {
    setMounted(true);
    const check = () => setIsMobile(window.innerWidth < 1024);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  /* Auto-play on mobile/tablet */
  useEffect(() => {
    if (!isMobile) return;
    const timer = setInterval(() => {
      setSelected((prev) => (prev + 1) % heroSlides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isMobile]);

  /* Desktop scroll-driven slide switching */
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  useEffect(() => {
    if (isMobile) return;
    const unsubscribe = scrollYProgress.on("change", (latest) => {
      const nextIndex = Math.min(
        heroSlides.length - 1,
        Math.floor(latest * heroSlides.length)
      );
      setSelected((current) => (current === nextIndex ? current : nextIndex));
    });
    return unsubscribe;
  }, [scrollYProgress, isMobile]);

  const scrollTo = useCallback((index: number) => {
    if (!sectionRef.current || typeof window === "undefined" || isMobile) return;
    const bounds = sectionRef.current.getBoundingClientRect();
    const sectionTop = window.scrollY + bounds.top;
    const segmentHeight = sectionRef.current.offsetHeight / heroSlides.length;
    window.scrollTo({
      top: sectionTop + segmentHeight * index + 1,
      behavior: "smooth",
    });
  }, [isMobile]);

  /* SSR-safe fallback: render desktop structure so hydration matches */
  if (!mounted) {
    return (
      <section
        ref={sectionRef}
        className="relative w-full bg-secondary"
        style={{ height: `${heroSlides.length * 100}vh` }}
      >
        <div className="sticky top-0 h-screen overflow-hidden">
          <div className="relative h-full">
            {heroSlides.map((s, i) => (
              <motion.div
                key={s.title}
                initial={false}
                animate={
                  shouldReduceMotion
                    ? { opacity: selected === i ? 1 : 0 }
                    : {
                        opacity: selected === i ? 1 : 0,
                        y: selected === i ? "0%" : "14%",
                        scale: selected === i ? 1 : 1.04,
                      }
                }
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
                style={{ zIndex: selected === i ? heroSlides.length + 1 : heroSlides.length - i }}
              >
                <motion.img
                  src={s.image}
                  alt={s.title}
                  animate={shouldReduceMotion ? { scale: 1 } : { scale: selected === i ? 1.06 : 1 }}
                  transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 h-full w-full object-cover object-center"
                  {...(i === 0 ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/40 via-transparent to-transparent" />
              </motion.div>
            ))}
          </div>
          <div className="pointer-events-auto absolute bottom-6 left-1/2 flex -translate-x-1/2 gap-2 lg:hidden">
            {heroSlides.map((_, i) => (
              <button
                key={i}
                aria-label={`Slide ${i + 1}`}
                onClick={() => scrollTo(i)}
                className={`h-1.5 rounded-full transition-all ${
                  selected === i ? "w-8 bg-primary" : "w-4 bg-secondary-foreground/40"
                }`}
              />
            ))}
          </div>
        </div>
      </section>
    );
  }

  /* Mobile / Tablet: auto-playing carousel */
  if (isMobile) {
    return (
      <section ref={sectionRef} className="relative w-full bg-secondary pt-14">
        <div className="relative aspect-[3/4] overflow-hidden sm:aspect-[4/5]">
          <AnimatePresence mode="wait">
            <motion.div
              key={selected}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="absolute inset-0"
            >
              <img
                src={heroSlides[selected].image}
                alt={heroSlides[selected].title}
                className="h-full w-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/70 via-secondary/20 to-transparent" />

              {/* Text overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                <h2 className="font-display text-2xl font-semibold text-white sm:text-3xl">
                  {heroSlides[selected].title}
                </h2>
                {heroSlides[selected].cta && (
                  <Link
                    to={heroSlides[selected].href}
                    className="mt-4 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold uppercase tracking-wider text-secondary"
                  >
                    {heroSlides[selected].cta}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                )}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Dots */}
          <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
            {heroSlides.map((_, i) => (
              <button
                key={i}
                aria-label={`Slide ${i + 1}`}
                onClick={() => setSelected(i)}
                className={`h-1.5 rounded-full transition-all ${
                  selected === i ? "w-8 bg-primary" : "w-4 bg-white/50"
                }`}
              />
            ))}
          </div>
        </div>
      </section>
    );
  }

  /* Desktop: scroll-driven sticky hero */
  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-secondary"
      style={{ height: `${heroSlides.length * 100}vh` }}
    >
      <div className="sticky top-0 h-screen overflow-hidden">
        <div className="relative h-full">
          {heroSlides.map((s, i) => (
            <motion.div
              key={s.title}
              initial={false}
              animate={
                shouldReduceMotion
                  ? { opacity: selected === i ? 1 : 0 }
                  : {
                      opacity: selected === i ? 1 : 0,
                      y: selected === i ? "0%" : "14%",
                      scale: selected === i ? 1 : 1.04,
                    }
              }
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
              style={{ zIndex: selected === i ? heroSlides.length + 1 : heroSlides.length - i }}
            >
              <motion.img
                src={s.image}
                alt={s.title}
                animate={shouldReduceMotion ? { scale: 1 } : { scale: selected === i ? 1.06 : 1 }}
                transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 h-full w-full object-cover object-center"
                {...(i === 0 ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/40 via-transparent to-transparent" />
            </motion.div>
          ))}
        </div>

        <div className="pointer-events-none absolute inset-0 hidden items-center lg:flex">
          <div className="mx-auto grid h-full w-full max-w-[1400px] grid-cols-[minmax(0,1fr)_auto] gap-8 px-10 py-10">
            <div />
            <div className="pointer-events-auto flex items-center justify-end">
              <div className="flex items-center gap-5">
                <div className="text-right text-secondary-foreground/70">
                  <p className="text-3xl font-light tabular-nums text-secondary-foreground">
                    {String(selected + 1).padStart(2, "0")}
                  </p>
                  <p className="mt-1 text-xs uppercase tracking-[0.3em]">
                    {String(heroSlides.length).padStart(2, "0")}
                  </p>
                </div>
                <div className="flex flex-col gap-3">
                  {heroSlides.map((_, i) => (
                    <button
                      key={i}
                      aria-label={`Slide ${i + 1}`}
                      onClick={() => scrollTo(i)}
                      className={`w-1.5 rounded-full transition-all ${
                        selected === i
                          ? "h-12 bg-primary"
                          : "h-5 bg-secondary-foreground/35 hover:bg-secondary-foreground/70"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="pointer-events-auto absolute bottom-6 left-1/2 flex -translate-x-1/2 gap-2 lg:hidden">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              aria-label={`Slide ${i + 1}`}
              onClick={() => scrollTo(i)}
              className={`h-1.5 rounded-full transition-all ${
                selected === i ? "w-8 bg-primary" : "w-4 bg-secondary-foreground/40"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
