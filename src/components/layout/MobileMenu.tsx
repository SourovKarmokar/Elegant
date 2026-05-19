import { Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { navLinks } from "@/lib/data";

export default function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/50"
            onClick={onClose}
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed right-0 top-0 z-[70] h-full w-[85%] max-w-sm bg-white text-secondary"
          >
            <div className="flex items-center justify-between border-b border-border p-5">
              <Link to="/" onClick={onClose} className="font-display text-2xl font-semibold">
                Ele<span className="text-primary">g</span>ant
              </Link>
              <button aria-label="Close" onClick={onClose} className="p-2 text-secondary">
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex flex-col p-2">
              {navLinks.map((l) => (
                <Link
                  key={l.name}
                  to={l.href}
                  onClick={onClose}
                  className="border-b border-border px-4 py-4 text-base font-medium uppercase tracking-wider text-secondary transition-colors hover:bg-muted hover:text-primary"
                  activeProps={{ className: "text-primary" }}
                >
                  {l.name}
                </Link>
              ))}
            </nav>
            <div className="p-6">
              <Link
                to="/cart"
                onClick={onClose}
                className="block w-full rounded-full bg-primary py-3 text-center text-sm font-semibold uppercase tracking-wider text-secondary shadow-gold transition-transform hover:-translate-y-0.5"
              >
                Go to Cart
              </Link>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
