import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { Container } from "./Container";
import { MobileNav } from "./MobileNav";
import { HeaderSurface } from "./HeaderSurface";
import Image from "next/image";
import Link from "next/link";

export function Header() {
  return (
    <HeaderSurface>
      <Container className="flex min-h-24 items-center justify-between gap-4 py-4 md:gap-6">
        <Link
          href="#top"
          aria-label={site.brand.homeLabel}
          className="flex min-h-11 shrink-0 items-center gap-2 rounded-control text-brand-700 transition-colors duration-300 group-data-[theme=dark]/header:text-white group-data-[theme=dark]/header:focus-visible:outline-sky-400 sm:gap-3"
        >
          <span
            aria-hidden="true"
            className="relative block h-12 w-[3.6rem] shrink-0"
          >
            <Image
              src="/images/logo-mark-white.png"
              alt=""
              width={120}
              height={101}
              className="absolute inset-0 h-12 w-auto opacity-100 transition-opacity duration-300 group-data-[theme=light]/header:opacity-0"
              priority
            />
            <Image
              src="/images/logo-mark-navy.png"
              alt=""
              width={120}
              height={101}
              className="absolute inset-0 h-12 w-auto opacity-0 transition-opacity duration-300 group-data-[theme=light]/header:opacity-100"
              priority
            />
          </span>
          <span className="flex flex-col justify-center">
            <span className="font-heading text-lg font-bold tracking-tight sm:text-xl">
              {site.brand.wordmark}
            </span>
            <span className="text-eyebrow-mobile uppercase md:text-eyebrow">
              {site.brand.descriptor}
            </span>
          </span>
        </Link>
        <nav
          aria-label={site.accessibility.primaryNav}
          className="hidden md:block"
        >
          <ul className="flex items-center gap-5 lg:gap-8">
            {site.navigation.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-flex min-h-11 items-center rounded-control text-caption text-slate-600 underline-offset-4 transition-colors duration-200 hover:text-brand-700 hover:underline group-data-[theme=dark]/header:text-sky-200 group-data-[theme=dark]/header:hover:text-white group-data-[theme=dark]/header:focus-visible:outline-sky-400"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <Button
                href={site.primaryCta.href}
                className="group-data-[theme=dark]/header:border-white group-data-[theme=dark]/header:bg-white group-data-[theme=dark]/header:text-brand-950 group-data-[theme=dark]/header:hover:border-sky-200 group-data-[theme=dark]/header:hover:bg-sky-200 group-data-[theme=dark]/header:focus-visible:outline-sky-400"
              >
                {site.primaryCta.label}
              </Button>
            </li>
          </ul>
        </nav>
        <MobileNav />
      </Container>
    </HeaderSurface>
  );
}
