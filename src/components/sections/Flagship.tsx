import { Fragment } from "react";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { Heading } from "@/components/ui/Heading";
import { site } from "@/content/site";
import { revealDelay } from "@/lib/motion";

export function Flagship() {
  const { flagship } = site;

  return (
    <Section id="pm-solution" aria-labelledby="flagship-heading" tabIndex={-1}>
      <div
        data-reveal
        className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-16"
      >
        <div className="lg:col-span-7">
          <p className="mb-4 text-eyebrow-mobile uppercase text-brand-700 md:text-eyebrow">
            {flagship.eyebrow}
          </p>
          <Heading id="flagship-heading" className="text-balance">
            {flagship.headline}
          </Heading>
        </div>
        <p className="max-w-prose text-body-large-mobile text-slate-600 md:text-body-large lg:col-span-5">
          {flagship.description}
        </p>
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:items-stretch">
        {flagship.cards.map((card, index) => (
          <Fragment key={card.title}>
            {index === 1 && (
              <div
                aria-hidden="true"
                className="hidden items-center justify-center lg:flex"
              >
                <span className="flex size-12 items-center justify-center rounded-full border border-sky-200 bg-sky-50 font-heading text-2xl leading-none text-brand-700">
                  +
                </span>
              </div>
            )}
            <article
              data-reveal
              style={revealDelay(index)}
              className="h-full rounded-card border border-sky-200 bg-white p-6 shadow-card md:p-8"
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
              <ul className="mt-6 space-y-3 border-t border-slate-200 pt-5">
                {card.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-ink-900"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 size-2 shrink-0 rounded-full bg-brand-600"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          </Fragment>
        ))}
      </div>

      <div
        data-reveal
        style={revealDelay(1, 80)}
        className="mt-8 rounded-card border border-sky-200 bg-sky-50 p-6 md:flex md:items-center md:justify-between md:gap-8 md:p-8"
      >
        <div className="max-w-2xl">
          <p className="font-heading text-subheading-mobile font-semibold text-brand-950 md:text-subheading">
            {flagship.callout.title}
          </p>
          <p className="mt-2 text-slate-600">{flagship.callout.detail}</p>
        </div>
        <Button
          href={flagship.callout.cta.href}
          className="mt-6 shrink-0 md:mt-0"
        >
          {flagship.callout.cta.label}
        </Button>
      </div>
    </Section>
  );
}
