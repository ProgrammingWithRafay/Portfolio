import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  GithubLogo,
  Package,
  X,
} from "@phosphor-icons/react";
import type { ExternalLinkItem, ProjectCaseStudy } from "@/data/portfolio";

interface ProjectDrawerProps {
  study: ProjectCaseStudy | null;
  onClose: () => void;
}

function DrawerLinkIcon({ kind }: { kind: ExternalLinkItem["kind"] }) {
  if (kind === "repo") {
    return <GithubLogo size={16} weight="regular" aria-hidden="true" />;
  }
  return <Package size={16} weight="regular" aria-hidden="true" />;
}

export function ProjectDrawer({ study, onClose }: ProjectDrawerProps) {
  const isOpen = study !== null;
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [renderedStudy, setRenderedStudy] = useState<ProjectCaseStudy | null>(study);

  useEffect(() => {
    if (study) {
      setRenderedStudy(study);
      return;
    }

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion) {
      setRenderedStudy(null);
      return;
    }

    const timer = window.setTimeout(() => {
      setRenderedStudy(null);
    }, 500);

    return () => window.clearTimeout(timer);
  }, [study]);

  useEffect(() => {
    if (panelRef.current) {
      panelRef.current.inert = !isOpen;
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusFrame = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === "Tab" && panelRef.current) {
        const focusable = panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.cancelAnimationFrame(focusFrame);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const activeData = study ?? renderedStudy;

  return (
    <div
      aria-hidden={!isOpen}
      className={`fixed inset-0 z-50 flex justify-end transition-opacity duration-500 ease-editorial ${
        isOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      {/* Backdrop scrim */}
      <div
        onClick={onClose}
        style={{ backgroundColor: "var(--bg-scrim)" }}
        className="fixed inset-0 backdrop-blur-xs"
      />

      {/* Slide-over panel */}
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-project-title"
        className={`relative z-10 flex h-full w-full flex-col overflow-y-auto border-l border-border-subtle bg-base transition-transform duration-500 ease-editorial sm:max-w-2xl ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {activeData && (
          <>
            {/* Sticky drawer top header */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-border-subtle bg-base px-4 pt-4 pb-3 sm:px-8 sm:pt-6 sm:pb-4">
              <span className="caption-3 font-mono text-accent">
                {activeData.eyebrow}
              </span>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close architecture case study"
                className="inline-flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-md border border-border-subtle bg-surface p-3 text-fg-primary transition-[transform,border-color,background-color] duration-300 ease-editorial hover:border-border-strong hover:bg-subtle active:scale-[0.98]"
              >
                <X size={18} weight="regular" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable case study content */}
            <div className="flex flex-1 flex-col gap-6 px-4 pt-6 pb-10 sm:px-8 sm:pb-12">
              <div>
                <h2 id="drawer-project-title" className="heading-4 text-fg-primary">
                  {activeData.title}
                </h2>
                <p className="title-4 mt-1 text-fg-muted">{activeData.subtitle}</p>
                <p className="body-6 mt-4 text-fg-secondary">{activeData.summary}</p>
              </div>

              {/* Pipeline flow strip */}
              <div className="rounded-lg border border-border-subtle bg-surface p-3 sm:p-4">
                <p className="caption-5 mb-2 font-mono text-fg-muted">
                  System pipeline
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  {activeData.architectureFlow.map((node, index) => (
                    <span key={node} className="inline-flex items-center gap-2">
                      <span className="caption-4 rounded border border-border-subtle bg-subtle px-2 py-1 font-mono text-fg-primary">
                        {node}
                      </span>
                      {index < activeData.architectureFlow.length - 1 && (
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

              {/* Benchmark, Latency, and Subsystem Tables */}
              {activeData.tables.map((table) => (
                <div key={table.title} className="flex flex-col gap-2">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="title-3 text-fg-primary">{table.title}</h3>
                    {table.caption && (
                      <span className="caption-5 font-mono text-fg-muted">
                        {table.caption}
                      </span>
                    )}
                  </div>

                  <div className="w-full overflow-x-auto rounded-lg border border-border-subtle bg-surface">
                    <table className="w-full border-collapse text-left">
                      <thead className="bg-subtle">
                        <tr>
                          {table.headers.map((header) => (
                            <th
                              key={header}
                              scope="col"
                              className="caption-3 px-3 py-2 font-mono whitespace-nowrap text-fg-muted sm:px-4"
                            >
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border-subtle">
                        {table.rows.map((row, rowIndex) => (
                          <tr key={rowIndex} className="bg-surface">
                            {row.map((cell, cellIndex) => (
                              <td
                                key={cellIndex}
                                className={`px-3 py-3 align-top sm:px-4 ${
                                  cell.mono ? "caption-4 font-mono" : "body-6"
                                } ${
                                  cell.accent ? "text-accent" : "text-fg-secondary"
                                }`}
                              >
                                {cell.accent ? (
                                  <span className="caption-4 inline-flex items-center rounded border border-accent-border bg-accent-bg px-2 py-0.5 font-mono whitespace-nowrap text-accent">
                                    {cell.text}
                                  </span>
                                ) : (
                                  cell.text
                                )}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}

              {/* Key Engineering Decisions & Integration Sections */}
              {activeData.sections.map((section) => (
                <div key={section.heading} className="flex flex-col gap-3">
                  <h3 className="title-3 text-fg-primary">{section.heading}</h3>
                  <ul className="flex flex-col gap-2">
                    {section.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-3 rounded-lg border border-border-subtle bg-surface p-3 sm:p-4"
                      >
                        <Check
                          size={16}
                          weight="bold"
                          aria-hidden="true"
                          className="mt-0.5 shrink-0 text-accent"
                        />
                        <span className="body-6 text-fg-secondary">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              {/* Footer links */}
              <div className="mt-2 flex flex-wrap items-center gap-2 pt-2">
                {activeData.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="button-sm inline-flex min-h-[44px] items-center gap-2 rounded-md bg-btn-primary-bg px-3 py-2 whitespace-nowrap text-btn-primary-fg transition-[transform,background-color] duration-300 ease-editorial hover:bg-btn-primary-hover active:scale-[0.98]"
                  >
                    <DrawerLinkIcon kind={link.kind} />
                    <span>{link.label}</span>
                    <ArrowUpRight size={16} weight="regular" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
