"use client";

import { motion, useReducedMotion } from "motion/react";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { Heading } from "@/components/ui/Heading";
import { site } from "@/content/site";

const easeOut = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const { hero } = site;
  const reduceMotion = useReducedMotion() ?? false;

  const container = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: reduceMotion ? 0.04 : 0.09,
        delayChildren: reduceMotion ? 0.04 : 0.12,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: reduceMotion ? 8 : 28 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduceMotion ? 0.42 : 0.78,
        ease: easeOut,
      },
    },
  };

  return (
    <Section
      id="hero"
      tone="dark"
      aria-labelledby="hero-heading"
      className="bg-gradient-to-br from-brand-950 via-brand-950 to-brand-700 pt-40 md:pt-52"
    >
      <motion.div variants={container} initial="hidden" animate="show">
        <motion.p
          variants={item}
          className="mb-6 flex items-center gap-3 text-eyebrow-mobile uppercase text-sky-400 md:text-eyebrow"
        >
          <span aria-hidden="true" className="h-px w-8 bg-sky-400" />
          {hero.eyebrow}
        </motion.p>
        <motion.div variants={item}>
          <Heading
            as="h1"
            size="display"
            id="hero-heading"
            className="text-balance"
          >
            {hero.headline}
            <span className="mt-2 block text-sky-400">
              {hero.headlineAccent}
            </span>
          </Heading>
        </motion.div>
        <motion.p
          variants={item}
          className="mt-8 text-body-large-mobile text-sky-200 md:text-body-large"
        >
          {hero.description}{" "}
          <span className="font-semibold text-white">
            {hero.descriptionEmphasis}
          </span>
        </motion.p>
        <motion.p variants={item} className="mt-4 text-sky-200">
          {hero.descriptionContinued}{" "}
          <span className="font-semibold text-white">
            {hero.descriptionContinuedEmphasis}
          </span>
        </motion.p>
        <motion.div
          variants={item}
          className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
        >
          <Button href={hero.primaryCta.href} tone="dark">
            {hero.primaryCta.label}
          </Button>
          <Button href={hero.secondaryCta.href} tone="dark" variant="secondary">
            {hero.secondaryCta.label}
          </Button>
        </motion.div>
        <motion.p variants={item} className="mt-6 text-caption text-sky-200">
          {hero.supportingLine}
        </motion.p>
      </motion.div>
    </Section>
  );
}
