import Image from "next/image";
import { Section } from "@/components/layout/Section";
import { Heading } from "@/components/ui/Heading";
import { site } from "@/content/site";

// Logos with taglines or stacked text need more height to read at the same optical size.
const logoHeightClasses: Record<string, string> = {
  Buildium: "h-10 sm:h-14",
  "Rent Manager": "h-10 sm:h-14",
  QuickBooks: "h-9 sm:h-12",
};

export function Platforms() {
  const { platforms } = site;

  return (
    <Section id="platforms" aria-labelledby="platforms-heading" tabIndex={-1}>
      <div className="mx-auto max-w-prose text-center">
        <p className="mb-4 text-eyebrow-mobile uppercase text-brand-700 md:text-eyebrow">
          {platforms.eyebrow}
        </p>
        <Heading id="platforms-heading" className="text-balance">
          {platforms.headline}
        </Heading>
        <p className="mt-6 text-body-large-mobile text-slate-600 md:text-body-large">
          {platforms.description}
        </p>
      </div>
      <ul className="mt-10 flex flex-wrap justify-center gap-x-4 gap-y-6 border-y border-slate-200 py-8 sm:gap-x-6 md:mt-12 md:py-10">
        {platforms.items.map((platform) => (
          <li
            key={platform.name}
            className="flex min-h-14 w-[calc(50%-0.5rem)] items-center justify-center sm:w-[calc(33.333%-1rem)] lg:w-[calc(25%-1.125rem)]"
          >
            <Image
              src={platform.logo}
              alt={`${platform.name} logo`}
              width={platform.width}
              height={platform.height}
              unoptimized
              className={`${logoHeightClasses[platform.name] ?? "h-8 sm:h-10"} w-auto max-w-full object-contain`}
            />
          </li>
        ))}
      </ul>
      <p className="mx-auto mt-5 max-w-prose text-center text-caption text-slate-600">
        {platforms.note}
      </p>
    </Section>
  );
}
