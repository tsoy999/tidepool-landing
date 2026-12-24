"use client";

import Link from "next/link";
import { useMemo, useState, type FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CATEGORIES, PRODUCTS, type Category, type Product } from "@/lib/shop-data";

type Sort = "featured" | "price-asc" | "price-desc";
type Cart = Record<string, number>;

const usd = (n: number) => `$${n.toFixed(0)}`;
const FREE_SHIPPING = 150;

function ProductArt({ p }: { p: Product }) {
  // Simple generated artwork instead of photos: a swatch with a wave line.
  return (
    <svg viewBox="0 0 200 150" className="block h-auto w-full" aria-hidden="true">
      <rect width="200" height="150" fill={p.colour} />
      <path d="M0 105 Q 25 90 50 105 T 100 105 T 150 105 T 200 105 V150 H0 Z" fill="#eef4f1" fillOpacity="0.14" />
      <path d="M0 118 Q 25 103 50 118 T 100 118 T 150 118 T 200 118" fill="none" stroke="#eef4f1" strokeOpacity="0.5" strokeWidth="2" />
      <text x="16" y="34" fontSize="13" fill="#eef4f1" fillOpacity="0.85" fontFamily="Bricolage Grotesque Variable, sans-serif">{p.category}</text>
    </svg>
  );
}

export default function Store() {
  const [category, setCategory] = useState<Category | "All">("All");
  const [sort, setSort] = useState<Sort>("featured");
  const [query, setQuery] = useState("");
  const [cart, setCart] = useState<Cart>({});
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<"cart" | "checkout" | "done">("cart");
  const [form, setForm] = useState({ name: "", email: "", address: "" });
  const [errors, setErrors] = useState<Partial<typeof form>>({});
  const reduce = useReducedMotion();

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    const items = PRODUCTS.filter((p) => (category === "All" || p.category === category) && (!q || p.name.toLowerCase().includes(q)));
    if (sort === "price-asc") return [...items].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") return [...items].sort((a, b) => b.price - a.price);
    return items;
  }, [category, sort, query]);

  const lines = Object.entries(cart)
    .filter(([, q]) => q > 0)
    .map(([id, qty]) => ({ product: PRODUCTS.find((p) => p.id === id)!, qty }));
  const count = lines.reduce((n, l) => n + l.qty, 0);
  const subtotal = lines.reduce((n, l) => n + l.qty * l.product.price, 0);
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING ? 0 : 9;

  const add = (id: string) => setCart((c) => ({ ...c, [id]: (c[id] || 0) + 1 }));
  const change = (id: string, d: number) => setCart((c) => ({ ...c, [id]: Math.max(0, (c[id] || 0) + d) }));

  function checkout(e: FormEvent) {
    e.preventDefault();
    const err: Partial<typeof form> = {};
    if (!form.name.trim()) err.name = "Enter the name for delivery.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email)) err.email = "Enter a valid email for the receipt.";
    if (form.address.trim().length < 8) err.address = "Enter a full delivery address.";
    setErrors(err);
    if (Object.keys(err).length) return;
    setStep("done");
    setCart({});
  }

  return (
    <div className="min-h-screen bg-foam">
      <header className="sticky top-0 z-20 border-b-2 border-ink/5 bg-foam/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="font-display text-2xl font-bold">tidepool <span className="font-normal text-ink/50">store</span></Link>
          <button
            onClick={() => { setOpen(true); if (step === "done") setStep("cart"); }}
            className="rounded-md bg-sea px-4 py-2 text-sm font-medium text-foam hover:bg-deep"
            aria-label={`Open cart, ${count} items`}
          >
            Cart · {count}
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-10">
        <h1 className="max-w-2xl font-display text-4xl font-bold tracking-tight sm:text-5xl">Gear for swimming when the sea is cold.</h1>
        <p className="mt-3 max-w-xl text-ink/70">Wetsuits, warm-up layers and safety kit, tested at Gull Rock through the winter. Free shipping over {usd(FREE_SHIPPING)}.</p>

        <div className="mt-8 flex flex-wrap items-center gap-2">
          {(["All", ...CATEGORIES] as const).map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              aria-pressed={category === c}
              className={`rounded-full border-2 px-4 py-1.5 text-sm ${category === c ? "border-sea bg-sea text-foam" : "border-ink/15 hover:border-sea"}`}
            >
              {c}
            </button>
          ))}
          <div className="ml-auto flex gap-2">
            <label className="sr-only" htmlFor="shop-search">Search products</label>
            <input id="shop-search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search" className="w-36 rounded-md border-2 border-ink/15 bg-white px-3 py-1.5 text-sm" />
            <label className="sr-only" htmlFor="shop-sort">Sort</label>
            <select id="shop-sort" value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="rounded-md border-2 border-ink/15 bg-white px-3 py-1.5 text-sm">
              <option value="featured">Featured</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
            </select>
          </div>
        </div>

        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => (
            <li key={p.id} className="overflow-hidden rounded-lg bg-white">
              <div className="relative">
                <ProductArt p={p} />
                {p.tag && <span className="absolute right-3 top-3 rounded-full bg-buoy px-2.5 py-1 text-xs font-medium text-ink">{p.tag}</span>}
              </div>
              <div className="p-5">
                <div className="flex items-baseline justify-between gap-3">
                  <h2 className="font-display text-lg font-semibold">{p.name}</h2>
                  <p className="font-display text-lg tabular-nums">{usd(p.price)}</p>
                </div>
                <p className="mt-2 text-sm text-ink/70">{p.blurb}</p>
                <button onClick={() => add(p.id)} className="mt-4 w-full rounded-md border-2 border-sea py-2 text-sm font-medium text-sea hover:bg-sea hover:text-foam">
                  {cart[p.id] ? `Add another (${cart[p.id]} in cart)` : "Add to cart"}
                </button>
              </div>
            </li>
          ))}
        </ul>
        {list.length === 0 && <p className="mt-10 text-center text-ink/60">Nothing matches “{query}”. Try another word or category.</p>}

        <p className="mt-16 text-xs text-ink/50">Tidepool Store is a fictional shop made as a portfolio demo. No real orders or payments.</p>
      </main>

      <AnimatePresence>
        {open && (
          <>
            <motion.div key="bg" className="fixed inset-0 z-30 bg-ink/40" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} />
            <motion.aside
              key="drawer"
              role="dialog"
              aria-label="Cart"
              className="fixed inset-y-0 right-0 z-40 flex w-full max-w-md flex-col bg-foam"
              initial={reduce ? { opacity: 0 } : { x: "100%" }}
              animate={reduce ? { opacity: 1 } : { x: 0 }}
              exit={reduce ? { opacity: 0 } : { x: "100%" }}
              transition={{ type: "tween", duration: 0.25 }}
            >
              <div className="flex items-center justify-between border-b-2 border-ink/5 px-6 py-4">
                <h2 className="font-display text-xl font-semibold">{step === "checkout" ? "Checkout" : step === "done" ? "Order placed" : "Your cart"}</h2>
                <button onClick={() => setOpen(false)} className="text-2xl leading-none" aria-label="Close cart">×</button>
              </div>

              {step === "done" ? (
                <div className="p-6" role="status">
                  <p className="font-display text-2xl font-semibold">Thanks, {form.name.split(" ")[0]}!</p>
                  <p className="mt-2 text-ink/70">Order placed. We sent a receipt to {form.email}. (Demo: nothing was charged.)</p>
                </div>
              ) : lines.length === 0 ? (
                <p className="p-6 text-ink/70">Your cart is empty. Add a wetsuit or a tow float to get started.</p>
              ) : step === "cart" ? (
                <>
                  <ul className="flex-1 divide-y divide-ink/5 overflow-y-auto px-6">
                    {lines.map(({ product, qty }) => (
                      <li key={product.id} className="flex items-center gap-4 py-4">
                        <span className="h-12 w-12 shrink-0 rounded-md" style={{ background: product.colour }} aria-hidden="true" />
                        <div className="flex-1">
                          <p className="font-medium">{product.name}</p>
                          <p className="text-sm text-ink/60 tabular-nums">{usd(product.price)} each</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button onClick={() => change(product.id, -1)} className="h-8 w-8 rounded-md border-2 border-ink/15" aria-label={`Remove one ${product.name}`}>−</button>
                          <span className="w-5 text-center tabular-nums">{qty}</span>
                          <button onClick={() => change(product.id, 1)} className="h-8 w-8 rounded-md border-2 border-ink/15" aria-label={`Add one ${product.name}`}>+</button>
                        </div>
                      </li>
                    ))}
                  </ul>
                  <div className="space-y-1 border-t-2 border-ink/5 px-6 py-4 text-sm">
                    <p className="flex justify-between"><span>Subtotal</span><span className="tabular-nums">{usd(subtotal)}</span></p>
                    <p className="flex justify-between"><span>Shipping</span><span className="tabular-nums">{shipping ? usd(shipping) : "Free"}</span></p>
                    {shipping > 0 && <p className="text-ink/60">Add {usd(FREE_SHIPPING - subtotal)} more for free shipping.</p>}
                    <p className="flex justify-between pt-2 font-display text-lg font-semibold"><span>Total</span><span className="tabular-nums">{usd(subtotal + shipping)}</span></p>
                    <button onClick={() => setStep("checkout")} className="mt-3 w-full rounded-md bg-sea py-3 font-medium text-foam hover:bg-deep">Go to checkout</button>
                  </div>
                </>
              ) : (
                <form onSubmit={checkout} noValidate className="flex-1 space-y-4 overflow-y-auto p-6">
                  {(["name", "email", "address"] as const).map((f) => (
                    <div key={f}>
                      <label htmlFor={`co-${f}`} className="block text-sm font-medium capitalize">{f === "address" ? "Delivery address" : f}</label>
                      {f === "address" ? (
                        <textarea id={`co-${f}`} rows={3} value={form[f]} onChange={(e) => setForm({ ...form, [f]: e.target.value })} aria-invalid={!!errors[f]} aria-describedby={errors[f] ? `co-${f}-err` : undefined} className="mt-1 w-full rounded-md border-2 border-ink/15 bg-white px-3 py-2" />
                      ) : (
                        <input id={`co-${f}`} type={f === "email" ? "email" : "text"} autoComplete={f === "email" ? "email" : "name"} value={form[f]} onChange={(e) => setForm({ ...form, [f]: e.target.value })} aria-invalid={!!errors[f]} aria-describedby={errors[f] ? `co-${f}-err` : undefined} className="mt-1 w-full rounded-md border-2 border-ink/15 bg-white px-3 py-2" />
                      )}
                      {errors[f] && <p id={`co-${f}-err`} className="mt-1 text-sm text-red-800">{errors[f]}</p>}
                    </div>
                  ))}
                  <p className="flex justify-between font-display text-lg font-semibold"><span>Total</span><span className="tabular-nums">{usd(subtotal + shipping)}</span></p>
                  <div className="flex gap-3">
                    <button type="button" onClick={() => setStep("cart")} className="rounded-md border-2 border-ink/15 px-4 py-3">Back</button>
                    <button type="submit" className="flex-1 rounded-md bg-sea py-3 font-medium text-foam hover:bg-deep">Place order</button>
                  </div>
                </form>
              )}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
