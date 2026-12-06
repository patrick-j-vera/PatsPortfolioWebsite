"use client";

import { motion } from "framer-motion";
import StaggerChildren, {
  staggerChildVariant,
} from "@/components/animation/StaggerChildren";
import Button from "@/components/ui/Button";
import { heroData } from "@/lib/data";

export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen flex items-center px-6 md:px-12 lg:px-24 max-w-5xl mx-auto"
    >
      <StaggerChildren>
        <motion.h1
          variants={staggerChildVariant}
          className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-bark leading-tight"
        >
          {heroData.name}
        </motion.h1>

        <motion.h2
          variants={staggerChildVariant}
          className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-honey-dark leading-tight mt-4"
        >
          {heroData.headline}
        </motion.h2>

        <motion.p
          variants={staggerChildVariant}
          className="text-bark-light max-w-lg mt-6 text-base md:text-lg leading-relaxed"
        >
          {heroData.subheadline}
        </motion.p>

        <motion.div
          variants={staggerChildVariant}
          className="mt-10 flex flex-wrap gap-4"
        >
          <Button href={heroData.primaryCta.url} large variant="primary">
            {heroData.primaryCta.label}
          </Button>
          <Button href={heroData.secondaryCta.url} large>
            {heroData.secondaryCta.label}
          </Button>
        </motion.div>
      </StaggerChildren>
    </section>
  );
}
