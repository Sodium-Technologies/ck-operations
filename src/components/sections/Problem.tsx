import {
  RefreshCw,
  ShieldCheck,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { Section } from "@/components/layout/Section";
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
        <p className={styles.eyebrow}>{problem.eyebrow}</p>
        <h2 id="problem-heading" className={styles.heading}>
          {problem.headline}
        </h2>
        <p className={styles.introduction}>{problem.description}</p>
        <ol className={styles.pressures}>
          {problem.pressures.map((pressure, index) => {
            const Icon = icons[pressure.icon];
            return (
              <li key={pressure.title}>
                <span aria-hidden="true" className={styles.number}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <Icon
                  aria-hidden="true"
                  className={styles.icon}
                  strokeWidth={2}
                />
                <h3 className={styles.title}>{pressure.title}</h3>
                <p className={styles.description}>{pressure.description}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </Section>
  );
}
