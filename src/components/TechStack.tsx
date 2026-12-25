import { Cloud, Database, Stack } from "@phosphor-icons/react";
import { STACK_GROUPS, type StackGroup } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";

function CategoryIcon({ iconKey }: { iconKey: StackGroup["iconKey"] }) {
  switch (iconKey) {
    case "cloud":
      return <Cloud size={18} weight="regular" aria-hidden="true" />;
    case "database":
      return <Database size={18} weight="regular" aria-hidden="true" />;
    case "layers":
      return <Stack size={18} weight="regular" aria-hidden="true" />;
  }
}

export function TechStack() {
  return (
    <section id="stack" aria-labelledby="stack-heading" className="py-12 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <h2 id="stack-heading" className="heading-4 sm:heading-3 mb-8 text-fg-primary">
            Stack
          </h2>
        </Reveal>

        {/* Full-width horizontal spec list separated by hairline borders */}
        <div className="divide-y divide-border-subtle border-t border-b border-border-subtle">
          {STACK_GROUPS.map((group, index) => (
            <Reveal key={group.id} delayMs={index * 50}>
              <div className="flex flex-col gap-4 py-6 md:flex-row md:items-center md:justify-between md:gap-8">
                <div className="flex items-center gap-3 md:w-64 md:shrink-0">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-surface text-fg-primary">
                    <CategoryIcon iconKey={group.iconKey} />
                  </span>
                  <h3 className="title-3 text-fg-primary">{group.title}</h3>
                </div>

                <ul
                  aria-label={`${group.title} technologies`}
                  className="flex flex-1 flex-wrap gap-2"
                >
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="caption-4 whitespace-nowrap rounded border border-border-subtle bg-surface px-3 py-1 font-mono text-fg-secondary"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
