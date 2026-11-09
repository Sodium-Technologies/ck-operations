import { Section } from "@/components/layout/Section";
import { Heading } from "@/components/ui/Heading";
import { site } from "@/content/site";
import { revealDelay } from "@/lib/motion";

export function Why() {
  const { why } = site;

  return (
    <Section id="why" tone="tinted" aria-labelledby="why-heading" tabIndex={-1}>
      <div
        data-reveal
        className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-16"
      >
        <div className="lg:col-span-7">
          <p className="mb-4 text-eyebrow-mobile uppercase text-brand-700 md:text-eyebrow">
            {why.eyebrow}
          </p>
          <Heading id="why-heading" className="text-balance">
            {why.headline}
          </Heading>
        </div>
        <p className="max-w-prose text-body-large-mobile text-slate-600 md:text-body-large lg:col-span-5">
          {why.description}
        </p>
      </div>

      <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {why.cards.map((card, index) => (
          <li
            key={card.title}
            data-reveal
            style={revealDelay(index)}
            className="rounded-card border border-sky-200 bg-white p-6 shadow-card motion-safe:transition-[transform,box-shadow,border-color] motion-safe:duration-300 motion-safe:hover:-translate-y-1 hover:border-sky-400 hover:shadow-[0_18px_36px_-30px_rgba(8,27,68,0.4)] md:p-8"
          >
            <p className="text-eyebrow-mobile uppercase text-brand-700 md:text-eyebrow">
              {card.label}
            </p>
            <Heading as="h3" size="subheading" className="mt-4">
              {card.title}
            </Heading>
            <p className="mt-3 max-w-prose text-slate-600">
              {card.description}
            </p>
          </li>
        ))}
      </ul>

      <div
        data-reveal
        style={revealDelay(1, 80)}
        className="mt-8 rounded-card border border-sky-200 bg-white p-6 shadow-card md:p-8"
      >
        <div className="grid gap-4 md:grid-cols-12 md:gap-8">
          <Heading as="h3" size="subheading" className="md:col-span-4">
            {why.callout.title}
          </Heading>
          <p className="max-w-prose text-slate-600 md:col-span-8">
            {why.callout.detail}
          </p>
        </div>
      </div>
    </Section>
  );
}
