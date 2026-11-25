import { Button } from "@/components/ui/Button";
import { Heading } from "@/components/ui/Heading";
import { site } from "@/content/site";
import { revealDelay } from "@/lib/motion";

export function AccountingServices() {
  const { accounting } = site.services;

  return (
    <section
      id="accounting-services"
      aria-labelledby="accounting-services-heading"
      tabIndex={-1}
      className="mt-12 border-t border-sky-200 pt-12 md:mt-16 md:pt-16"
    >
      <div data-reveal>
        <Heading as="h3" id="accounting-services-heading">
          {accounting.headline}
        </Heading>
      </div>
      <ol className="mt-8 grid gap-6 md:grid-cols-2">
        {accounting.groups.map((group, index) => (
          <li
            key={group.title}
            data-reveal
            style={revealDelay(index)}
            className="rounded-card border border-sky-200 bg-white p-6 shadow-card md:p-8"
          >
            <Heading as="h4" size="subheading">
              <span aria-hidden="true">{index + 1}. </span>
              {group.title}
            </Heading>
            <ul className="mt-5 space-y-3">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-slate-600"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 size-2 shrink-0 rounded-full bg-brand-600"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
      <div data-reveal className="mt-8">
        <Button href={accounting.cta.href} className="w-full sm:w-auto">
          {accounting.cta.label}
        </Button>
      </div>
    </section>
  );
}
