"use client";

import ScrollReveal from "@/components/animation/ScrollReveal";
import Button from "@/components/ui/Button";
import { IconGithub, IconLinkedin } from "@/components/icons";
import { connectData } from "@/lib/data";
import { email, socialLinks } from "@/lib/config";

const linkedIn = socialLinks.find((link) => link.icon === "linkedin");
const github = socialLinks.find((link) => link.icon === "github");

export default function Connect() {
  return (
    <section
      id="connect"
      className="py-24 px-6 md:px-12 lg:px-24 max-w-2xl mx-auto text-center"
    >
      <ScrollReveal>
        <p className="font-mono text-honey-dark text-base mb-4">06.</p>

        <h2 className="font-serif text-4xl md:text-5xl font-bold text-bark mb-6">
          {connectData.heading}
        </h2>

        <p className="text-bark-light leading-relaxed mb-10 max-w-lg mx-auto">
          {connectData.message}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button href={`mailto:${email}`} large variant="primary">
            {connectData.emailCta}
          </Button>

          {linkedIn && (
            <a
              href={linkedIn.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-honey-dark text-honey-dark font-mono rounded px-8 py-4 text-base hover:bg-honey-subtle transition-colors"
            >
              <IconLinkedin className="h-5 w-5" />
              LinkedIn
            </a>
          )}
        </div>

        {github && (
          <a
            href={github.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-bark-muted hover:text-honey-dark transition-colors mt-8"
          >
            <IconGithub className="h-4 w-4" />
            GitHub
          </a>
        )}
      </ScrollReveal>
    </section>
  );
}
