import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  GithubLogo,
  LinkedinLogo,
} from "@phosphor-icons/react";
import { PROFILE } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";

const textLinkClass =
  "button-sm inline-flex min-h-[44px] items-center gap-2 rounded-md px-2 py-2 whitespace-nowrap text-fg-secondary transition-[color,background-color,transform] duration-300 ease-editorial hover:bg-subtle hover:text-fg-primary active:scale-[0.98]";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = PROFILE.email;
      textarea.setAttribute("readonly", "true");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 3000);
  };

  return (
    <section id="contact" aria-labelledby="contact-heading" className="py-12 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="max-w-[680px]">
            <h2 id="contact-heading" className="heading-4 sm:heading-3 text-fg-primary">
              Contact
            </h2>
            <p className="body-3 mt-4 text-fg-muted">
              Available for full-time engineering roles and technical collaborations.
            </p>

            {/* Direct email link + copy action */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="title-2 sm:heading-6 break-all rounded font-mono text-fg-primary underline-offset-4 transition-colors duration-300 ease-editorial hover:text-accent hover:underline"
              >
                {PROFILE.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="button-sm inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-md border border-border-subtle bg-surface px-3 py-2 whitespace-nowrap text-fg-primary transition-[transform,border-color,background-color] duration-300 ease-editorial hover:border-border-strong hover:bg-subtle active:scale-[0.98]"
              >
                {copied ? (
                  <Check size={16} weight="bold" aria-hidden="true" className="text-accent" />
                ) : (
                  <Copy size={16} weight="regular" aria-hidden="true" />
                )}
                <span>{copied ? "Copied" : "Copy"}</span>
              </button>
            </div>

            <div aria-live="polite" role="status" className="min-h-[20px] pt-2">
              {copied && (
                <p className="caption-4 text-status-success">Email copied to clipboard</p>
              )}
            </div>

            {/* Single-layer direct links */}
            <ul className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-border-subtle pt-4">
              <li>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={textLinkClass}
                >
                  <GithubLogo size={18} weight="regular" aria-hidden="true" />
                  <span>GitHub</span>
                  <ArrowUpRight size={14} weight="regular" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={textLinkClass}
                >
                  <LinkedinLogo size={18} weight="regular" aria-hidden="true" />
                  <span>LinkedIn</span>
                  <ArrowUpRight size={14} weight="regular" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={textLinkClass}
                >
                  <FileText size={18} weight="regular" aria-hidden="true" />
                  <span>Resume</span>
                  <ArrowUpRight size={14} weight="regular" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
