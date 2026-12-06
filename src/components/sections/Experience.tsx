"use client";

import ScrollReveal from "@/components/animation/ScrollReveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { experiencesData } from "@/lib/data";

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-24 px-6 md:px-12 lg:px-24 max-w-5xl mx-auto"
    >
      <ScrollReveal>
        <SectionHeading number="02" title="Experience" />
      </ScrollReveal>

      <div className="relative border-l-2 border-sand-border ml-2 pl-8 md:pl-10 space-y-12">
        {experiencesData.map((entry) => (
          <div key={entry.organization} className="relative">
            <span
              className="absolute -left-[2.5rem] md:-left-[3rem] top-1.5 h-3 w-3 rounded-full bg-honey ring-4 ring-warm-white"
              aria-hidden="true"
            />

            <h3 className="text-xl font-sans font-semibold text-bark">
              {entry.url ? (
                <a
                  href={entry.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-honey-dark transition-colors"
                >
                  {entry.organization}
                </a>
              ) : (
                entry.organization
              )}
              {entry.range && (
                <span className="font-mono text-sm font-normal text-bark-muted ml-2">
                  {entry.range}
                </span>
              )}
            </h3>

            {entry.roles.map((role) => (
              <div key={role.title} className="mt-6">
                <h4 className="text-lg font-sans font-semibold text-bark">
                  {role.title}
                </h4>
                <p className="font-mono text-sm text-bark-muted mt-1">
                  {role.range}
                </p>
                <p className="text-bark-light leading-relaxed mt-3 max-w-2xl">
                  {role.description}
                </p>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
