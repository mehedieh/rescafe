import { Barcode, CreditCard, Printer, QrCode, RefreshCw, SplitSquareVertical } from "lucide-react";
import { PageBackdrop } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { GlassPanel, SectionShell } from "@/components/ui/glass";
import { orders, products } from "@/lib/data";
import { currency, orderTotal } from "@/lib/utils";

const actions = [
  "New Order",
  "QR Orders",
  "Merge Tables",
  "Split Bill",
  "Hold",
  "Resume",
  "Discount",
  "Coupon",
  "Refund"
];

const tables = ["A1", "A2", "A3", "A7", "B1", "B2", "B4", "C1", "C5", "D2", "D6", "VIP"];

export default function PosPage() {
  const activeOrder = orders[0];
  const total = orderTotal(activeOrder);

  return (
    <PageBackdrop>
      <SectionShell className="pt-8">
        <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-ink/50 dark:text-white/50">Restaurant POS</p>
            <h1 className="mt-2 text-4xl font-semibold sm:text-5xl">Touchscreen cashier console.</h1>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="secondary"><QrCode className="size-4" /> QR Scanner</Button>
            <Button variant="secondary"><Barcode className="size-4" /> Barcode</Button>
            <Button><RefreshCw className="size-4" /> Sync Online</Button>
          </div>
        </div>

        <div className="grid gap-5 xl:grid-cols-[280px_1fr_390px]">
          <GlassPanel className="p-4">
            <h2 className="text-xl font-semibold">Tables</h2>
            <div className="mt-4 grid grid-cols-3 gap-2 xl:grid-cols-2">
              {tables.map((table) => {
                const active = table === activeOrder.tableNumber;
                return (
                  <button
                    key={table}
                    className={`min-h-20 rounded-[22px] border text-lg font-semibold transition ${active ? "border-ink bg-ink text-white dark:border-white dark:bg-white dark:text-ink" : "border-white/45 bg-white/50 hover:bg-white/80 dark:border-white/10 dark:bg-white/10"}`}
                  >
                    {table}
                    <span className="block text-xs font-medium opacity-60">{active ? "Active" : "Open"}</span>
                  </button>
                );
              })}
            </div>
          </GlassPanel>

          <div className="space-y-5">
            <GlassPanel className="grid grid-cols-2 gap-2 p-3 sm:grid-cols-3 lg:grid-cols-5">
              {actions.map((action) => (
                <button key={action} className="min-h-16 rounded-[20px] bg-white/55 px-3 text-sm font-semibold transition hover:-translate-y-0.5 dark:bg-white/10">
                  {action}
                </button>
              ))}
            </GlassPanel>

            <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
              {products.map((product) => (
                <GlassPanel key={product.id} className="p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-semibold">{product.name}</h3>
                      <p className="mt-1 text-sm text-ink/55 dark:text-white/55">{product.sku}</p>
                    </div>
                    <span className="font-semibold">{currency(product.discountPrice ?? product.price)}</span>
                  </div>
                  <Button className="mt-4 w-full min-h-12">Add to ticket</Button>
                </GlassPanel>
              ))}
            </div>
          </div>

          <GlassPanel className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-ink/55 dark:text-white/55">Current ticket</p>
                <h2 className="text-2xl font-semibold">{activeOrder.orderNumber}</h2>
              </div>
              <span className="rounded-full bg-coral/15 px-3 py-1 text-sm font-semibold text-coral">{activeOrder.priority}</span>
            </div>

            <div className="mt-5 space-y-3">
              {activeOrder.items.map((item) => (
                <div key={item.id} className="flex justify-between rounded-3xl bg-white/45 p-3 dark:bg-white/10">
                  <div>
                    <p className="font-semibold">{item.quantity} × {item.name}</p>
                    {item.notes ? <p className="text-sm text-ink/55 dark:text-white/55">{item.notes}</p> : null}
                  </div>
                  <span>{currency(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>

            <div className="mt-5 space-y-2 border-t border-white/45 pt-5 text-sm dark:border-white/10">
              <div className="flex justify-between"><span>Subtotal</span><span>{currency(activeOrder.subtotal)}</span></div>
              <div className="flex justify-between"><span>Discount</span><span>-{currency(activeOrder.discount)}</span></div>
              <div className="flex justify-between"><span>VAT</span><span>{currency(activeOrder.vat)}</span></div>
              <div className="flex justify-between"><span>Service</span><span>{currency(activeOrder.serviceCharge)}</span></div>
              <div className="flex justify-between text-lg font-semibold"><span>Total</span><span>{currency(total)}</span></div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-2">
              {["Cash", "Card", "Mobile Banking", "Partial"].map((method) => (
                <button key={method} className="min-h-12 rounded-full bg-white/55 text-sm font-semibold dark:bg-white/10">
                  {method}
                </button>
              ))}
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <Button><CreditCard className="size-4" /> Pay</Button>
              <Button variant="secondary"><Printer className="size-4" /> Print</Button>
            </div>

            <div className="print-surface receipt-80 mt-5 rounded-2xl bg-white p-4 text-xs text-ink">
              <div className="text-center">
                <p className="text-lg font-bold">REScafe</p>
                <p>Business Bay, Dhaka</p>
                <p>Invoice {activeOrder.orderNumber}</p>
              </div>
              <div className="my-3 border-y border-dashed border-ink/25 py-2">
                {activeOrder.items.map((item) => (
                  <div key={item.id} className="flex justify-between">
                    <span>{item.quantity}x {item.name}</span>
                    <span>{currency(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>
              <div className="flex justify-between font-bold">
                <span>Grand Total</span>
                <span>{currency(total)}</span>
              </div>
              <p className="mt-3 text-center">Thank you. Powered by Firewall.BD</p>
            </div>
          </GlassPanel>
        </div>
      </SectionShell>
    </PageBackdrop>
  );
}
