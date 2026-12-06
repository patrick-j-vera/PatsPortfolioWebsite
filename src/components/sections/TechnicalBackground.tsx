"use client";

import ScrollReveal from "@/components/animation/ScrollReveal";
import SectionHeading from "@/components/ui/SectionHeading";
import SkillTag from "@/components/ui/SkillTag";
import { IconExternal } from "@/components/icons";
import { technicalBackgroundData, technicalProjectsData } from "@/lib/data";

export default function TechnicalBackground() {
  return (
    <section
      id="technical-background"
      className="py-24 px-6 md:px-12 lg:px-24 max-w-5xl mx-auto"
    >
      <ScrollReveal>
        <SectionHeading number="05" title="Technical Background" />

        <ul className="flex flex-wrap gap-2 mb-12">
          {technicalBackgroundData.skills.map((skill) => (
            <li key={skill} className="shrink-0">
              <SkillTag>{skill}</SkillTag>
            </li>
          ))}
        </ul>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {technicalProjectsData.map((project) => (
            <div
              key={project.title}
              className="group bg-warm-surface rounded-lg p-6 shadow-sm hover:translate-y-[-5px] transition-all duration-300 hover:shadow-md"
            >
              <h3 className="text-lg font-serif font-bold text-bark mb-3 group-hover:text-honey-dark transition-colors">
                {project.external ? (
                  <a
                    href={project.external}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {project.title}
                  </a>
                ) : (
                  project.title
                )}
              </h3>

              <p className="text-sm text-bark-light leading-relaxed">
                {project.description}
              </p>

              <div className="flex justify-end mt-4">
                {project.external && (
                  <a
                    href={project.external}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-bark-light hover:text-honey-dark transition-colors"
                    aria-label={`Visit ${project.title}`}
                  >
                    <IconExternal className="h-5 w-5" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
