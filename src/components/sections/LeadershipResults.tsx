"use client";

import ScrollReveal from "@/components/animation/ScrollReveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { leadershipResultsData } from "@/lib/data";

export default function LeadershipResults() {
  return (
    <section
      id="leadership-results"
      className="py-24 px-6 md:px-12 lg:px-24 max-w-5xl mx-auto"
    >
      <ScrollReveal>
        <SectionHeading number="01" title="Leadership Results" />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {leadershipResultsData.map((result) => (
            <div
              key={result.value}
              className="bg-warm-surface rounded-lg p-4 md:p-6 shadow-sm"
            >
              <p className="font-serif text-2xl md:text-4xl font-bold text-honey-dark leading-tight whitespace-nowrap">
                {result.value}
              </p>
              <p className="text-bark-light text-sm leading-relaxed mt-3">
                {result.label}
              </p>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
