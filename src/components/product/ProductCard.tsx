import { motion } from "framer-motion";
import { Heart, Eye, ShoppingBag } from "lucide-react";
import { Link, useNavigate } from "@tanstack/react-router";
import type { Product } from "@/lib/data";
import { useShop } from "@/context/ShopContext";

const badgeColor: Record<NonNullable<Product["badge"]>, string> = {
  NEW: "bg-secondary text-white",
  SALE: "bg-destructive text-white",
  TRENDING: "bg-primary text-secondary",
  BESTSELLER: "bg-white text-secondary border border-secondary/20",
};

export default function ProductCard({ product }: { product: Product }) {
  const { addToWishlist } = useShop();
  const navigate = useNavigate();
  const discount = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : 0;

  return (
    <motion.div
      whileHover="hover"
      initial="rest"
      animate="rest"
      className="group relative flex flex-col"
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-muted shadow-card">
        <Link
          to="/product/$id"
          params={{ id: product.id }}
          aria-label={product.title}
          className="absolute inset-0 block"
        >
          <img
            src={product.image}
            alt={product.title}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </Link>

        {/* Badges */}
        <div className="absolute left-3 top-3 flex flex-col gap-2">
          {product.badge && (
            <span
              className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${badgeColor[product.badge]}`}
            >
              {product.badge}
            </span>
          )}
          {discount > 0 && (
            <span className="rounded-full bg-primary px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-secondary">
              -{discount}%
            </span>
          )}
        </div>

        {/* Order Now — top right, visible always */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            navigate({ to: "/product/$id", params: { id: product.id } });
          }}
          className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-primary px-3.5 py-2 text-[11px] font-bold uppercase tracking-wider text-secondary shadow-gold transition-transform hover:-translate-y-0.5"
        >
          <ShoppingBag className="h-3.5 w-3.5" />
          Order Now
        </button>

        {/* Hover actions (wishlist / quick view) on left bottom */}
        <motion.div
          variants={{ rest: { opacity: 0, y: 10 }, hover: { opacity: 1, y: 0 } }}
          transition={{ duration: 0.3 }}
          className="absolute bottom-3 right-3 flex gap-2"
        >
          <button
            aria-label="Add to wishlist"
            onClick={addToWishlist}
            className="grid h-9 w-9 place-items-center rounded-full bg-white text-secondary shadow-card transition-colors hover:bg-primary"
          >
            <Heart className="h-4 w-4" />
          </button>
          <Link
            to="/product/$id"
            params={{ id: product.id }}
            aria-label="Quick view"
            className="grid h-9 w-9 place-items-center rounded-full bg-white text-secondary shadow-card transition-colors hover:bg-primary"
          >
            <Eye className="h-4 w-4" />
          </Link>
        </motion.div>
      </div>

      <div className="mt-2 px-1">
        <p className="text-[10px] uppercase tracking-[0.2em] text-primary">
          {product.category}
        </p>
        <Link
          to="/product/$id"
          params={{ id: product.id }}
          className="mt-0.5 block text-sm font-medium text-secondary transition-colors hover:text-primary md:text-base"
        >
          <h3>{product.title}</h3>
        </Link>
        <div className="mt-1 flex items-baseline gap-2">
          <span className="font-display text-lg font-semibold text-secondary">
            ৳{product.price.toLocaleString()}
          </span>
          {product.oldPrice && (
            <span className="text-xs text-muted-foreground line-through">
              ৳{product.oldPrice.toLocaleString()}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
