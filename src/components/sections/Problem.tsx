import {
  RefreshCw,
  ShieldCheck,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { Section } from "@/components/layout/Section";
import { Heading } from "@/components/ui/Heading";
import { site } from "@/content/site";
import styles from "./Problem.module.css";

type PressureIcon = (typeof site.problem.pressures)[number]["icon"];

const icons: Record<PressureIcon, LucideIcon> = {
  refresh: RefreshCw,
  workflow: Workflow,
  shield: ShieldCheck,
};

export function Problem() {
  const { problem } = site;

  return (
    <Section
      id="problem"
      aria-labelledby="problem-heading"
      tabIndex={-1}
      className={styles.section}
    >
      <div data-reveal className={styles.panel}>
        <p className={`${styles.eyebrow} text-eyebrow-mobile md:text-eyebrow`}>
          {problem.eyebrow}
        </p>
        <Heading
          id="problem-heading"
          className={`${styles.heading} text-balance`}
        >
          {problem.headline}
        </Heading>
        <p
          className={`${styles.introduction} text-body-large-mobile md:text-body-large`}
        >
          {problem.description}
        </p>
        <ol className={styles.pressures}>
          {problem.pressures.map((pressure, index) => {
            const Icon = icons[pressure.icon];
            return (
              <li key={pressure.title}>
                <span
                  aria-hidden="true"
                  className={`${styles.number} text-eyebrow-mobile tabular-nums md:text-eyebrow`}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <Icon
                  aria-hidden="true"
                  className={styles.icon}
                  strokeWidth={2}
                />
                <Heading as="h3" size="subheading" className={styles.title}>
                  {pressure.title}
                </Heading>
                <p className={`${styles.description} text-body`}>
                  {pressure.description}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </Section>
  );
}
