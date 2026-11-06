import type { CSSProperties } from "react";

export function revealDelay(index: number, step = 70): CSSProperties {
  return {
    "--reveal-delay": `${Math.min(index, 4) * step}ms`,
  } as CSSProperties;
}
