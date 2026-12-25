import { ArrowUp } from "@phosphor-icons/react";
import { PROFILE } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="mt-8 border-t border-border-subtle">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-8 sm:px-6">
        <p className="caption-2 text-fg-muted">
          {PROFILE.fullName} · 2026
        </p>

        <a
          href="#top"
          className="button-sm inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-md px-3 py-2 whitespace-nowrap text-fg-muted transition-[transform,color,background-color] duration-300 ease-editorial hover:bg-subtle hover:text-fg-primary active:scale-[0.98]"
        >
          <span>Back to top</span>
          <ArrowUp size={16} weight="regular" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
