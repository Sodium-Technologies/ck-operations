import { Section } from "@/components/layout/Section";
import { Heading } from "@/components/ui/Heading";
import { site } from "@/content/site";
import { revealDelay } from "@/lib/motion";

export function Services() {
  const { services } = site;

  return (
    <Section
      id="services"
      tone="tinted"
      aria-labelledby="services-heading"
      tabIndex={-1}
    >
      <div
        data-reveal
        className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-16"
      >
        <div className="lg:col-span-7">
          <p className="mb-4 text-eyebrow-mobile uppercase text-brand-700 md:text-eyebrow">
            {services.eyebrow}
          </p>
          <Heading id="services-heading" className="text-balance">
            {services.headline}
          </Heading>
        </div>
        <p className="max-w-prose text-body-large-mobile text-slate-600 md:text-body-large lg:col-span-5">
          {services.description}
        </p>
      </div>

      <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {services.packages.map((pkg, index) => (
          <li
            key={pkg.title}
            data-reveal
            style={revealDelay(index)}
            className={`flex h-full flex-col rounded-card border bg-white p-6 shadow-card motion-safe:transition-[transform,box-shadow,border-color] motion-safe:duration-300 motion-safe:hover:-translate-y-1 md:p-8 ${
              pkg.featured
                ? "border-brand-700 ring-1 ring-brand-700 hover:shadow-[0_24px_44px_-30px_rgba(8,27,68,0.5)]"
                : "border-slate-200 hover:border-sky-400 hover:shadow-[0_18px_36px_-30px_rgba(8,27,68,0.4)]"
            }`}
          >
            <p className="text-eyebrow-mobile uppercase text-brand-700 md:text-eyebrow">
              <span aria-hidden="true" className="tabular-nums">
                {pkg.number}
              </span>{" "}
              / {pkg.label}
            </p>
            <Heading as="h3" size="subheading" className="mt-4">
              {pkg.title}
            </Heading>
            <p className="mt-3 max-w-prose text-slate-600">{pkg.description}</p>
            <ul className="mt-6 space-y-3 border-t border-slate-200 pt-5">
              {pkg.items.map((item) => (
                <li key={item} className="flex items-start gap-3 text-ink-900">
                  <span
                    aria-hidden="true"
                    className="mt-2 size-2 shrink-0 rounded-full bg-brand-600"
                  />
                  {item}
                </li>
              ))}
            </ul>
            <a
              href={pkg.link.href}
              className="mt-auto inline-flex min-h-11 items-center gap-2 pt-6 text-caption font-semibold text-brand-700 underline underline-offset-4 rounded-control transition-colors hover:text-brand-600"
            >
              {pkg.link.label}
              <span aria-hidden="true">&rarr;</span>
            </a>
          </li>
        ))}
      </ul>

      <p
        data-reveal
        style={revealDelay(1, 80)}
        className="mt-8 rounded-card border border-sky-200 bg-white p-6 text-slate-600 shadow-card md:px-8"
      >
        <strong className="font-semibold text-brand-950">
          {services.note.label}
        </strong>{" "}
        {services.note.detail}
      </p>
    </Section>
  );
}
