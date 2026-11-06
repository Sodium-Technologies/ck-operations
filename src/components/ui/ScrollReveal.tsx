"use client";

import { useEffect } from "react";
import { animate } from "motion";

const REVEAL_SELECTOR = "[data-reveal]";

export function ScrollReveal() {
  useEffect(() => {
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR),
    );
    if (!elements.length) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const animations = new Map<HTMLElement, ReturnType<typeof animate>>();
    const revealElement = (element: HTMLElement, immediate = false) => {
      animations.get(element)?.stop();
      element.dataset.revealState = "visible";
      const delay =
        parseFloat(
          getComputedStyle(element).getPropertyValue("--reveal-delay"),
        ) || 0;
      animations.set(
        element,
        animate(
          element,
          { opacity: 1, translate: "0px 0px" },
          {
            duration: immediate ? 0 : reducedMotion.matches ? 0.22 : 0.75,
            delay: immediate || reducedMotion.matches ? 0 : delay / 1000,
            ease: [0.22, 1, 0.36, 1],
          },
        ),
      );
    };

    const revealAll = () => {
      for (const element of elements) {
        revealElement(element, true);
      }
    };

    if (!("IntersectionObserver" in window)) {
      revealAll();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          revealElement(entry.target as HTMLElement);
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.1 },
    );

    for (const element of elements) {
      const { top } = element.getBoundingClientRect();
      element.dataset.revealState =
        top > window.innerHeight * 0.92 ? "hidden" : "visible";
      if (element.dataset.revealState === "hidden") {
        element.style.opacity = "0";
        element.style.translate = reducedMotion.matches
          ? "0px 0px"
          : "0px 32px";
      }
      observer.observe(element);
    }

    // Keyboard focus should never land on content that is still waiting to reveal.
    const handleFocusIn = (event: FocusEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const reveal = target.closest(REVEAL_SELECTOR) as HTMLElement | null;
      if (!reveal || reveal.dataset.revealState !== "hidden") return;
      revealElement(reveal, true);
      observer.unobserve(reveal);
    };

    const handleMotionChange = () => {
      if (!reducedMotion.matches) return;
      observer.disconnect();
      revealAll();
    };

    document.addEventListener("focusin", handleFocusIn);
    reducedMotion.addEventListener("change", handleMotionChange);

    return () => {
      observer.disconnect();
      for (const animation of animations.values()) animation.stop();
      for (const element of elements) {
        element.style.removeProperty("opacity");
        element.style.removeProperty("translate");
      }
      document.removeEventListener("focusin", handleFocusIn);
      reducedMotion.removeEventListener("change", handleMotionChange);
    };
  }, []);

  return null;
}
