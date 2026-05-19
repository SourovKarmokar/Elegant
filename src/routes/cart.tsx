import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, Minus, Plus, Trash2, ShoppingBag, X, Tag, Phone } from "lucide-react";
import { useShop } from "@/context/ShopContext";

export const Route = createFileRoute("/cart")({
  component: CartPage,
  head: () => ({
    meta: [
      { title: "Checkout — Elegant" },
      { name: "description", content: "Complete your order." },
    ],
  }),
});

type PaymentMethod = "cod" | "bkash" | "nagad";
type DeliveryArea = "inside" | "outside";

const PAYMENT_NUMBERS = { bkash: "01700-000000", nagad: "01800-000000" };
const SUPPORT_PHONE = "+8801337018777";

function CartPage() {
  const { cart, cartTotal, updateQuantity, removeFromCart, clearCart } = useShop();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: "", phone: "", address: "" });
  const [area, setArea] = useState<DeliveryArea>("inside");
  const [method, setMethod] = useState<PaymentMethod>("cod");
  const [coupon, setCoupon] = useState("");
  const [couponApplied, setCouponApplied] = useState(0);

  const [showBkashModal, setShowBkashModal] = useState(false);
  const [bkashType, setBkashType] = useState<"bkash" | "nagad">("bkash");
  const [bkashNumber, setBkashNumber] = useState("");
  const [placing, setPlacing] = useState(false);

  const shipping = cart.length === 0 ? 0 : area === "inside" ? 70 : 120;
  const grandTotal = Math.max(0, cartTotal + shipping - couponApplied);

  const applyCoupon = () => {
    if (coupon.trim().toUpperCase() === "LUX10") setCouponApplied(Math.round(cartTotal * 0.1));
    else setCouponApplied(0);
  };

  const placeOrder = (extra?: { sender?: string; trxId?: string }) => {
    setPlacing(true);
    const order = {
      orderId: `ORD-${Date.now().toString().slice(-8)}-${Math.floor(Math.random() * 900 + 100)}`,
      product: {
        id: cart[0].id,
        title: cart.length === 1 ? cart[0].title : `${cart[0].title} +${cart.length - 1} more`,
        price: cartTotal,
        image: cart[0].image,
      },
      quantity: cart.reduce((s, i) => s + i.quantity, 0),
      size: cart.map((i) => i.size).join(", "),
      subtotal: cartTotal,
      shipping,
      discount: couponApplied,
      total: grandTotal,
      area: area === "inside" ? "Inside Dhaka" : "Outside Dhaka",
      customer: { ...form, notes: "" },
      items: cart,
      payment: {
        method,
        label: method === "cod" ? "Cash On Delivery" : method === "bkash" ? "bKash" : "Nagad",
        ...(extra || {}),
      },
      placedAt: new Date().toISOString(),
    };
    try {
      localStorage.setItem("luxreve_last_order", JSON.stringify(order));
    } catch {
      // ignore
    }
    setTimeout(() => {
      clearCart();
      navigate({ to: "/thank-you" });
    }, 400);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0 || !form.name || !form.phone || !form.address) return;
    if (method === "bkash" || method === "nagad") {
      setBkashType(method);
      setBkashNumber("");
      setShowBkashModal(true);
      return;
    }
    placeOrder();
  };

  const confirmBkash = () => {
    if (!/^01\d{9}$/.test(bkashNumber.replace(/\D/g, ""))) return;
    setShowBkashModal(false);
    placeOrder({ sender: bkashNumber, trxId: `TRX${Date.now().toString().slice(-9)}` });
  };

  return (
    <div className="min-h-screen bg-background pb-20 pt-24 text-secondary md:pt-32">
      <div className="mx-auto max-w-[1400px] px-4 md:px-10">
        <Link
          to="/"
          className="inline-flex items-center gap-1 text-sm text-secondary/60 transition-colors hover:text-primary"
        >
          <ChevronLeft className="h-4 w-4" />
          Continue Shopping
        </Link>

        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 font-display text-3xl font-semibold md:text-5xl"
        >
          Checkout
        </motion.h1>

        {cart.length === 0 ? (
          <div className="mt-12 grid place-items-center rounded-2xl border border-border bg-white px-6 py-20 text-center shadow-card">
            <div className="grid h-16 w-16 place-items-center rounded-full bg-primary/15 text-primary">
              <ShoppingBag className="h-8 w-8" />
            </div>
            <h2 className="mt-5 font-display text-2xl font-semibold">Your Cart is Empty</h2>
            <p className="mt-2 max-w-sm text-sm text-secondary/60">
              Add products to your cart before placing an order.
            </p>
            <Link
              to="/new-arrival"
              className="mt-6 rounded-full bg-primary px-6 py-3 text-sm font-semibold uppercase tracking-wider text-secondary shadow-gold transition-transform hover:-translate-y-0.5"
            >
              Start Shopping
            </Link>
          </div>
        ) : (
          <>
            {/* Notice bar */}
            <div className="mt-8 rounded-xl border border-primary/40 bg-primary/10 px-5 py-3 text-center text-sm text-secondary/85">
              Fill in your details and click <strong>Place Order</strong> to confirm, or call us at{" "}
              <a href={`tel:${SUPPORT_PHONE}`} className="font-semibold text-primary">
                {SUPPORT_PHONE}
              </a>
            </div>

            <form
              onSubmit={handleSubmit}
              className="mt-6 grid gap-6 lg:grid-cols-[1fr_460px]"
            >
              {/* LEFT — Customer info */}
              <div className="rounded-2xl border border-border bg-white p-5 shadow-card md:p-7">
                <h2 className="font-display text-xl font-semibold">Billing Details</h2>
                <div className="mt-5 space-y-5">
                  <Field label="Full Name *">
                    <input
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your full name"
                      className="input"
                    />
                  </Field>

                  <Field label="Phone Number *">
                    <input
                      required
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="01XXXXXXXXX"
                      className="input"
                    />
                  </Field>

                  <Field label="Delivery Address *">
                    <textarea
                      required
                      rows={2}
                      value={form.address}
                      onChange={(e) => setForm({ ...form, address: e.target.value })}
                      placeholder="House, Road, Area, City"
                      className="input"
                    />
                  </Field>

                  {/* Delivery area */}
                  <div>
                    <p className="mb-2 text-sm font-semibold">Delivery Area *</p>
                    <div className="space-y-2.5">
                      <AreaOption
                        active={area === "inside"}
                        onClick={() => setArea("inside")}
                        label="Inside Dhaka"
                        price="৳ 70"
                      />
                      <AreaOption
                        active={area === "outside"}
                        onClick={() => setArea("outside")}
                        label="Outside Dhaka"
                        price="৳ 120"
                      />
                    </div>
                  </div>

                  {/* Payment */}
                  <div>
                    <p className="mb-2 text-sm font-semibold">Payment Method</p>
                    <div className="flex flex-wrap gap-2">
                      {(
                        [
                          { id: "cod", label: "Cash On Delivery" },
                          { id: "bkash", label: "bKash" },
                          { id: "nagad", label: "Nagad" },
                        ] as const
                      ).map((p) => (
                        <button
                          type="button"
                          key={p.id}
                          onClick={() => setMethod(p.id)}
                          className={`flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition-all ${
                            method === p.id
                              ? "border-primary bg-primary/15 text-secondary"
                              : "border-border bg-white text-secondary/75 hover:border-primary/40"
                          }`}
                        >
                          <span
                            className={`grid h-4 w-4 place-items-center rounded-full border-2 ${
                              method === p.id ? "border-primary" : "border-secondary/40"
                            }`}
                          >
                            {method === p.id && (
                              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                            )}
                          </span>
                          {p.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={placing}
                  className="mt-7 w-full rounded-full bg-primary py-3.5 text-sm font-semibold uppercase tracking-wider text-secondary shadow-gold transition-transform hover:-translate-y-0.5 disabled:opacity-60"
                >
                  {placing ? "Processing Order…" : "Place Order"}
                </button>
              </div>

              {/* RIGHT — Order Summary */}
              <aside className="space-y-4">
                <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-card">
                  <div className="bg-primary px-5 py-3">
                    <h2 className="font-display text-xl font-semibold text-secondary">
                      Order Summary
                    </h2>
                  </div>

                  <div className="px-5 pt-4">
                    <div className="grid grid-cols-[28px_1fr_auto_auto] items-center gap-3 border-b border-border pb-2 text-[10px] font-semibold uppercase tracking-wider text-secondary/55">
                      <span></span>
                      <span>Product</span>
                      <span>Qty</span>
                      <span className="text-right">Price</span>
                    </div>

                    <AnimatePresence initial={false}>
                      {cart.map((item) => (
                        <motion.div
                          key={`${item.id}-${item.size}`}
                          layout
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, x: -10 }}
                          className="grid grid-cols-[28px_1fr_auto_auto] items-center gap-3 border-b border-border py-3 text-sm"
                        >
                          <button
                            type="button"
                            aria-label="Remove"
                            onClick={() => removeFromCart(item.id, item.size)}
                            className="grid h-7 w-7 place-items-center rounded-md text-destructive transition-colors hover:bg-destructive/10"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                          <div className="flex min-w-0 items-center gap-2">
                            <img
                              src={item.image}
                              alt={item.title}
                              className="h-10 w-10 shrink-0 rounded object-cover"
                            />
                            <span className="truncate text-secondary/85">{item.title}</span>
                          </div>
                          <div className="inline-flex items-center rounded-md border border-border">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)}
                              className="grid h-7 w-7 place-items-center text-secondary/70 hover:text-primary"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="w-7 text-center text-xs">{item.quantity}</span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}
                              className="grid h-7 w-7 place-items-center text-secondary/70 hover:text-primary"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          <span className="text-right font-semibold text-secondary">
                            ৳{(item.price * item.quantity).toLocaleString()}
                          </span>
                        </motion.div>
                      ))}
                    </AnimatePresence>

                    {/* Coupon */}
                    <div className="mt-4">
                      <p className="mb-2 flex items-center gap-1.5 text-sm font-medium text-secondary/75">
                        <Tag className="h-4 w-4 text-primary" /> Coupon Code
                      </p>
                      <div className="flex gap-2">
                        <input
                          value={coupon}
                          onChange={(e) => setCoupon(e.target.value)}
                          placeholder="Enter coupon"
                          className="input flex-1"
                        />
                        <button
                          type="button"
                          onClick={applyCoupon}
                          className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-secondary hover:opacity-90"
                        >
                          Apply
                        </button>
                      </div>
                      {couponApplied > 0 && (
                        <p className="mt-1.5 text-xs font-medium text-primary">
                          Coupon applied: -৳{couponApplied.toLocaleString()}
                        </p>
                      )}
                    </div>

                    {/* Totals */}
                    <dl className="mt-5 space-y-2 border-t border-border pb-5 pt-4 text-sm">
                      <Row label="Subtotal" value={`৳ ${cartTotal.toLocaleString()}`} />
                      <Row label="Delivery Charge" value={`৳ ${shipping}`} />
                      {couponApplied > 0 && (
                        <Row label="Discount" value={`-৳ ${couponApplied.toLocaleString()}`} />
                      )}
                      <div className="flex items-end justify-between border-t border-border pt-3">
                        <dt className="font-display text-lg font-semibold">Total</dt>
                        <dd className="font-display text-2xl font-semibold text-primary">
                          ৳ {grandTotal.toLocaleString()}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>

                <div className="rounded-xl border border-primary/30 bg-primary/10 px-4 py-3 text-xs leading-relaxed text-secondary/80">
                  <p>
                    <span className="font-semibold text-primary">Note —</span> Please confirm
                    your order with 100% certainty. Pay courier charges on delivery.
                  </p>
                  <Link
                    to="/new-arrival"
                    className="mt-1.5 block font-medium text-primary underline-offset-2 hover:underline"
                  >
                    Add more products at the same delivery charge →
                  </Link>
                </div>
              </aside>
            </form>
          </>
        )}
      </div>

      {/* bKash / Nagad Modal */}
      <AnimatePresence>
        {showBkashModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] grid place-items-center bg-black/70 p-4 backdrop-blur-sm"
            onClick={() => !placing && setShowBkashModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.96 }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md overflow-hidden rounded-2xl bg-white text-gray-900 shadow-2xl"
            >
              <button
                aria-label="Close"
                onClick={() => !placing && setShowBkashModal(false)}
                className="absolute right-3 top-3 rounded-full p-1.5 text-gray-500 transition-colors hover:bg-gray-100"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex items-center justify-center border-b px-6 py-5">
                <span
                  className={`font-display text-3xl font-bold ${
                    bkashType === "bkash" ? "text-[#e2136e]" : "text-[#f5821f]"
                  }`}
                >
                  {bkashType === "bkash" ? "bKash" : "Nagad"}
                </span>
              </div>

              <div className="flex items-center justify-between border-b px-5 py-3">
                <div>
                  <p className="text-sm font-semibold">Elegant</p>
                  <p className="text-xs text-gray-500">
                    Inv No: ORD-{Date.now().toString().slice(-9)}
                  </p>
                </div>
                <p className="text-xl font-semibold">৳{grandTotal.toLocaleString()}</p>
              </div>

              <div
                className={`px-6 py-8 text-white ${
                  bkashType === "bkash" ? "bg-[#e2136e]" : "bg-[#f5821f]"
                }`}
              >
                <p className="text-center text-base font-medium">
                  Your {bkashType === "bkash" ? "bKash" : "Nagad"} Account Number
                </p>
                <input
                  autoFocus
                  value={bkashNumber}
                  onChange={(e) => setBkashNumber(e.target.value.replace(/\D/g, "").slice(0, 11))}
                  placeholder="e.g 01XXXXXXXXX"
                  className="mt-4 w-full rounded-md border-2 border-white/40 bg-white px-4 py-3 text-center text-gray-900 outline-none placeholder:text-gray-400 focus:border-white"
                />
                <p className="mt-4 text-center text-sm">
                  Confirm and proceed,{" "}
                  <span className="underline">terms &amp; conditions</span>
                </p>
                <p className="mt-3 text-center text-xs text-white/80">
                  Send to: <span className="font-mono">{PAYMENT_NUMBERS[bkashType]}</span>
                </p>
              </div>

              <div className="grid grid-cols-2">
                <button
                  type="button"
                  onClick={() => !placing && setShowBkashModal(false)}
                  className="border-r py-4 text-sm font-semibold text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={confirmBkash}
                  disabled={placing || bkashNumber.length !== 11}
                  className="bg-gray-600 py-4 text-sm font-semibold text-white transition-colors hover:bg-gray-700 disabled:bg-gray-300 disabled:text-gray-100"
                >
                  {placing ? "Processing…" : "Confirm"}
                </button>
              </div>

              <div className="border-t py-3 text-center text-xs text-gray-500">
                <span className="inline-flex items-center gap-1">
                  <Phone className="h-3 w-3" /> 16247
                </span>
                <p className="mt-1">© 2026 {bkashType === "bkash" ? "bKash" : "Nagad"}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-secondary/85">{label}</label>
      {children}
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between text-secondary/75">
      <dt>{label}</dt>
      <dd className="font-medium text-secondary">{value}</dd>
    </div>
  );
}

function AreaOption({
  active,
  onClick,
  label,
  price,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  price: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left transition-all ${
        active
          ? "border-primary bg-primary/10"
          : "border-border bg-white hover:border-primary/40"
      }`}
    >
      <span
        className={`grid h-5 w-5 place-items-center rounded-full border-2 ${
          active ? "border-primary" : "border-secondary/30"
        }`}
      >
        {active && <span className="h-2 w-2 rounded-full bg-primary" />}
      </span>
      <span className="flex-1 text-sm text-secondary/85">{label}</span>
      <span className="text-sm font-semibold text-primary">{price}</span>
    </button>
  );
}
