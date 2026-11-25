import {
  ArrowUpRight,
  BookOpen,
  Building2,
  ChartNoAxesCombined,
  Check,
  WalletCards,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Heading } from "@/components/ui/Heading";
import { site } from "@/content/site";
import { revealDelay } from "@/lib/motion";

type AccountingIcon = (typeof site.services.accounting.groups)[number]["icon"];

const icons: Record<AccountingIcon, LucideIcon> = {
  bookkeeping: BookOpen,
  reporting: ChartNoAxesCombined,
  payroll: WalletCards,
  property: Building2,
};

export function AccountingServices() {
  const { accounting } = site.services;

  return (
    <section
      id="accounting-services"
      aria-labelledby="accounting-services-heading"
      tabIndex={-1}
      className="mt-16 rounded-[1.75rem] border border-sky-200 bg-white shadow-[0_16px_56px_-32px_rgba(8,27,68,0.25)] md:mt-20"
    >
      <div
        data-reveal
        data-tone="dark"
        className="relative isolate overflow-hidden rounded-t-[1.7rem] bg-brand-950 px-6 py-9 text-white md:px-10 md:py-12"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(31,93,184,0.65),transparent_65%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-40 -z-10 size-96 rounded-full border border-sky-200/10 shadow-[0_0_0_48px_rgba(191,221,247,0.04),0_0_0_96px_rgba(191,221,247,0.025)]"
        />
        <span
          aria-hidden="true"
          className="mb-5 block h-1 w-12 rounded-full bg-sky-400"
        />
        <Heading
          as="h3"
          id="accounting-services-heading"
          className="text-balance"
        >
          {accounting.headline}
        </Heading>
      </div>
      <ol className="grid gap-4 p-4 md:grid-cols-2 md:gap-5 md:p-6">
        {accounting.groups.map((group, index) => {
          const Icon = icons[group.icon];
          return (
            <li
              key={group.title}
              data-reveal
              style={revealDelay(index)}
              className="group flex flex-col rounded-2xl border border-sky-200/80 bg-gradient-to-br from-white to-sky-50/70 p-5 hover:border-brand-600/40 hover:shadow-[0_12px_32px_-20px_rgba(1,58,127,0.3)] motion-safe:transition-[border-color,box-shadow] motion-safe:duration-300 sm:p-7 lg:p-8"
            >
              <div className="mb-6 flex items-center justify-between gap-4">
                <span className="flex size-12 items-center justify-center rounded-2xl border border-sky-200 bg-white text-brand-700 shadow-[0_4px_12px_-6px_rgba(1,58,127,0.2)] group-hover:border-brand-600/30 group-hover:bg-brand-700 group-hover:text-white motion-safe:transition-colors motion-safe:duration-300 sm:size-14">
                  <Icon
                    aria-hidden="true"
                    className="size-6"
                    strokeWidth={1.6}
                  />
                </span>
                <span
                  aria-hidden="true"
                  className="font-heading text-heading-mobile font-semibold tabular-nums tracking-tight text-sky-200"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <Heading as="h4" size="subheading" className="text-balance">
                {group.title}
              </Heading>
              <ul className="mt-6 divide-y divide-sky-200/70 border-t border-sky-200/70">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 py-3.5 text-slate-600 last:pb-0"
                  >
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-sky-100 text-brand-700">
                      <Check
                        aria-hidden="true"
                        className="size-3"
                        strokeWidth={2}
                      />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ol>
      <div
        data-reveal
        className="flex justify-center rounded-b-[1.7rem] border-t border-sky-200/70 bg-sky-50/60 px-5 py-6 md:py-7"
      >
        <Button
          href={accounting.cta.href}
          className="group w-full gap-3 sm:w-auto sm:px-7"
        >
          {accounting.cta.label}
          <ArrowUpRight
            aria-hidden="true"
            className="size-4 shrink-0 motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
          />
        </Button>
      </div>
    </section>
  );
}
