import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Phone, Package, MapPin, User, CreditCard } from "lucide-react";

type Order = {
  orderId: string;
  product: { id: string; title: string; price: number; image: string };
  quantity: number;
  size: string;
  subtotal?: number;
  shipping?: number;
  discount?: number;
  total: number;
  area?: string;
  customer: { name: string; phone: string; address: string; notes?: string };
  payment?: { method: string; label: string; sender?: string; trxId?: string };
  items?: Array<{ id: string; title: string; price: number; image: string; quantity: number; size: string }>;
  placedAt: string;
};

export const Route = createFileRoute("/thank-you")({
  component: ThankYouPage,
  head: () => ({
    meta: [
      { title: "Order Confirmed — Elegant" },
      { name: "description", content: "Your order has been received successfully." },
    ],
  }),
});

const SUPPORT_PHONE = "01339-939105";

function ThankYouPage() {
  const [order, setOrder] = useState<Order | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("luxreve_last_order");
      if (raw) setOrder(JSON.parse(raw) as Order);
    } catch {
      // ignore
    }
  }, []);

  const isBkash = order?.payment?.method === "bkash";
  const isNagad = order?.payment?.method === "nagad";
  const isCod = order?.payment?.method === "cod";

  return (
    <div className="min-h-screen bg-background pb-20 pt-24 text-secondary md:pt-32">
      <div className="mx-auto max-w-3xl px-4 md:px-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 18 }}
          className="grid place-items-center"
        >
          <div className="grid h-24 w-24 place-items-center rounded-full border-4 border-primary bg-primary/10 text-primary">
            <CheckCircle2 className="h-14 w-14" strokeWidth={2.5} />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="mt-6 text-center"
        >
          <h1 className="font-display text-3xl font-semibold md:text-5xl">
            Order Placed Successfully! 🎉
          </h1>
          <p className="mt-3 text-secondary/75">
            Your order has been received. We will contact you shortly.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="mt-8 rounded-2xl border border-primary/40 bg-primary/10 px-6 py-5 text-center"
        >
          <p className="text-sm text-secondary/80">For any questions, call us at</p>
          <a
            href={`tel:${SUPPORT_PHONE}`}
            className="mt-1 inline-flex items-center gap-2 font-display text-2xl font-semibold text-primary"
          >
            <Phone className="h-5 w-5" /> {SUPPORT_PHONE}
          </a>
        </motion.div>

        {order && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="mt-6 overflow-hidden rounded-2xl border border-border bg-white shadow-card"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 bg-primary px-5 py-3">
              <h2 className="font-display text-lg font-semibold text-secondary">Invoice</h2>
              <span className="font-mono text-sm text-secondary">{order.orderId}</span>
            </div>

            <div className="p-5 md:p-6">
              {/* Items */}
              <div className="space-y-3">
                {(order.items?.length ? order.items : [
                  { ...order.product, quantity: order.quantity, size: order.size },
                ]).map((it, idx) => (
                  <div
                    key={`${it.id}-${idx}`}
                    className="flex items-center gap-3 rounded-xl border border-border bg-muted/50 p-3"
                  >
                    <img
                      src={it.image}
                      alt={it.title}
                      className="h-14 w-14 rounded-md object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">{it.title}</p>
                      <p className="text-xs text-secondary/55">
                        Qty: {it.quantity} {it.size && `· Size: ${it.size}`}
                      </p>
                    </div>
                    <span className="font-semibold text-secondary">
                      ৳{(it.price * (it.quantity || 1)).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <dl className="mt-5 space-y-2 border-t border-border pt-4 text-sm">
                {typeof order.subtotal === "number" && (
                  <Row label="Subtotal" value={`৳ ${order.subtotal.toLocaleString()}`} />
                )}
                {typeof order.shipping === "number" && (
                  <Row label="Delivery Charge" value={`৳ ${order.shipping}`} />
                )}
                {order.discount ? (
                  <Row label="Discount" value={`-৳ ${order.discount.toLocaleString()}`} />
                ) : null}
                <div className="flex justify-between border-t border-border pt-3">
                  <dt className="font-display text-base font-semibold">Total</dt>
                  <dd className="font-display text-xl font-semibold text-primary">
                    ৳ {order.total.toLocaleString()}
                  </dd>
                </div>
              </dl>

              {/* Payment */}
              <div className="mt-5 rounded-xl border border-border bg-muted/50 p-4">
                <p className="mb-3 flex items-center gap-2 text-sm font-semibold">
                  <CreditCard className="h-4 w-4 text-primary" /> Payment
                </p>
                {isCod && (
                  <p className="text-sm text-secondary/80">
                    <span className="rounded-full bg-primary/15 px-2.5 py-1 text-xs font-semibold text-primary">
                      Cash On Delivery
                    </span>{" "}
                    — pay when you receive your order.
                  </p>
                )}
                {(isBkash || isNagad) && (
                  <div className="space-y-1.5 text-sm">
                    <p>
                      <span className="text-secondary/55">Method: </span>
                      <span
                        className={`font-semibold ${
                          isBkash ? "text-[#e2136e]" : "text-[#eb6f00]"
                        }`}
                      >
                        {order.payment?.label}
                      </span>
                    </p>
                    {order.payment?.sender && (
                      <p>
                        <span className="text-secondary/55">Account: </span>
                        <span className="font-mono">{order.payment.sender}</span>
                      </p>
                    )}
                    {order.payment?.trxId && (
                      <p>
                        <span className="text-secondary/55">Trx ID: </span>
                        <span className="font-mono font-medium text-primary">
                          {order.payment.trxId}
                        </span>
                      </p>
                    )}
                    <p className="mt-2 rounded-md bg-primary/10 px-3 py-2 text-xs text-secondary/75">
                      Payment received. You will get a confirmation call soon.
                    </p>
                  </div>
                )}
              </div>

              {/* Customer */}
              <div className="mt-5 grid gap-3 text-sm">
                <p className="flex items-start gap-2">
                  <User className="mt-0.5 h-4 w-4 text-primary" />
                  <span>
                    <span className="text-secondary/55">Name: </span>
                    {order.customer.name}
                  </span>
                </p>
                <p className="flex items-start gap-2">
                  <Phone className="mt-0.5 h-4 w-4 text-primary" />
                  <span>
                    <span className="text-secondary/55">Phone: </span>
                    {order.customer.phone}
                  </span>
                </p>
                <p className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 text-primary" />
                  <span>
                    <span className="text-secondary/55">Address: </span>
                    {order.customer.address}
                    {order.area && <span className="text-secondary/55"> · {order.area}</span>}
                  </span>
                </p>
                <p className="flex items-start gap-2">
                  <Package className="mt-0.5 h-4 w-4 text-primary" />
                  <span className="text-secondary/55">
                    {new Date(order.placedAt).toLocaleString("en-GB")}
                  </span>
                </p>
              </div>
            </div>
          </motion.div>
        )}

        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <Link
            to="/new-arrival"
            className="rounded-full bg-primary px-6 py-3 text-sm font-semibold uppercase tracking-wider text-secondary shadow-gold transition-transform hover:-translate-y-0.5"
          >
            Continue Shopping
          </Link>
          <Link
            to="/"
            className="rounded-full border border-border bg-white px-6 py-3 text-sm font-semibold uppercase tracking-wider text-secondary transition-colors hover:border-primary hover:text-primary"
          >
            Back to Home
          </Link>
        </div>
      </div>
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
