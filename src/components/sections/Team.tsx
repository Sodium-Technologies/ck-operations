"use client";

import {
  useEffect,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
  type PointerEvent,
  type TouchEvent,
} from "react";
import { AnimatePresence, motion } from "motion/react";
import { Section } from "@/components/layout/Section";
import { Heading } from "@/components/ui/Heading";
import { site } from "@/content/site";
import { revealDelay } from "@/lib/motion";

const easeOut = [0.22, 1, 0.36, 1] as const;
const cardSpring = {
  type: "spring" as const,
  stiffness: 170,
  damping: 24,
  mass: 0.9,
};

type PortraitTheme = {
  background: string;
  ringOne: string;
  ringTwo: string;
  beam: string;
};

const portraitThemes: PortraitTheme[] = [
  {
    background:
      "radial-gradient(120% 90% at 12% 8%, rgba(144,208,243,0.62) 0%, rgba(144,208,243,0) 55%), radial-gradient(100% 90% at 92% 28%, rgba(31,93,184,0.9) 0%, rgba(31,93,184,0) 62%), linear-gradient(155deg, #081B44 0%, #013A7F 55%, #1F5DB8 100%)",
    ringOne: "-right-16 -top-16 size-56",
    ringTwo: "-left-20 bottom-16 size-64",
    beam: "-left-1/3 top-[58%]",
  },
  {
    background:
      "radial-gradient(120% 100% at 82% 6%, rgba(227,240,252,0.4) 0%, rgba(227,240,252,0) 52%), radial-gradient(90% 90% at 8% 82%, rgba(144,208,243,0.55) 0%, rgba(144,208,243,0) 60%), linear-gradient(200deg, #013A7F 0%, #081B44 100%)",
    ringOne: "-left-20 top-10 size-60",
    ringTwo: "-right-24 bottom-20 size-60",
    beam: "-right-1/3 top-[42%]",
  },
  {
    background:
      "radial-gradient(100% 100% at 50% 0%, rgba(191,221,247,0.5) 0%, rgba(191,221,247,0) 58%), radial-gradient(90% 70% at 14% 90%, rgba(31,93,184,0.7) 0%, rgba(31,93,184,0) 60%), linear-gradient(180deg, #1F5DB8 0%, #081B44 100%)",
    ringOne: "-right-24 top-1/3 size-64",
    ringTwo: "-left-16 -bottom-16 size-56",
    beam: "-left-1/4 top-[36%]",
  },
  {
    background:
      "radial-gradient(80% 80% at 18% 18%, rgba(191,221,247,0.5) 0%, rgba(191,221,247,0) 55%), radial-gradient(90% 90% at 86% 78%, rgba(31,93,184,0.75) 0%, rgba(31,93,184,0) 60%), linear-gradient(135deg, #081B44 0%, #013A7F 100%)",
    ringOne: "-left-16 -top-20 size-64",
    ringTwo: "-right-20 bottom-12 size-56",
    beam: "-right-1/4 top-[60%]",
  },
  {
    background:
      "radial-gradient(120% 80% at 90% 8%, rgba(144,208,243,0.6) 0%, rgba(144,208,243,0) 55%), radial-gradient(80% 80% at 8% 80%, rgba(31,93,184,0.8) 0%, rgba(31,93,184,0) 60%), linear-gradient(165deg, #013A7F 0%, #081B44 70%, #1F5DB8 100%)",
    ringOne: "-right-20 -top-10 size-60",
    ringTwo: "-left-24 bottom-24 size-64",
    beam: "-left-1/3 top-[46%]",
  },
  {
    background:
      "radial-gradient(110% 100% at 10% 92%, rgba(144,208,243,0.55) 0%, rgba(144,208,243,0) 58%), radial-gradient(80% 60% at 82% 12%, rgba(227,240,252,0.38) 0%, rgba(227,240,252,0) 55%), linear-gradient(145deg, #081B44 0%, #1F5DB8 100%)",
    ringOne: "-left-20 top-1/4 size-64",
    ringTwo: "-right-16 -bottom-20 size-60",
    beam: "-right-1/3 top-[34%]",
  },
];

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2);
}

function relativeOffset(index: number, active: number, length: number) {
  const half = Math.floor(length / 2);
  return ((index - active + length + half) % length) - half;
}

export function Team() {
  const { team } = site;
  const count = team.members.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocusWithin, setIsFocusWithin] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isInView, setIsInView] = useState(true);
  const [isDocumentVisible, setIsDocumentVisible] = useState(true);
  const regionRef = useRef<HTMLDivElement>(null);
  const remainingRef = useRef(6000);
  const startedAtRef = useRef<number | null>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const activeMember = team.members[activeIndex];
  const autoplayActive =
    !isPaused &&
    !isHovered &&
    !isFocusWithin &&
    !prefersReducedMotion &&
    isInView &&
    isDocumentVisible;

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPrefersReducedMotion(query.matches);

    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const node = regionRef.current;
    if (!node || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.2 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const update = () =>
      setIsDocumentVisible(document.visibilityState === "visible");

    update();
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);

  useEffect(() => {
    if (!autoplayActive) {
      if (startedAtRef.current !== null) {
        remainingRef.current = Math.max(
          0,
          remainingRef.current - (performance.now() - startedAtRef.current),
        );
        startedAtRef.current = null;
      }
      return;
    }

    startedAtRef.current = performance.now();
    const timeout = window.setTimeout(() => {
      remainingRef.current = 6000;
      startedAtRef.current = null;
      setActiveIndex((current) => (current + 1) % count);
    }, remainingRef.current);

    return () => {
      window.clearTimeout(timeout);
      if (startedAtRef.current !== null) {
        remainingRef.current = Math.max(
          0,
          remainingRef.current - (performance.now() - startedAtRef.current),
        );
        startedAtRef.current = null;
      }
    };
  }, [activeIndex, autoplayActive, count]);

  function resetAutoplayClock() {
    remainingRef.current = 6000;
    startedAtRef.current = null;
  }

  function goTo(index: number) {
    resetAutoplayClock();
    setActiveIndex(((index % count) + count) % count);
  }

  function goBy(direction: number) {
    resetAutoplayClock();
    setActiveIndex((current) => (current + direction + count) % count);
  }

  function togglePause() {
    const next = !isPaused;
    setIsPaused(next);
    // Resuming should take effect immediately even if focus stays on the button.
    if (!next) setIsFocusWithin(false);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goBy(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      goBy(1);
    }
  }

  function handleBlur(event: FocusEvent<HTMLDivElement>) {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setIsFocusWithin(false);
    }
  }

  function handlePointerEnter(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "mouse") setIsHovered(true);
  }

  function handlePointerLeave(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "mouse") setIsHovered(false);
  }

  function handleTouchStart(event: TouchEvent<HTMLDivElement>) {
    const touch = event.touches[0];
    touchStart.current = touch ? { x: touch.clientX, y: touch.clientY } : null;
  }

  function handleTouchEnd(event: TouchEvent<HTMLDivElement>) {
    const start = touchStart.current;
    if (!start) return;

    const touch = event.changedTouches[0];
    touchStart.current = null;
    if (!touch) return;

    const deltaX = touch.clientX - start.x;
    const deltaY = touch.clientY - start.y;

    if (Math.abs(deltaX) > 44 && Math.abs(deltaX) > Math.abs(deltaY) * 1.2) {
      goBy(deltaX < 0 ? 1 : -1);
    }
  }

  return (
    <Section
      id="team"
      tone="tinted"
      aria-labelledby="team-heading"
      tabIndex={-1}
    >
      <div data-reveal className="max-w-prose">
        <p className="mb-4 text-eyebrow-mobile uppercase text-brand-700 md:text-eyebrow">
          {team.eyebrow}
        </p>
        <Heading id="team-heading" className="text-balance">
          {team.headline}
        </Heading>
        <p className="mt-6 text-body-large-mobile text-slate-600 md:text-body-large">
          {team.description}
        </p>
      </div>

      <div
        ref={regionRef}
        data-reveal
        style={revealDelay(1, 80)}
        role="region"
        aria-roledescription="carousel"
        aria-label={team.controls.label}
        className="mx-auto mt-10 max-w-[56rem] md:mt-12"
        onKeyDown={handleKeyDown}
        onFocus={() => setIsFocusWithin(true)}
        onBlur={handleBlur}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
      >
        <div className="relative flex flex-wrap items-center justify-between gap-3 border-b border-sky-200 pb-3">
          <p className="text-caption font-semibold text-brand-950">
            {team.controls.label}
          </p>
          <div className="flex items-center gap-4">
            <p
              aria-hidden="true"
              className="text-caption tabular-nums text-slate-600"
            >
              {String(activeIndex + 1).padStart(2, "0")}
              <span className="mx-1 text-sky-400">/</span>
              {String(count).padStart(2, "0")}
            </p>
            <button
              type="button"
              aria-pressed={isPaused}
              aria-label={isPaused ? team.controls.resume : team.controls.pause}
              onClick={togglePause}
              className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-control border border-brand-700 px-3 text-caption font-semibold text-brand-700 transition-colors hover:bg-white motion-reduce:hidden sm:px-4"
            >
              {isPaused ? (
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  className="size-4"
                  fill="currentColor"
                >
                  <path d="M6.75 4.5a1 1 0 0 1 1.5-.86l7 4.5a1 1 0 0 1 0 1.72l-7 4.5a1 1 0 0 1-1.5-.86V4.5Z" />
                </svg>
              ) : (
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  className="size-4"
                  fill="currentColor"
                >
                  <rect x="5" y="4" width="3.5" height="12" rx="1" />
                  <rect x="11.5" y="4" width="3.5" height="12" rx="1" />
                </svg>
              )}
              <span className="hidden sm:inline">
                {isPaused ? team.controls.resume : team.controls.pause}
              </span>
            </button>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="relative h-0.5 overflow-hidden bg-sky-200/70 motion-reduce:hidden"
        >
          <span
            key={activeIndex}
            className="block h-full w-full origin-left bg-gradient-to-r from-brand-700 via-brand-600 to-sky-400 motion-safe:animate-carousel-progress"
            style={{
              animationPlayState: autoplayActive ? "running" : "paused",
            }}
          />
        </div>

        <div className="relative mt-6 md:mt-8">
          <div
            className="relative touch-pan-y overflow-hidden py-4 md:py-6"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={() => {
              touchStart.current = null;
            }}
          >
            <div
              className="relative mx-auto aspect-[4/5] w-[72vw] max-w-[18rem] sm:w-[19rem] sm:max-w-none md:w-[17.5rem] lg:w-[21rem] xl:w-[22rem]"
              style={{ perspective: "1200px" }}
            >
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-[110%] w-[135%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
                initial={false}
                animate={
                  prefersReducedMotion
                    ? { opacity: 0.55 }
                    : isInView
                      ? { opacity: [0.45, 0.72, 0.45] }
                      : { opacity: 0.5 }
                }
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : {
                        duration: 9,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }
                }
                style={{
                  background:
                    "radial-gradient(circle at center, rgba(144,208,243,0.55) 0%, rgba(31,93,184,0.28) 45%, rgba(31,93,184,0) 72%)",
                }}
              />
              {team.members.map((member, index) => {
                const offset = relativeOffset(index, activeIndex, count);
                const isActive = offset === 0;
                const isAdjacent = Math.abs(offset) === 1;
                const theme = portraitThemes[index % portraitThemes.length];
                const cardScale = isActive ? 1 : isAdjacent ? 0.7 : 0.55;

                return (
                  <motion.div
                    key={member.name}
                    aria-hidden={!isActive}
                    className="absolute left-1/2 top-0 h-full w-full"
                    initial={false}
                    animate={{
                      x: `calc(-50% + ${offset * (prefersReducedMotion ? 90 : 88)}%)`,
                      y: isActive || prefersReducedMotion ? 0 : 14,
                      rotateY: prefersReducedMotion ? 0 : offset * -7,
                      scale: cardScale,
                      opacity: isActive ? 1 : isAdjacent ? 0.62 : 0,
                    }}
                    transition={
                      prefersReducedMotion
                        ? {
                            opacity: { duration: 0.25, ease: "easeOut" },
                            x: { duration: 0 },
                            y: { duration: 0 },
                            rotateY: { duration: 0 },
                            scale: { duration: 0 },
                          }
                        : cardSpring
                    }
                    style={{
                      zIndex: 30 - Math.abs(offset),
                      pointerEvents: isActive ? "auto" : "none",
                    }}
                  >
                    <article
                      className={`group/card relative h-full overflow-hidden rounded-[1.5rem] border shadow-[0_24px_60px_-24px_rgba(8,27,68,0.5)] motion-safe:transition-[transform,box-shadow,border-color] motion-safe:duration-300 motion-safe:hover:-translate-y-1 hover:border-white/70 hover:shadow-[0_34px_72px_-26px_rgba(8,27,68,0.58)] ${
                        isActive ? "border-white/40" : "border-white/15"
                      }`}
                    >
                      <div
                        aria-hidden="true"
                        className="absolute inset-0"
                        style={{ backgroundImage: theme.background }}
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 overflow-hidden"
                      >
                        <span
                          className={`absolute rounded-full border border-white/20 ${theme.ringOne}`}
                        />
                        <span
                          className={`absolute rounded-full border border-white/10 ${theme.ringTwo}`}
                        />
                        <span
                          className={`absolute h-32 w-[140%] -rotate-12 bg-gradient-to-r from-transparent via-white/10 to-transparent ${theme.beam}`}
                        />
                      </div>
                      {isActive && isInView && !prefersReducedMotion ? (
                        <motion.span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-y-0 left-0 hidden w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent md:block"
                          initial={{
                            x: "-140%",
                            skewX: -14,
                            opacity: 0,
                          }}
                          animate={{
                            x: "360%",
                            skewX: -14,
                            opacity: [0, 1, 0],
                          }}
                          transition={{
                            duration: 1.2,
                            delay: 0.16,
                            ease: [0.4, 0, 0.2, 1],
                          }}
                        />
                      ) : null}
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 flex items-center justify-center font-heading text-[6rem] font-extrabold tracking-[-0.08em] text-white/10 md:text-[7rem]"
                      >
                        {initials(member.name)}
                      </span>
                      <div
                        aria-hidden="true"
                        className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-brand-950/45 to-transparent"
                      />
                      <div className="absolute inset-x-0 top-0 flex items-start justify-between p-4 md:p-5">
                        <span
                          aria-hidden="true"
                          className="rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-[0.625rem] font-semibold tracking-[0.16em] text-white/75 backdrop-blur-sm"
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span
                          aria-hidden="true"
                          className="font-heading text-[0.6875rem] font-bold tracking-[0.24em] text-white/55"
                        >
                          CK
                        </span>
                      </div>
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-950/95 via-brand-950/55 to-transparent px-5 pb-5 pt-24">
                        <p className="text-center font-heading text-subheading-mobile text-white md:text-subheading">
                          {member.name}
                        </p>
                      </div>
                    </article>
                  </motion.div>
                );
              })}
            </div>

            <motion.button
              type="button"
              aria-label={team.controls.previous}
              style={{ y: "-50%" }}
              onClick={() => goBy(-1)}
              whileHover={prefersReducedMotion ? undefined : { scale: 1.06 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
              transition={{ type: "spring", stiffness: 380, damping: 24 }}
              className="absolute left-1 top-1/2 z-40 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/70 bg-white/85 text-brand-700 shadow-[0_8px_24px_rgba(8,27,68,0.18)] backdrop-blur-sm transition-[background-color,box-shadow] duration-200 hover:bg-white md:size-12"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                fill="none"
                className="size-5"
              >
                <path
                  d="m12.5 15-5-5 5-5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.button>
            <motion.button
              type="button"
              aria-label={team.controls.next}
              style={{ y: "-50%" }}
              onClick={() => goBy(1)}
              whileHover={prefersReducedMotion ? undefined : { scale: 1.06 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
              transition={{ type: "spring", stiffness: 380, damping: 24 }}
              className="absolute right-1 top-1/2 z-40 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/70 bg-white/85 text-brand-700 shadow-[0_8px_24px_rgba(8,27,68,0.18)] backdrop-blur-sm transition-[background-color,box-shadow] duration-200 hover:bg-white md:size-12"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                fill="none"
                className="size-5"
              >
                <path
                  d="m7.5 5 5 5-5 5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.button>
          </div>

          <div
            aria-live={autoplayActive ? "off" : "polite"}
            aria-atomic="true"
            className="mt-5 flex min-h-24 items-start justify-center px-4 text-center md:mt-6"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeMember.name}
                initial={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: 14, filter: "blur(6px)" }
                }
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: -10, filter: "blur(6px)" }
                }
                transition={{
                  duration: prefersReducedMotion ? 0.2 : 0.36,
                  ease: easeOut,
                }}
                className="text-center"
              >
                <p className="text-caption font-semibold uppercase tracking-[0.08em] text-brand-700">
                  {activeMember.role}
                </p>
                <p className="mt-2 text-body text-slate-600">
                  {activeMember.focus}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-2 flex justify-center gap-1">
            {team.members.map((member, index) => {
              const selected = index === activeIndex;

              return (
                <button
                  key={member.name}
                  type="button"
                  aria-label={`${team.controls.show} ${member.name}`}
                  aria-current={selected ? "true" : undefined}
                  onClick={() => goTo(index)}
                  className="flex h-9 w-8 items-center justify-center rounded-full motion-safe:transition-transform motion-safe:duration-200 motion-safe:hover:scale-110 motion-reduce:transition-none"
                >
                  <span
                    aria-hidden="true"
                    className={`h-[3px] rounded-full transition-all duration-300 motion-reduce:transition-none ${
                      selected
                        ? "w-7 bg-gradient-to-r from-brand-700 to-brand-600"
                        : "w-3 bg-sky-200 hover:bg-sky-400"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        <p className="mx-auto mt-6 max-w-prose text-center text-caption text-slate-600">
          {team.note}
        </p>
      </div>
    </Section>
  );
}
