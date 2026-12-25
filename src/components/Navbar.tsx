import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Moon, Sun } from "@phosphor-icons/react";
import { NAV_ITEMS, PROFILE } from "@/data/portfolio";
import type { Theme } from "@/hooks/useTheme";

interface NavbarProps {
  theme: Theme;
  onToggleTheme: () => void;
  isNotFound?: boolean;
}

export function Navbar({ theme, onToggleTheme, isNotFound = false }: NavbarProps) {
  const [activeSection, setActiveSection] = useState<string>("");
  const [menuOpen, setMenuOpen] = useState(false);
  const menuPanelRef = useRef<HTMLDivElement>(null);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (isNotFound) return;

    const sectionIds = ["top", ...NAV_ITEMS.map((item) => item.id)];
    const visibleRatios = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visibleRatios.set(entry.target.id, entry.intersectionRatio);
          } else {
            visibleRatios.delete(entry.target.id);
          }
        }

        if (visibleRatios.size === 0) return;

        let bestId = "";
        let bestScore = -1;
        for (const [id, ratio] of visibleRatios.entries()) {
          if (ratio > bestScore) {
            bestScore = ratio;
            bestId = id;
          }
        }

        setActiveSection(bestId === "top" ? "" : bestId);
      },
      {
        rootMargin: "-20% 0px -45% 0px",
        threshold: [0, 0.15, 0.35, 0.6],
      }
    );

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [isNotFound]);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="pointer-events-none fixed top-3 right-0 left-0 z-50 flex justify-center px-4 sm:top-4">
        <nav
          aria-label="Primary navigation"
          style={{ backgroundColor: "var(--bg-nav)" }}
          className="pointer-events-auto flex w-full max-w-md items-center justify-between gap-3 rounded-lg border border-border-subtle p-1 backdrop-blur-md transition-[border-color,background-color] duration-300 ease-editorial md:w-auto md:max-w-none md:justify-start md:gap-4"
        >
          <a
            href={isNotFound ? "/" : "#top"}
            onClick={closeMenu}
            className="title-4 inline-flex min-h-[44px] items-center rounded px-3 py-2 whitespace-nowrap text-fg-primary transition-[color,background-color,transform] duration-300 ease-editorial hover:bg-subtle active:scale-[0.98]"
          >
            {PROFILE.wordmark}
          </a>

          {!isNotFound && (
            <ul className="hidden items-center gap-1 md:flex">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      aria-current={isActive ? "location" : undefined}
                      className={`title-4 inline-flex min-h-[44px] items-center rounded px-3 py-2 transition-[color,background-color,transform] duration-300 ease-editorial active:scale-[0.98] ${
                        isActive
                          ? "bg-subtle text-fg-primary"
                          : "text-fg-muted hover:bg-subtle hover:text-fg-primary"
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          )}

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              aria-pressed={theme === "light"}
              className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded border border-border-subtle bg-surface p-3 text-fg-primary transition-[transform,border-color,background-color,color] duration-300 ease-editorial hover:border-border-strong hover:bg-subtle active:scale-[0.98]"
            >
              {theme === "dark" ? (
                <Sun size={18} weight="regular" aria-hidden="true" />
              ) : (
                <Moon size={18} weight="regular" aria-hidden="true" />
              )}
            </button>

            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="button-sm hidden min-h-[44px] items-center gap-1 rounded border border-border-subtle bg-surface px-3 py-2 whitespace-nowrap text-fg-primary transition-[transform,border-color,background-color] duration-300 ease-editorial hover:border-border-strong hover:bg-subtle active:scale-[0.98] md:inline-flex"
            >
              Resume
              <ArrowUpRight size={16} weight="regular" aria-hidden="true" />
            </a>

            {!isNotFound && (
              <button
                ref={toggleButtonRef}
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-expanded={menuOpen}
                aria-controls="mobile-navigation-panel"
                aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded border border-border-subtle bg-surface p-3 text-fg-primary transition-[transform,border-color,background-color] duration-300 ease-editorial hover:border-border-strong hover:bg-subtle active:scale-[0.98] md:hidden"
              >
                <span className="relative block h-4 w-4" aria-hidden="true">
                  <span
                    className={`absolute left-0 block h-0.5 w-4 rounded-full bg-current transition-[transform,opacity] duration-500 ease-editorial ${
                      menuOpen ? "top-2 rotate-45" : "top-0.5 rotate-0"
                    }`}
                  />
                  <span
                    className={`absolute left-0 block h-0.5 w-4 rounded-full bg-current transition-[transform,opacity] duration-500 ease-editorial ${
                      menuOpen ? "top-2 -rotate-45" : "top-3 rotate-0"
                    }`}
                  />
                </span>
              </button>
            )}
          </div>
        </nav>
      </header>

      {/* Full-height blurred mobile navigation panel */}
      {!isNotFound && (
        <div
          id="mobile-navigation-panel"
          ref={menuPanelRef}
          aria-hidden={!menuOpen}
          onClick={(event) => {
            if (event.target === menuPanelRef.current) {
              closeMenu();
            }
          }}
          style={{ backgroundColor: "var(--bg-overlay)" }}
          className={`fixed inset-0 z-40 flex flex-col justify-between px-6 pt-24 pb-12 backdrop-blur-xl transition-opacity duration-500 ease-editorial md:hidden ${
            menuOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
          }`}
        >
          <nav aria-label="Mobile navigation" className="mx-auto w-full max-w-md">
            <ul className="flex flex-col gap-3">
              {NAV_ITEMS.map((item, index) => {
                const isActive = activeSection === item.id;
                const delay = Math.min(index * 60, 400);
                return (
                  <li
                    key={item.id}
                    style={{ transitionDelay: menuOpen ? `${delay}ms` : "0ms" }}
                    className={`transition-[opacity,transform] duration-500 ease-editorial ${
                      menuOpen ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
                    }`}
                  >
                    <a
                      href={item.href}
                      tabIndex={menuOpen ? 0 : -1}
                      aria-current={isActive ? "location" : undefined}
                      onClick={closeMenu}
                      className={`heading-4 flex min-h-[44px] items-center justify-between rounded-lg border px-4 py-3 transition-[border-color,background-color,color,transform] duration-300 ease-editorial active:scale-[0.98] ${
                        isActive
                          ? "border-border-strong bg-subtle text-fg-primary"
                          : "border-border-subtle bg-surface text-fg-secondary hover:border-border-strong hover:text-fg-primary"
                      }`}
                    >
                      <span>{item.label}</span>
                    </a>
                  </li>
                );
              })}

              <li
                style={{
                  transitionDelay: menuOpen ? `${Math.min(NAV_ITEMS.length * 60, 400)}ms` : "0ms",
                }}
                className={`pt-3 transition-[opacity,transform] duration-500 ease-editorial ${
                  menuOpen ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
                }`}
              >
                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={menuOpen ? 0 : -1}
                  onClick={closeMenu}
                  className="button-md flex min-h-[44px] items-center justify-between rounded-lg bg-btn-primary-bg px-4 py-3 text-btn-primary-fg transition-[background-color,transform] duration-300 ease-editorial hover:bg-btn-primary-hover active:scale-[0.98]"
                >
                  <span>Resume</span>
                  <ArrowUpRight size={20} weight="regular" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </nav>

          <p className="caption-2 mx-auto w-full max-w-md text-fg-muted">
            {PROFILE.fullName} · Full-Stack &amp; MLOps Engineer
          </p>
        </div>
      )}
    </>
  );
}
