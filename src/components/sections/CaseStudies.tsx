"use client";

import ScrollReveal from "@/components/animation/ScrollReveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { caseStudiesData } from "@/lib/data";

export default function CaseStudies() {
  return (
    <section
      id="case-studies"
      className="py-24 px-6 md:px-12 lg:px-24 max-w-5xl mx-auto"
    >
      <ScrollReveal>
        <SectionHeading number="03" title="Case Studies" />

        <div className="grid md:grid-cols-3 gap-6">
          {caseStudiesData.map((study) => (
            <div
              key={study.title}
              className="bg-warm-surface rounded-lg p-7 shadow-sm flex flex-col"
            >
              <h3 className="text-xl font-serif font-bold text-bark mb-1">
                {study.title}
              </h3>
              <p className="font-mono text-sm text-honey-dark mb-6">
                {study.organization}
              </p>

              <dl className="space-y-5 text-sm leading-relaxed">
                <div>
                  <dt className="font-mono text-xs uppercase tracking-wide text-bark-muted mb-1">
                    Challenge
                  </dt>
                  <dd className="text-bark-light">{study.challenge}</dd>
                </div>
                <div>
                  <dt className="font-mono text-xs uppercase tracking-wide text-bark-muted mb-1">
                    My role
                  </dt>
                  <dd className="text-bark-light">{study.role}</dd>
                </div>
                <div>
                  <dt className="font-mono text-xs uppercase tracking-wide text-bark-muted mb-1">
                    Result
                  </dt>
                  <dd className="text-bark-light">{study.result}</dd>
                </div>
              </dl>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
