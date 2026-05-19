import { motion, AnimatePresence } from "framer-motion";
import { Search, X } from "lucide-react";

export default function SearchModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] flex items-start justify-center bg-secondary/95 backdrop-blur-md"
          onClick={onClose}
        >
          <button
            aria-label="Close search"
            onClick={onClose}
            className="absolute right-6 top-6 rounded-full p-2 text-white hover:bg-white/10"
          >
            <X className="h-6 w-6" />
          </button>
          <motion.div
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -30, opacity: 0 }}
            transition={{ delay: 0.05 }}
            className="mt-32 w-full max-w-2xl px-6"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="mb-4 text-xs uppercase tracking-[0.3em] text-primary">Search</p>
            <div className="flex items-center gap-3 border-b border-white/30 pb-4">
              <Search className="h-6 w-6 text-white/60" />
              <input
                autoFocus
                placeholder="What are you looking for?"
                className="w-full bg-transparent font-display text-2xl text-white placeholder-white/40 outline-none md:text-4xl"
              />
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {["Eid Collection", "Panjabi", "Saree", "Couple Set", "Polo"].map((tag) => (
                <span
                  key={tag}
                  className="cursor-pointer rounded-full border border-white/20 px-4 py-1.5 text-xs text-white/70 transition-colors hover:border-primary hover:text-primary"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
