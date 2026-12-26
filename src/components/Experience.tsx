import { EXPERIENCE } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="py-12 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <h2
            id="experience-heading"
            className="heading-4 sm:heading-3 mb-8 text-fg-primary"
          >
            Experience
          </h2>
        </Reveal>

        <div className="divide-y divide-border-subtle border-t border-b border-border-subtle">
          {EXPERIENCE.map((item, index) => (
            <Reveal key={`${item.company}-${item.role}`} delayMs={index * 50}>
              <article className="flex flex-col gap-3 py-6 md:flex-row md:items-start md:gap-8">
                <p className="caption-4 font-mono text-fg-muted md:w-64 md:shrink-0 md:pt-1">
                  {item.dates}
                </p>

                <div className="max-w-[680px] flex-1">
                  <h3 className="heading-6 text-fg-primary">{item.role}</h3>
                  <p className="body-5 mt-1 text-accent">{item.company}</p>
                  <p className="body-3 mt-3 text-fg-secondary">{item.intro}</p>

                  <ul className="mt-3 flex list-disc flex-col gap-2 pl-4 marker:text-accent">
                    {item.bullets.map((bullet) => (
                      <li key={bullet} className="body-6 text-fg-muted">
                        {bullet}
                      </li>
                    ))}
                  </ul>

                  <p className="caption-5 mt-4 font-mono text-fg-muted">
                    {item.tech.join(" · ")}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
