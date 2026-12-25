import { ArrowLeft } from "@phosphor-icons/react";

interface NotFoundProps {
  onNavigateHome: () => void;
}

export function NotFound({ onNavigateHome }: NotFoundProps) {
  return (
    <main
      id="main-content"
      className="flex min-h-[80vh] items-center justify-center px-4 pt-24 pb-16 sm:px-6"
    >
      <div className="w-full max-w-lg rounded-lg border border-border-subtle bg-surface p-6 sm:p-8">
        <p className="caption-3 font-mono text-fg-muted">Error 404</p>
        <h1 className="heading-3 mt-3 text-fg-primary">Page not found</h1>
        <p className="body-3 mt-3 text-fg-muted">
          The address you requested does not exist on this portfolio.
        </p>

        <div className="mt-8">
          <a
            href="/"
            onClick={(event) => {
              event.preventDefault();
              onNavigateHome();
            }}
            className="button-md inline-flex min-h-[44px] items-center gap-2 rounded-md bg-btn-primary-bg px-3 py-2 whitespace-nowrap text-btn-primary-fg transition-[transform,background-color] duration-300 ease-editorial hover:bg-btn-primary-hover active:scale-[0.98]"
          >
            <ArrowLeft size={18} weight="regular" aria-hidden="true" />
            <span>Return to portfolio</span>
          </a>
        </div>
      </div>
    </main>
  );
}
