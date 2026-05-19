import { createFileRoute, Link, useNavigate, useParams } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ShieldCheck, Truck, RotateCcw, ShoppingBag, Check } from "lucide-react";
import { getProductById, newArrivals } from "@/lib/data";
import { useShop } from "@/context/ShopContext";
import ProductCard from "@/components/product/ProductCard";

export const Route = createFileRoute("/product/$id")({
  component: ProductPage,
  head: ({ params }) => {
    const product = getProductById(params.id);
    const title = product ? `${product.title} — Elegant` : "Product — Elegant";
    const description = product
      ? `${product.title} from our ${product.category} collection. ৳${product.price.toLocaleString()}.`
      : "Discover our luxury fashion.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="grid min-h-screen place-items-center bg-background text-secondary">
      <div className="text-center">
        <h1 className="font-display text-4xl">Product Not Found</h1>
        <Link to="/" className="mt-6 inline-block text-primary hover:underline">
          ← Back to home
        </Link>
      </div>
    </div>
  ),
});

function ProductPage() {
  const { id } = useParams({ from: "/product/$id" });
  const navigate = useNavigate();
  const { addToCart } = useShop();
  const product = getProductById(id);
  const [added, setAdded] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [size, setSize] = useState("M");
  

  if (!product) {
    return (
      <div className="grid min-h-screen place-items-center bg-background text-secondary">
        <div className="text-center">
          <h1 className="font-display text-4xl">Product Not Found</h1>
          <Link to="/" className="mt-6 inline-block text-primary hover:underline">
            ← Back to home
          </Link>
        </div>
      </div>
    );
  }

  const discount = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : 0;

  const handleAdd = () => {
    addToCart(product, { size, quantity });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const handleBuyNow = () => {
    addToCart(product, { size, quantity });
    navigate({ to: "/cart" });
  };

  const related = newArrivals.filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <div className="bg-background pb-20 pt-24 text-secondary md:pt-32">
      <div className="mx-auto max-w-[1400px] px-4 md:px-10">
        <Link
          to="/"
          className="inline-flex items-center gap-1 text-sm text-secondary/60 transition-colors hover:text-primary"
        >
          <ChevronLeft className="h-4 w-4" />
          Back to home
        </Link>

        <div className="mt-6 grid items-start gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto w-full max-w-[280px] sm:max-w-xs lg:sticky lg:top-24 lg:max-w-sm"
          >
            <div className="relative overflow-hidden rounded-2xl bg-white shadow-card">
              <div className="relative aspect-[4/5]">
                <img
                  src={product.image}
                  alt={product.title}
                  className="absolute inset-0 h-full w-full object-contain p-4"
                />
                {product.badge && (
                  <span className="absolute left-4 top-4 rounded-full bg-primary px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-secondary">
                    {product.badge}
                  </span>
                )}
              </div>
            </div>
          </motion.div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-primary">
              {product.category}
            </p>
            <h1 className="mt-3 font-display text-2xl font-semibold leading-tight md:text-4xl">
              {product.title}
            </h1>

            <div className="mt-4 flex items-baseline gap-3">
              <span className="font-display text-2xl font-semibold text-secondary md:text-3xl">
                ৳{product.price.toLocaleString()}
              </span>
              {product.oldPrice && (
                <>
                  <span className="text-base text-muted-foreground line-through">
                    ৳{product.oldPrice.toLocaleString()}
                  </span>
                  <span className="rounded-full bg-destructive px-2 py-0.5 text-[10px] font-bold text-white">
                    -{discount}%
                  </span>
                </>
              )}
            </div>

            <p className="mt-5 max-w-lg text-sm leading-relaxed text-secondary/70">
              Crafted with premium fabric and a refined silhouette. Hand-finished
              detailing for an effortless, heirloom feel. Limited stock available.
            </p>

            {/* Size */}
            <div className="mt-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-secondary/60">
                Size
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {["S", "M", "L", "XL"].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSize(s)}
                    className={`h-10 w-12 rounded-md border text-sm font-medium transition-all ${
                      size === s
                        ? "border-primary bg-primary text-secondary"
                        : "border-border text-secondary/80 hover:border-primary/60"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="mt-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-secondary/60">
                Quantity
              </p>
              <div className="mt-2 inline-flex items-center rounded-md border border-border">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="h-10 w-10 text-lg hover:text-primary"
                >
                  −
                </button>
                <span className="w-12 text-center">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="h-10 w-10 text-lg hover:text-primary"
                >
                  +
                </button>
              </div>
            </div>

            {/* CTAs */}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={handleAdd}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border-2 border-primary py-3.5 text-sm font-semibold uppercase tracking-wider text-secondary transition-all hover:bg-primary"
              >
                {added ? <Check className="h-4 w-4" /> : <ShoppingBag className="h-4 w-4" />}
                {added ? "Added to Cart" : "Add to Cart"}
              </button>
              <button
                type="button"
                onClick={handleBuyNow}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-primary py-3.5 text-sm font-semibold uppercase tracking-wider text-secondary shadow-gold transition-transform hover:-translate-y-0.5"
              >
                Buy Now
              </button>
            </div>

            {/* Trust */}
            <div className="mt-8 grid grid-cols-3 gap-3 border-t border-border pt-6 text-xs text-secondary/70">
              <div className="flex flex-col items-center gap-1 text-center">
                <Truck className="h-5 w-5 text-primary" />
                Fast Delivery
              </div>
              <div className="flex flex-col items-center gap-1 text-center">
                <ShieldCheck className="h-5 w-5 text-primary" />
                Genuine Product
              </div>
              <div className="flex flex-col items-center gap-1 text-center">
                <RotateCcw className="h-5 w-5 text-primary" />
                Easy Return
              </div>
            </div>
          </motion.div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <section className="mt-20">
            <h2 className="font-display text-2xl font-semibold md:text-3xl">
              You may also like
            </h2>
            <div className="mt-6 grid grid-cols-2 gap-5 md:gap-7 lg:grid-cols-4">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
