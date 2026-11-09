import { Section } from "@/components/layout/Section";
import { Heading } from "@/components/ui/Heading";
import { site } from "@/content/site";
import { revealDelay } from "@/lib/motion";

export function Solution() {
  const { solution } = site;

  return (
    <Section
      id="how"
      tone="dark"
      aria-labelledby="solution-heading"
      tabIndex={-1}
    >
      <div
        data-reveal
        className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-16"
      >
        <div className="lg:col-span-7">
          <p className="mb-4 flex items-center gap-3 text-eyebrow-mobile uppercase text-sky-400 md:text-eyebrow">
            <span aria-hidden="true" className="h-px w-8 bg-sky-400" />
            {solution.eyebrow}
          </p>
          <Heading id="solution-heading" className="text-balance">
            {solution.headline}
          </Heading>
        </div>
        <p className="max-w-prose text-body-large-mobile text-sky-200 md:text-body-large lg:col-span-5">
          {solution.description}
        </p>
      </div>

      <div
        data-reveal
        style={revealDelay(1, 80)}
        className="mt-12 overflow-hidden rounded-card border border-sky-200/25 bg-white/5 shadow-card"
      >
        <ol className="grid md:grid-cols-3">
          {solution.steps.map((step, index) => (
            <li
              key={step.title}
              className={`p-6 md:p-8 lg:p-10 ${
                index > 0
                  ? "border-t border-sky-200/25 md:border-l md:border-t-0"
                  : ""
              }`}
            >
              <span
                aria-hidden="true"
                className="text-eyebrow-mobile tabular-nums text-sky-400 md:text-eyebrow"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="mt-4 text-eyebrow-mobile uppercase text-sky-400 md:text-eyebrow">
                {step.label}
              </p>
              <Heading as="h3" size="subheading" className="mt-3">
                {step.title}
              </Heading>
              <p className="mt-3 max-w-prose text-sky-200">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
        <div className="border-t border-sky-200/25 px-6 py-6 md:px-8 lg:px-10">
          <p className="font-heading font-semibold text-white">
            {solution.closing}
          </p>
        </div>
      </div>
    </Section>
  );
}
