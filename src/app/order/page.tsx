"use client";

import Image from "next/image";
import { Search, ShoppingCart, Star } from "lucide-react";
import { PageBackdrop } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { GlassPanel, SectionShell } from "@/components/ui/glass";
import { categories, products } from "@/lib/data";
import { currency } from "@/lib/utils";
import { useCart } from "@/store/cart";

export default function OrderPage() {
  const { items, addItem, removeItem, clear } = useCart();
  const subtotal = items.reduce(
    (sum, item) => sum + (item.product.discountPrice ?? item.product.price) * item.quantity,
    0
  );

  return (
    <PageBackdrop>
      <SectionShell className="pt-8">
        <div className="mb-6 grid gap-4 lg:grid-cols-[1fr_360px]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-ink/50 dark:text-white/50">Customer Ordering</p>
            <h1 className="mt-2 text-4xl font-semibold sm:text-5xl">Browse, customize, and track your order.</h1>
          </div>
          <GlassPanel className="flex items-center gap-3 p-3">
            <Search className="ml-2 size-5 text-ink/45 dark:text-white/45" />
            <input
              className="h-12 flex-1 bg-transparent text-sm outline-none placeholder:text-ink/45 dark:placeholder:text-white/45"
              placeholder="Search coffee, brunch, desserts..."
              aria-label="Search menu"
            />
          </GlassPanel>
        </div>

        <div className="grid gap-5 lg:grid-cols-[1fr_380px]">
          <div className="space-y-5">
            <div className="flex gap-3 overflow-x-auto pb-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  className="flex min-w-44 items-center gap-3 rounded-full border border-white/50 bg-white/55 p-2 pr-4 text-left shadow-sm backdrop-blur-xl transition hover:-translate-y-0.5 dark:border-white/10 dark:bg-white/10"
                >
                  <Image
                    src={category.image}
                    alt=""
                    width={48}
                    height={48}
                    className="size-12 rounded-full object-cover"
                  />
                  <span>
                    <span className="block text-sm font-semibold">{category.name}</span>
                    <span className="text-xs text-ink/55 dark:text-white/55">{category.productCount} items</span>
                  </span>
                </button>
              ))}
            </div>

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {products.map((product) => (
                <GlassPanel key={product.id} className="p-3">
                  <div className="relative h-52 overflow-hidden rounded-[24px]">
                    <Image src={product.thumbnail} alt={product.name} fill className="object-cover" />
                    {product.featured ? (
                      <span className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-white/82 px-3 py-1 text-xs font-semibold backdrop-blur-xl">
                        <Star className="size-3 fill-saffron text-saffron" /> Featured
                      </span>
                    ) : null}
                  </div>
                  <div className="p-3">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h2 className="text-lg font-semibold">{product.name}</h2>
                        <p className="mt-1 line-clamp-2 text-sm leading-6 text-ink/60 dark:text-white/60">
                          {product.description}
                        </p>
                      </div>
                      <span className="font-semibold">{currency(product.discountPrice ?? product.price)}</span>
                    </div>
                    <div className="mt-4 flex items-center justify-between">
                      <span className="text-xs text-ink/50 dark:text-white/50">
                        {product.calories} cal · {product.preparationTime} min
                      </span>
                      <Button onClick={() => addItem(product)} className="min-h-10 px-4">
                        Add
                      </Button>
                    </div>
                  </div>
                </GlassPanel>
              ))}
            </div>
          </div>

          <GlassPanel className="sticky top-24 h-fit p-5">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-semibold">Cart</h2>
              <ShoppingCart className="size-5" />
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2">
              {["Dine-In", "Takeaway", "Delivery"].map((type, index) => (
                <button
                  key={type}
                  className={`rounded-full px-3 py-2 text-sm font-semibold ${index === 0 ? "bg-ink text-white dark:bg-white dark:text-ink" : "bg-white/55 dark:bg-white/10"}`}
                >
                  {type}
                </button>
              ))}
            </div>
            <div className="mt-5 space-y-3">
              {items.length === 0 ? (
                <p className="rounded-3xl bg-white/45 p-5 text-center text-sm text-ink/55 dark:bg-white/10 dark:text-white/55">
                  Add products to begin an order.
                </p>
              ) : (
                items.map((item) => (
                  <div key={item.product.id} className="flex items-center justify-between gap-3 rounded-3xl bg-white/45 p-3 dark:bg-white/10">
                    <div>
                      <p className="font-semibold">{item.product.name}</p>
                      <p className="text-sm text-ink/55 dark:text-white/55">Qty {item.quantity}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button className="grid size-8 place-items-center rounded-full bg-white/70 dark:bg-white/10" onClick={() => removeItem(item.product.id)} aria-label={`Remove ${item.product.name}`}>
                        -
                      </button>
                      <button className="grid size-8 place-items-center rounded-full bg-white/70 dark:bg-white/10" onClick={() => addItem(item.product)} aria-label={`Add ${item.product.name}`}>
                        +
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
            <div className="mt-5 space-y-2 border-t border-white/45 pt-5 text-sm dark:border-white/10">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>{currency(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span>Loyalty points</span>
                <span>{Math.floor(subtotal * 3)} pts</span>
              </div>
            </div>
            <Button className="mt-5 w-full" disabled={items.length === 0} onClick={clear}>
              Place order
            </Button>
          </GlassPanel>
        </div>
      </SectionShell>
    </PageBackdrop>
  );
}
