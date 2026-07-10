import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  LockKeyhole,
  Radio,
  ReceiptText,
  ShieldCheck,
  Sparkles,
  TabletSmartphone,
  UploadCloud
} from "lucide-react";
import { PageBackdrop } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { GlassPanel, SectionShell } from "@/components/ui/glass";
import { categories, metrics, products } from "@/lib/data";
import { currency } from "@/lib/utils";

const features = [
  { icon: TabletSmartphone, title: "Touch-first POS", copy: "Fast cashier workflows for tables, delivery, QR orders, split bills, refunds, and partial payments." },
  { icon: Radio, title: "Realtime sync", copy: "Supabase Realtime keeps menus, POS, KDS, CRM, inventory, loyalty, and reports synchronized." },
  { icon: UploadCloud, title: "Storage CMS", copy: "Drag-and-drop product galleries with Supabase Storage URLs and metadata saved atomically." },
  { icon: ShieldCheck, title: "RLS security", copy: "Role-aware policies, protected buckets, secure sessions, and admin-only management workflows." }
];

const faqs = [
  ["Can REScafe support multiple branches?", "Yes. The schema includes branch-ready ownership fields for products, staff, inventory, reports, and settings."],
  ["Does the POS work offline?", "The POS shell includes an offline queue architecture so orders can be held locally and synchronized when connectivity returns."],
  ["Which printers are supported?", "Browser print layouts are included for 58mm, 80mm, A4 invoices, receipts, duplicate receipts, and kitchen tickets."]
];

export default function HomePage() {
  return (
    <PageBackdrop>
      <SectionShell className="pt-8 md:pt-16">
        <div className="grid gap-8 lg:grid-cols-[1.02fr_.98fr] lg:items-center">
          <div className="max-w-3xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/60 bg-white/55 px-4 py-2 text-sm font-semibold shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-white/10">
              <Sparkles className="size-4 text-fern" />
              Apple-inspired restaurant command center
            </div>
            <h1 className="text-balance text-5xl font-semibold leading-[1.02] tracking-normal sm:text-6xl lg:text-7xl">
              REScafe
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-ink/70 dark:text-white/70">
              A premium SaaS ecosystem for customer ordering, restaurant POS,
              kitchen display, and Snowy CRM, built around secure Supabase
              realtime data and a liquid-glass interface.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/order">
                <Button>
                  Start ordering <ArrowRight className="size-4" />
                </Button>
              </Link>
              <Link href="/admin/login">
                <Button variant="secondary">Admin Login</Button>
              </Link>
            </div>
          </div>

          <GlassPanel className="p-3">
            <div className="rounded-[24px] bg-ink p-4 text-white">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="text-sm text-white/60">Live service</p>
                  <h2 className="text-2xl font-semibold">Table A7</h2>
                </div>
                <span className="rounded-full bg-fern/20 px-3 py-1 text-sm text-aurora">Preparing</span>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {products.slice(0, 4).map((product) => (
                  <div key={product.id} className="rounded-[22px] bg-white/10 p-3">
                    <Image
                      src={product.thumbnail}
                      alt={product.name}
                      width={260}
                      height={170}
                      className="h-32 w-full rounded-2xl object-cover"
                    />
                    <div className="mt-3 flex items-start justify-between gap-3">
                      <div>
                        <p className="font-semibold">{product.name}</p>
                        <p className="text-sm text-white/55">{product.preparationTime} min</p>
                      </div>
                      <span className="font-semibold text-aurora">{currency(product.discountPrice ?? product.price)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </GlassPanel>
        </div>
      </SectionShell>

      <SectionShell id="features">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-ink/50 dark:text-white/50">Features</p>
            <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">One synchronized restaurant ecosystem.</h2>
          </div>
          <Link href="/pos" className="font-semibold text-ink/70 hover:text-ink dark:text-white/70 dark:hover:text-white">
            Open Restaurant POS
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <GlassPanel key={feature.title} className="p-6">
                <Icon className="size-7" />
                <h3 className="mt-5 text-xl font-semibold">{feature.title}</h3>
                <p className="mt-3 text-sm leading-6 text-ink/65 dark:text-white/65">{feature.copy}</p>
              </GlassPanel>
            );
          })}
        </div>
      </SectionShell>

      <SectionShell id="ecosystem">
        <div className="grid gap-5 lg:grid-cols-3">
          {["Customer Ordering", "Restaurant POS", "Snowy CRM"].map((app, index) => (
            <GlassPanel key={app} className="p-6">
              <div className="mb-8 flex items-center justify-between">
                <h3 className="text-2xl font-semibold">{app}</h3>
                <span className="grid size-10 place-items-center rounded-full bg-white/70 font-semibold dark:bg-white/10">
                  {index + 1}
                </span>
              </div>
              <ul className="space-y-3 text-sm text-ink/70 dark:text-white/70">
                {[
                  "Realtime product and category updates",
                  "Role-protected workflows",
                  "Responsive desktop, tablet, and touchscreen UI",
                  "Shared analytics and customer history"
                ].map((item) => (
                  <li key={item} className="flex gap-2">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-fern" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </GlassPanel>
          ))}
        </div>
      </SectionShell>

      <SectionShell id="screenshots">
        <GlassPanel className="grid gap-6 p-6 lg:grid-cols-[.75fr_1.25fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-ink/50 dark:text-white/50">Screenshots</p>
            <h2 className="mt-3 text-3xl font-semibold">Liquid glass surfaces for high-volume service.</h2>
            <p className="mt-4 text-ink/65 dark:text-white/65">
              Dense operational screens stay scan-friendly with floating controls,
              generous hit targets, skeleton states, and accessible contrast.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {categories.map((category) => (
              <div key={category.id} className="relative min-h-44 overflow-hidden rounded-[24px]">
                <Image src={category.image} alt={category.name} fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <p className="text-xl font-semibold">{category.name}</p>
                  <p className="text-sm text-white/72">{category.productCount} products</p>
                </div>
              </div>
            ))}
          </div>
        </GlassPanel>
      </SectionShell>

      <SectionShell id="pricing">
        <div className="grid gap-4 lg:grid-cols-3">
          {["Launch", "Scale", "Enterprise"].map((plan, index) => (
            <GlassPanel key={plan} className="p-6">
              <h3 className="text-2xl font-semibold">{plan}</h3>
              <p className="mt-3 text-4xl font-semibold">{index === 2 ? "Custom" : `$${[99, 249][index]}`}</p>
              <p className="mt-2 text-sm text-ink/60 dark:text-white/60">per branch / month</p>
              <Button className="mt-6 w-full" variant={index === 1 ? "primary" : "secondary"}>
                Request demo
              </Button>
            </GlassPanel>
          ))}
        </div>
      </SectionShell>

      <SectionShell>
        <div className="grid gap-4 md:grid-cols-4">
          {metrics.map((metric) => (
            <GlassPanel key={metric.label} className="p-5">
              <p className="text-sm text-ink/55 dark:text-white/55">{metric.label}</p>
              <p className="mt-2 text-3xl font-semibold">{metric.value}</p>
              <p className="mt-1 text-sm font-semibold text-fern">{metric.delta}</p>
            </GlassPanel>
          ))}
        </div>
      </SectionShell>

      <SectionShell id="faq">
        <div className="grid gap-4 lg:grid-cols-[.7fr_1.3fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-ink/50 dark:text-white/50">FAQ</p>
            <h2 className="mt-3 text-3xl font-semibold">Built for serious restaurant operations.</h2>
          </div>
          <div className="space-y-3">
            {faqs.map(([question, answer]) => (
              <GlassPanel key={question} className="p-5">
                <h3 className="font-semibold">{question}</h3>
                <p className="mt-2 text-sm leading-6 text-ink/65 dark:text-white/65">{answer}</p>
              </GlassPanel>
            ))}
          </div>
        </div>
      </SectionShell>

      <SectionShell id="contact" className="pb-10">
        <GlassPanel className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-3xl font-semibold">Ready to modernize service?</h2>
            <p className="mt-2 text-ink/65 dark:text-white/65">Start with ordering, POS, KDS, and Snowy CRM on one Supabase backend.</p>
          </div>
          <div className="flex gap-3">
            <Button>
              <ReceiptText className="size-4" /> Request demo
            </Button>
            <Button variant="secondary">
              <LockKeyhole className="size-4" /> Admin Login
            </Button>
          </div>
        </GlassPanel>
      </SectionShell>

      <footer className="px-4 pb-8 text-center text-sm text-ink/55 dark:text-white/55">
        Developed by Mehedi Ackerman · Powered by Firewall.BD · © 2026 All Rights Reserved
      </footer>
    </PageBackdrop>
  );
}
