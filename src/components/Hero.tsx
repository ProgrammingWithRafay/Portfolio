import { ArrowDownRight } from "@phosphor-icons/react";
import portraitImg from "@/assets/rafay.jpg";
import { PROFILE } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="pt-24 pb-12 sm:pt-28 sm:pb-20 lg:pt-28 lg:pb-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="max-w-[680px] lg:col-span-7">
            <Reveal>
              <p className="caption-4 font-mono text-fg-muted">
                {PROFILE.heroStatus}
              </p>

              <h1
                id="hero-heading"
                className="heading-3 sm:heading-2 lg:heading-1 hero-heading-gradient mt-3 max-w-[680px] sm:mt-4"
              >
                <span className="block">{PROFILE.heroHeadlineLine1}</span>
                <span className="block">{PROFILE.heroHeadlineLine2}</span>
              </h1>

              <p className="body-3 mt-4 max-w-[680px] text-fg-muted sm:mt-6">
                {PROFILE.heroSubheadline}
              </p>

              <div className="mt-6 sm:mt-8">
                <a
                  href="#work"
                  className="button-md inline-flex min-h-[44px] items-center gap-2 rounded-md bg-btn-primary-bg px-3 py-2 whitespace-nowrap text-btn-primary-fg transition-[transform,background-color] duration-300 ease-editorial hover:bg-btn-primary-hover active:scale-[0.98]"
                >
                  <span>{PROFILE.heroPrimaryCta}</span>
                  <ArrowDownRight size={18} weight="regular" aria-hidden="true" />
                </a>
              </div>
            </Reveal>
          </div>

          {/* Clean monochrome portrait (rounded-lg outer 8px, p-2 gap, rounded inner 4px) */}
          <div className="lg:col-span-5">
            <Reveal delayMs={100}>
              <div className="group mx-auto w-full max-w-[320px] rounded-lg border border-border-subtle bg-surface p-2 transition-[border-color] duration-300 ease-editorial hover:border-border-strong sm:max-w-sm lg:mr-0 lg:ml-auto lg:max-w-md">
                <div className="aspect-[4/5] w-full overflow-hidden rounded bg-subtle">
                  <img
                    src={portraitImg}
                    alt="Editorial monochrome portrait of Rafay"
                    width={816}
                    height={1020}
                    fetchPriority="high"
                    decoding="async"
                    className="h-full w-full object-cover object-center grayscale contrast-[1.04] transition-[filter,transform] duration-500 ease-editorial group-hover:scale-[1.02] group-hover:grayscale-[35%] dark:brightness-[0.96] dark:contrast-[1.06]"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
