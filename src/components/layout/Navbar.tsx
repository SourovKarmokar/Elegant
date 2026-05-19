import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Heart, ShoppingBag, User, Menu } from "lucide-react";
import { navLinks, megaMenus } from "@/lib/data";
import { useShop } from "@/context/ShopContext";
import MobileMenu from "./MobileMenu";
import SearchModal from "./SearchModal";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [announceH, setAnnounceH] = useState(32);
  const announceRef = useRef<HTMLDivElement>(null);
  const { cartCount, wishlistCount } = useShop();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const measure = () => {
      if (announceRef.current) setAnnounceH(announceRef.current.offsetHeight);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  return (
    <>
      <motion.div
        ref={announceRef}
        initial={false}
        animate={{ y: scrolled ? -announceH : 0, opacity: scrolled ? 0 : 1 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="fixed inset-x-0 top-0 z-[60] bg-secondary text-primary"
      >
        <div className="mx-auto max-w-[1400px] px-4 py-1.5 text-center text-[11px] font-medium tracking-wide md:text-xs">
          Eid Shopping Reward! Shop BDT 10,000 &amp; Win a BDT 1,000 GV Now! T&amp;C
        </div>
      </motion.div>

      <motion.header
        initial={false}
        animate={{
          top: scrolled ? 0 : announceH,
          boxShadow: scrolled
            ? "0 6px 18px -10px rgba(0,0,0,0.18)"
            : "0 1px 0 rgba(0,0,0,0.04)",
        }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="fixed inset-x-0 z-50 bg-white text-secondary"
        onMouseLeave={() => setHovered(null)}
      >
        <div className="mx-auto flex h-14 max-w-[1400px] items-center justify-between gap-4 px-4 md:h-16 md:px-8">
          {/* Logo (small) */}
          <Link
            to="/"
            onClick={() => {
              if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="flex items-center gap-1 shrink-0"
            aria-label="Elegant home"
          >
            <span className="font-display text-xl font-semibold tracking-tight md:text-2xl">
              Ele<span className="text-primary">g</span>ant
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden flex-1 items-center justify-center gap-6 lg:flex xl:gap-8">
            {navLinks.map((l) => (
              <div
                key={l.name}
                onMouseEnter={() => setHovered(l.name)}
                className="py-5"
              >
                <Link
                  to={l.href}
                  onClick={() => setHovered(null)}
                  className="text-[13px] font-medium uppercase tracking-wide text-secondary transition-colors hover:text-primary"
                  activeProps={{ className: "text-primary" }}
                >
                  {l.name}
                </Link>
              </div>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-0.5 md:gap-1.5">
            <button
              aria-label="Search"
              onClick={() => setSearchOpen(true)}
              className="rounded-full p-2 text-secondary transition-colors hover:bg-muted hover:text-primary"
            >
              <Search className="h-[18px] w-[18px]" />
            </button>
            <button
              aria-label="Wishlist"
              className="relative hidden rounded-full p-2 text-secondary transition-colors hover:bg-muted hover:text-primary md:inline-flex"
            >
              <Heart className="h-[18px] w-[18px]" />
              {wishlistCount > 0 && (
                <span className="absolute right-0 top-0 grid h-4 w-4 place-items-center rounded-full bg-primary text-[10px] font-bold text-secondary">
                  {wishlistCount}
                </span>
              )}
            </button>
            <Link
              to="/cart"
              aria-label="Cart"
              className="relative rounded-full p-2 text-secondary transition-colors hover:bg-muted hover:text-primary"
            >
              <ShoppingBag className="h-[18px] w-[18px]" />
              {cartCount > 0 && (
                <span className="absolute right-0 top-0 grid h-4 w-4 place-items-center rounded-full bg-primary text-[10px] font-bold text-secondary">
                  {cartCount}
                </span>
              )}
            </Link>
            <button
              aria-label="Account"
              className="hidden rounded-full p-2 text-secondary transition-colors hover:bg-muted hover:text-primary md:inline-flex"
            >
              <User className="h-[18px] w-[18px]" />
            </button>
            <button
              aria-label="Menu"
              onClick={() => setMobileOpen(true)}
              className="rounded-full p-2 text-secondary hover:bg-muted lg:hidden"
            >
              <Menu className="h-[18px] w-[18px]" />
            </button>
          </div>
        </div>

        {/* Mega menu */}
        <AnimatePresence>
          {hovered && megaMenus[hovered] && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-x-0 top-full hidden border-t border-border bg-white text-secondary shadow-lg lg:block"
            >
              <div className="mx-auto grid max-w-[1400px] grid-cols-12 gap-6 px-8 py-6">
                <div className="col-span-2">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-lg">
                    <img
                      src={megaMenus[hovered].image}
                      alt={hovered}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                </div>
                <div className="col-span-10 grid grid-cols-3 gap-8">
                  {megaMenus[hovered].groups.map((g) => (
                    <div key={g.title}>
                      <h4 className="mb-3 text-sm font-bold uppercase tracking-wide text-secondary">
                        {g.title}
                      </h4>
                      <ul className="space-y-2">
                        {g.items.map((item) => (
                          <li key={item}>
                            <Link
                              to={hovered === "Men" ? "/men" : hovered === "Women" ? "/women" : "/kids"}
                              search={{ sub: item }}
                              onClick={() => setHovered(null)}
                              className="text-sm text-secondary/75 transition-colors hover:text-primary"
                            >
                              {item}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
