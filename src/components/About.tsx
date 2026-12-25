import { GraduationCap } from "@phosphor-icons/react";
import { ABOUT_PARAGRAPHS, EDUCATION } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="py-12 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
          <Reveal className="lg:col-span-7">
            <div className="max-w-[680px]">
              <h2 id="about-heading" className="heading-4 sm:heading-3 text-fg-primary">
                About
              </h2>

              <div className="mt-6 flex flex-col gap-4">
                {ABOUT_PARAGRAPHS.map((paragraph, index) => (
                  <p key={index} className="body-3 text-fg-muted">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={60} className="lg:col-span-5">
            <article className="rounded-lg border border-border-subtle bg-surface p-4 transition-[border-color] duration-300 ease-editorial hover:border-border-strong sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-fg-muted">
                  <GraduationCap size={20} weight="regular" aria-hidden="true" />
                  <span className="caption-3 font-mono">Education</span>
                </div>
                <span className="caption-4 font-mono text-fg-muted">{EDUCATION.year}</span>
              </div>

              <h3 className="heading-6 mt-4 text-fg-primary">{EDUCATION.degree}</h3>
              <p className="body-5 mt-1 text-fg-secondary">{EDUCATION.institution}</p>
              <p className="body-6 mt-3 text-fg-muted">{EDUCATION.note}</p>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
