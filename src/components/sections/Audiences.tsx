import { Section } from "@/components/layout/Section";
import { Heading } from "@/components/ui/Heading";
import { site } from "@/content/site";
import { revealDelay } from "@/lib/motion";

export function Audiences() {
  const { audiences } = site;

  return (
    <Section
      id="audiences"
      tone="tinted"
      aria-labelledby="audiences-heading"
      tabIndex={-1}
    >
      <div
        data-reveal
        className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-16"
      >
        <div className="lg:col-span-7">
          <p className="mb-4 text-eyebrow-mobile uppercase text-brand-700 md:text-eyebrow">
            {audiences.eyebrow}
          </p>
          <Heading id="audiences-heading" className="text-balance">
            {audiences.headline}
          </Heading>
        </div>
        <p className="max-w-prose text-body-large-mobile text-slate-600 md:text-body-large lg:col-span-5">
          {audiences.description}
        </p>
      </div>
      <ul className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {audiences.cards.map((card, index) => (
          <li
            key={card.title}
            data-reveal
            style={revealDelay(index)}
            className="group rounded-card border border-sky-200 bg-white p-6 shadow-card motion-safe:transition-[transform,box-shadow,border-color] motion-safe:duration-300 motion-safe:hover:-translate-y-1 hover:border-sky-400 hover:shadow-[0_18px_36px_-30px_rgba(8,27,68,0.4)] md:p-8"
          >
            <span
              aria-hidden="true"
              className="text-eyebrow-mobile tabular-nums text-brand-700 md:text-eyebrow"
            >
              {String(index + 1).padStart(2, "0")}
            </span>
            <Heading as="h3" size="subheading" className="mt-4">
              {card.title}
            </Heading>
            <p className="mt-3 max-w-prose text-slate-600">
              {card.description}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
