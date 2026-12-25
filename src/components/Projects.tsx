import { useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  GithubLogo,
  Package,
  TreeStructure,
} from "@phosphor-icons/react";
import {
  CAPSTONE_PROJECT,
  CASE_STUDIES,
  FEATURED_PROJECTS,
  WORK_CATEGORIES,
  type CaseStudyId,
  type ExternalLinkItem,
  type WorkCategory,
} from "@/data/portfolio";
import { ProjectDrawer } from "@/components/ProjectDrawer";
import { Reveal } from "@/components/Reveal";

function LinkLeadingIcon({ kind }: { kind: ExternalLinkItem["kind"] }) {
  if (kind === "repo") {
    return <GithubLogo size={16} weight="regular" aria-hidden="true" />;
  }
  return <Package size={16} weight="regular" aria-hidden="true" />;
}

function ArchitectureFlowLine({ nodes }: { nodes: string[] }) {
  return (
    <div
      aria-label="System architecture pipeline"
      className="border-t border-border-subtle pt-3"
    >
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
        <span
          aria-hidden="true"
          className="h-2 w-2 shrink-0 rounded-full bg-accent"
        />
        {nodes.map((node, index) => (
          <span key={node} className="inline-flex items-center gap-2">
            <span className="caption-5 font-mono text-fg-secondary">{node}</span>
            {index < nodes.length - 1 && (
              <ArrowRight
                size={12}
                weight="bold"
                aria-hidden="true"
                className="shrink-0 text-accent"
              />
            )}
          </span>
        ))}
      </div>
    </div>
  );
}

function TechTagLine({ tags, label }: { tags: string[]; label: string }) {
  return (
    <p
      aria-label={label}
      className="caption-5 font-mono text-fg-muted"
    >
      {tags.join(" · ")}
    </p>
  );
}

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<WorkCategory>("All");
  const [activeCaseStudyId, setActiveCaseStudyId] = useState<CaseStudyId | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const openCaseStudy = (id: CaseStudyId, triggerEl: HTMLElement) => {
    triggerRef.current = triggerEl;
    setActiveCaseStudyId(id);
  };

  const closeCaseStudy = () => {
    setActiveCaseStudyId(null);
    const el = triggerRef.current;
    if (el) {
      window.requestAnimationFrame(() => {
        el.focus();
      });
    }
  };

  const showCapstone =
    activeCategory === "All" || activeCategory === CAPSTONE_PROJECT.category;

  const filteredFeatured =
    activeCategory === "All"
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((project) => project.category === activeCategory);

  const visibleCount = (showCapstone ? 1 : 0) + filteredFeatured.length;
  const activeStudy = activeCaseStudyId ? CASE_STUDIES[activeCaseStudyId] : null;

  return (
    <section id="work" aria-labelledby="work-heading" className="py-12 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <h2 id="work-heading" className="heading-4 sm:heading-3 text-fg-primary">
              Selected Work
            </h2>

            {/* Category filter tabs (2x2 on mobile, single non-wrapping row on md+) */}
            <div
              role="tablist"
              aria-label="Filter projects by engineering domain"
              className="grid w-full grid-cols-2 gap-1 rounded-lg border border-border-subtle bg-subtle p-1 md:inline-flex md:w-auto md:shrink-0 md:flex-nowrap"
            >
              {WORK_CATEGORIES.map((category) => {
                const isSelected = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveCategory(category)}
                    className={`button-sm inline-flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center gap-2 rounded px-3 py-2 whitespace-nowrap transition-[background-color,color,border-color,transform] duration-300 ease-editorial active:scale-[0.98] ${
                      isSelected
                        ? "border border-border-subtle bg-surface text-fg-primary"
                        : "border border-transparent text-fg-muted hover:text-fg-primary"
                    }`}
                  >
                    {isSelected && (
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 shrink-0 rounded-full bg-accent"
                      />
                    )}
                    <span>{category}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <p className="sr-only" role="status" aria-atomic="true">
          {`Showing ${visibleCount} projects in ${activeCategory}`}
        </p>

        {/* A. Full-Width Capstone Spotlight Card (FestivAI) */}
        {showCapstone && (
          <Reveal className="mt-8">
            <article className="rounded-lg border border-border-subtle bg-surface p-4 transition-[border-color] duration-300 ease-editorial hover:border-border-strong sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="caption-4 font-mono text-fg-muted">
                  {CAPSTONE_PROJECT.eyebrow}
                </span>
                <span className="caption-4 font-mono text-fg-muted">
                  {CAPSTONE_PROJECT.category}
                </span>
              </div>

              <div className="mt-4 max-w-3xl">
                <h3 className="heading-4 text-fg-primary">
                  <button
                    type="button"
                    onClick={(event) =>
                      openCaseStudy(CAPSTONE_PROJECT.caseStudyId, event.currentTarget)
                    }
                    className="cursor-pointer rounded text-left transition-colors duration-300 ease-editorial hover:text-accent"
                  >
                    {CAPSTONE_PROJECT.title}
                  </button>
                </h3>
                <p className="title-3 mt-1 text-fg-muted">{CAPSTONE_PROJECT.subtitle}</p>
                <p className="body-6 mt-3 text-fg-secondary">
                  {CAPSTONE_PROJECT.description}
                </p>
              </div>

              {/* 4 Architecture & Proof Metric Tiles */}
              <div className="mt-6 grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4">
                {CAPSTONE_PROJECT.metrics.map((metric) => (
                  <div
                    key={metric.value}
                    className="rounded-md border border-border-subtle bg-subtle p-3 sm:p-4"
                  >
                    <p className="title-4 sm:title-3 font-mono text-fg-primary">
                      {metric.value}
                    </p>
                    <p className="caption-5 mt-1 font-mono text-fg-muted">
                      {metric.detail}
                    </p>
                  </div>
                ))}
              </div>

              {/* Unboxed Architecture Flow Line */}
              <div className="mt-6">
                <ArchitectureFlowLine nodes={CAPSTONE_PROJECT.architectureFlow} />
              </div>

              <div className="mt-4 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                <TechTagLine
                  tags={CAPSTONE_PROJECT.tags}
                  label={`${CAPSTONE_PROJECT.title} technologies`}
                />

                <div className="flex flex-wrap items-center gap-2 lg:shrink-0">
                  <button
                    type="button"
                    onClick={(event) =>
                      openCaseStudy(CAPSTONE_PROJECT.caseStudyId, event.currentTarget)
                    }
                    className="button-sm inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-md border border-border-subtle bg-subtle px-3 py-2 whitespace-nowrap text-fg-primary transition-[transform,border-color,background-color,color] duration-300 ease-editorial hover:border-accent-border hover:bg-accent-bg hover:text-accent active:scale-[0.98]"
                  >
                    <TreeStructure size={16} weight="regular" aria-hidden="true" />
                    <span>Inspect architecture</span>
                  </button>

                  <a
                    href={CAPSTONE_PROJECT.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="button-sm inline-flex min-h-[44px] items-center gap-2 rounded-md border border-border-subtle bg-subtle px-3 py-2 whitespace-nowrap text-fg-primary transition-[transform,border-color,background-color] duration-300 ease-editorial hover:border-border-strong hover:bg-elevated active:scale-[0.98]"
                  >
                    <GithubLogo size={16} weight="regular" aria-hidden="true" />
                    <span>View repository</span>
                    <ArrowUpRight size={16} weight="regular" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          </Reveal>
        )}

        {/* B. 6 Featured Project Cards (3 balanced 2-column rows on desktop) */}
        {filteredFeatured.length > 0 && (
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {filteredFeatured.map((project, idx) => (
              <Reveal key={project.index} delayMs={idx * 50} className="h-full">
                <article className="flex h-full flex-col rounded-lg border border-border-subtle bg-surface p-4 transition-[transform,border-color] duration-300 ease-editorial hover:-translate-y-0.5 hover:border-border-strong sm:p-6">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="caption-4 font-mono text-fg-muted">
                        {project.index}
                      </span>
                      <span className="caption-4 font-mono text-fg-muted">
                        {project.category}
                      </span>
                    </div>

                    <h3 className="heading-5 mt-3 text-fg-primary">
                      {project.caseStudyId ? (
                        <button
                          type="button"
                          onClick={(event) =>
                            openCaseStudy(project.caseStudyId!, event.currentTarget)
                          }
                          className="cursor-pointer rounded text-left transition-colors duration-300 ease-editorial hover:text-accent"
                        >
                          {project.title}
                        </button>
                      ) : (
                        project.title
                      )}
                    </h3>

                    <p className="body-6 mt-2 text-fg-muted">{project.description}</p>

                    {project.metrics && project.metrics.length > 0 && (
                      <ul
                        aria-label={`${project.title} proof metrics`}
                        className="mt-4 flex flex-wrap gap-2"
                      >
                        {project.metrics.map((metric) => (
                          <li
                            key={metric.text}
                            className={`caption-4 rounded border px-2 py-1 font-mono ${
                              metric.accent
                                ? "border-accent-border bg-accent-bg text-accent"
                                : "border-border-subtle bg-subtle text-fg-primary"
                            }`}
                          >
                            {metric.text}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {/* Bottom-aligned architecture strip, dot-separated tags, and actions */}
                  <div className="mt-auto flex flex-col gap-4 pt-6">
                    <ArchitectureFlowLine nodes={project.architectureFlow} />

                    <TechTagLine
                      tags={project.tags}
                      label={`${project.title} technologies`}
                    />

                    <div className="flex flex-wrap items-center gap-2">
                      {project.caseStudyId && (
                        <button
                          type="button"
                          onClick={(event) =>
                            openCaseStudy(project.caseStudyId!, event.currentTarget)
                          }
                          className="button-sm inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-md border border-border-subtle bg-subtle px-3 py-2 whitespace-nowrap text-fg-primary transition-[transform,border-color,background-color,color] duration-300 ease-editorial hover:border-accent-border hover:bg-accent-bg hover:text-accent active:scale-[0.98]"
                        >
                          <TreeStructure size={16} weight="regular" aria-hidden="true" />
                          <span>Inspect architecture</span>
                        </button>
                      )}

                      {project.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="button-sm inline-flex min-h-[44px] items-center gap-2 rounded-md border border-border-subtle bg-subtle px-3 py-2 whitespace-nowrap text-fg-primary transition-[transform,border-color,background-color] duration-300 ease-editorial hover:border-border-strong hover:bg-elevated active:scale-[0.98]"
                        >
                          <LinkLeadingIcon kind={link.kind} />
                          <span>{link.label}</span>
                          <ArrowUpRight size={16} weight="regular" aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}
      </div>

      <ProjectDrawer study={activeStudy} onClose={closeCaseStudy} />
    </section>
  );
}
