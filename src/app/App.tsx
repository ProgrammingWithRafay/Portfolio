import { useEffect, useState } from "react";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { NotFound } from "@/components/NotFound";
import { Projects } from "@/components/Projects";
import { TechStack } from "@/components/TechStack";
import { useTheme } from "@/hooks/useTheme";

function isHomePath(pathname: string): boolean {
  return pathname === "/" || pathname === "" || pathname === "/index.html";
}

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [pathname, setPathname] = useState(() =>
    typeof window !== "undefined" ? window.location.pathname : "/"
  );

  useEffect(() => {
    const handlePopState = () => setPathname(window.location.pathname);
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const handleNavigateHome = () => {
    window.history.pushState({}, "", "/");
    setPathname("/");
    window.scrollTo({ top: 0 });
  };

  const showHome = isHomePath(pathname);

  return (
    <div className="min-h-screen bg-base text-fg-primary selection:bg-btn-primary-bg selection:text-btn-primary-fg">
      {/* Skip to content link for keyboard navigation */}
      <a
        href="#main-content"
        className="button-sm sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:inline-flex focus:min-h-[44px] focus:items-center focus:rounded-md focus:bg-btn-primary-bg focus:px-3 focus:py-2 focus:text-btn-primary-fg"
      >
        Skip to main content
      </a>

      <Navbar theme={theme} onToggleTheme={toggleTheme} isNotFound={!showHome} />

      {showHome ? (
        <main id="main-content">
          <Hero />
          <Projects />
          <Experience />
          <TechStack />
          <About />
          <Contact />
        </main>
      ) : (
        <NotFound onNavigateHome={handleNavigateHome} />
      )}

      <Footer />
    </div>
  );
}
