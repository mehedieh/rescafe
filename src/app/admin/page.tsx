import {
  BarChart3,
  Boxes,
  GalleryHorizontal,
  LogOut,
  PackagePlus,
  Settings,
  ShieldCheck,
  Snowflake,
  Users
} from "lucide-react";
import { CategoryBars, RevenueArea } from "@/components/charts";
import { PageBackdrop } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { GlassPanel, SectionShell } from "@/components/ui/glass";
import { categories, metrics, products } from "@/lib/data";
import { currency } from "@/lib/utils";

const modules = [
  "Dashboard",
  "Products",
  "Categories",
  "Orders",
  "Customers",
  "Inventory",
  "Analytics",
  "Loyalty",
  "Gallery",
  "Staff",
  "Reports",
  "Settings",
  "User Management"
];

export default function AdminPage() {
  return (
    <PageBackdrop>
      <SectionShell className="pt-8">
        <div className="grid gap-5 xl:grid-cols-[280px_1fr]">
          <GlassPanel className="h-fit p-4 xl:sticky xl:top-24">
            <div className="flex items-center gap-3 rounded-[24px] bg-white/55 p-3 dark:bg-white/10">
              <span className="grid size-11 place-items-center rounded-2xl bg-ink text-white dark:bg-white dark:text-ink">
                <Snowflake className="size-5" />
              </span>
              <div>
                <h1 className="font-semibold">Snowy CRM</h1>
                <p className="text-xs text-ink/55 dark:text-white/55">Owner workspace</p>
              </div>
            </div>
            <nav className="mt-4 grid gap-1" aria-label="Snowy CRM modules">
              {modules.map((module, index) => (
                <button
                  key={module}
                  className={`rounded-full px-4 py-3 text-left text-sm font-semibold transition ${index === 0 ? "bg-ink text-white dark:bg-white dark:text-ink" : "hover:bg-white/55 dark:hover:bg-white/10"}`}
                >
                  {module}
                </button>
              ))}
              <button className="mt-2 flex items-center gap-2 rounded-full px-4 py-3 text-left text-sm font-semibold text-coral hover:bg-coral/10">
                <LogOut className="size-4" /> Logout
              </button>
            </nav>
          </GlassPanel>

          <div className="space-y-5">
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-ink/50 dark:text-white/50">Admin Dashboard</p>
                <h2 className="mt-2 text-4xl font-semibold sm:text-5xl">Operations, CRM, and analytics.</h2>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button variant="secondary"><GalleryHorizontal className="size-4" /> Upload Gallery</Button>
                <Button><PackagePlus className="size-4" /> New Product</Button>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-4">
              {metrics.map((metric) => (
                <GlassPanel key={metric.label} className="p-5">
                  <p className="text-sm text-ink/55 dark:text-white/55">{metric.label}</p>
                  <p className="mt-2 text-3xl font-semibold">{metric.value}</p>
                  <p className="mt-1 text-sm font-semibold text-fern">{metric.delta}</p>
                </GlassPanel>
              ))}
            </div>

            <div className="grid gap-5 xl:grid-cols-[1.2fr_.8fr]">
              <GlassPanel className="p-5">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="text-xl font-semibold">Revenue Trends</h3>
                  <BarChart3 className="size-5 text-ink/45 dark:text-white/45" />
                </div>
                <RevenueArea />
              </GlassPanel>
              <GlassPanel className="p-5">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="text-xl font-semibold">Sales by Category</h3>
                  <Boxes className="size-5 text-ink/45 dark:text-white/45" />
                </div>
                <CategoryBars />
              </GlassPanel>
            </div>

            <div className="grid gap-5 xl:grid-cols-[1fr_360px]">
              <GlassPanel className="overflow-hidden">
                <div className="flex items-center justify-between p-5">
                  <h3 className="text-xl font-semibold">Product CMS</h3>
                  <div className="flex gap-2">
                    <Button variant="secondary">Filter</Button>
                    <Button variant="secondary">Sort</Button>
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[720px] text-left text-sm">
                    <thead className="bg-white/45 text-ink/55 dark:bg-white/10 dark:text-white/55">
                      <tr>
                        <th className="p-4">Product</th>
                        <th className="p-4">SKU</th>
                        <th className="p-4">Category</th>
                        <th className="p-4">Price</th>
                        <th className="p-4">Availability</th>
                        <th className="p-4">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {products.map((product) => (
                        <tr key={product.id} className="border-t border-white/35 dark:border-white/10">
                          <td className="p-4 font-semibold">{product.name}</td>
                          <td className="p-4 text-ink/60 dark:text-white/60">{product.sku}</td>
                          <td className="p-4">{categories.find((category) => category.id === product.categoryId)?.name}</td>
                          <td className="p-4">{currency(product.discountPrice ?? product.price)}</td>
                          <td className="p-4">
                            <span className="rounded-full bg-fern/15 px-3 py-1 text-xs font-semibold text-fern">Available</span>
                          </td>
                          <td className="p-4 text-ink/60 dark:text-white/60">Edit · Duplicate · Archive</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </GlassPanel>

              <div className="space-y-5">
                <GlassPanel className="p-5">
                  <h3 className="text-xl font-semibold">Inventory Alerts</h3>
                  <div className="mt-4 space-y-3">
                    {["Coffee beans", "Salmon", "Thermal rolls"].map((item, index) => (
                      <div key={item} className="flex items-center justify-between rounded-2xl bg-white/50 p-3 dark:bg-white/10">
                        <span>{item}</span>
                        <span className={index === 0 ? "text-coral" : "text-saffron"}>{index === 0 ? "Critical" : "Low"}</span>
                      </div>
                    ))}
                  </div>
                </GlassPanel>
                <GlassPanel className="p-5">
                  <h3 className="text-xl font-semibold">Security</h3>
                  <div className="mt-4 space-y-3 text-sm text-ink/65 dark:text-white/65">
                    <p className="flex gap-2"><ShieldCheck className="size-4 text-fern" /> RLS policies enabled for tenant data.</p>
                    <p className="flex gap-2"><Users className="size-4 text-fern" /> Role-based access for owner, manager, cashier, and kitchen.</p>
                    <p className="flex gap-2"><Settings className="size-4 text-fern" /> Storage uploads restricted to admin roles.</p>
                  </div>
                </GlassPanel>
              </div>
            </div>
          </div>
        </div>
      </SectionShell>
    </PageBackdrop>
  );
}
