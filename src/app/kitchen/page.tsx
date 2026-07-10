import { Clock, Flame, Utensils } from "lucide-react";
import { PageBackdrop } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { GlassPanel, SectionShell } from "@/components/ui/glass";
import { orders } from "@/lib/data";

const lanes = [
  { status: "new", label: "New", tone: "bg-saffron/20 text-amber-700" },
  { status: "preparing", label: "Preparing", tone: "bg-coral/20 text-coral" },
  { status: "ready", label: "Ready", tone: "bg-fern/20 text-fern" },
  { status: "completed", label: "Completed", tone: "bg-white/50 text-ink/60 dark:bg-white/10 dark:text-white/60" }
];

export default function KitchenPage() {
  return (
    <PageBackdrop>
      <SectionShell className="pt-8">
        <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-ink/50 dark:text-white/50">Kitchen Display System</p>
            <h1 className="mt-2 text-4xl font-semibold sm:text-5xl">Live queue for the kitchen line.</h1>
          </div>
          <div className="flex gap-2">
            <Button variant="secondary"><Clock className="size-4" /> Avg 8m</Button>
            <Button><Flame className="size-4" /> 3 Rush</Button>
          </div>
        </div>

        <div className="grid gap-4 xl:grid-cols-4">
          {lanes.map((lane) => (
            <GlassPanel key={lane.status} className="min-h-[620px] p-4">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-xl font-semibold">{lane.label}</h2>
                <span className={`rounded-full px-3 py-1 text-sm font-semibold ${lane.tone}`}>
                  {orders.filter((order) => order.status === lane.status).length}
                </span>
              </div>

              <div className="space-y-3">
                {orders
                  .filter((order) => order.status === lane.status)
                  .map((order) => (
                    <article key={order.id} className="rounded-[24px] bg-white/55 p-4 shadow-sm dark:bg-white/10">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-sm text-ink/55 dark:text-white/55">{order.type.toUpperCase()}</p>
                          <h3 className="text-2xl font-semibold">{order.orderNumber}</h3>
                        </div>
                        <span className="rounded-full bg-ink px-3 py-1 text-xs font-semibold text-white dark:bg-white dark:text-ink">
                          {order.priority}
                        </span>
                      </div>
                      <div className="mt-3 flex items-center gap-2 text-sm text-ink/60 dark:text-white/60">
                        <Utensils className="size-4" />
                        {order.tableNumber ? `Table ${order.tableNumber}` : "Counter pickup"}
                      </div>
                      <div className="mt-4 space-y-3">
                        {order.items.map((item) => (
                          <div key={item.id} className="rounded-2xl bg-white/60 p-3 dark:bg-black/10">
                            <p className="font-semibold">{item.quantity} × {item.name}</p>
                            {item.notes ? <p className="mt-1 text-sm text-coral">{item.notes}</p> : null}
                          </div>
                        ))}
                      </div>
                      <div className="mt-4 grid grid-cols-2 gap-2">
                        <Button variant="secondary">Print KOT</Button>
                        <Button>Advance</Button>
                      </div>
                    </article>
                  ))}
              </div>
            </GlassPanel>
          ))}
        </div>
      </SectionShell>
    </PageBackdrop>
  );
}
