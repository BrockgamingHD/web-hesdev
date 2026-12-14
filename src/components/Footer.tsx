import { MessageCircle } from "lucide-react";
import { GitHubIcon } from "@/components/GitHubIcon";
import { CONTACT_INFO, NAV_LINKS } from "@/data/studio";

export function Footer() {
  return (
    <footer className="bg-[#08090B] py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 border-b border-white/[0.06] pb-8 md:flex-row md:items-center">
          <div>
            <a
              href="#home"
              className="inline-flex items-center gap-2 font-mono text-sm font-semibold tracking-tight text-[#F5F5F5]"
            >
              <span>
                HES<span className="text-[#4F8CFF]">.DEV</span>
              </span>
            </a>
            <p className="mt-2 text-sm text-[#9298A3]">
              Engineering-Driven Software, Web, &amp; Defensive Cybersecurity.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <nav aria-label="Footer navigation" className="flex flex-wrap gap-5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm text-[#9298A3] transition-colors hover:text-[#F5F5F5]"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2.5">
              <a
                href={CONTACT_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="HES.DEV GitHub"
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-white/[0.08] bg-[#101216] text-[#9298A3] transition-colors hover:border-white/20 hover:text-[#F5F5F5]"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>
              <a
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="HES.DEV WhatsApp"
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-white/[0.08] bg-[#101216] text-[#9298A3] transition-colors hover:border-white/20 hover:text-[#F5F5F5]"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-2 text-xs text-[#646A75] sm:flex-row sm:items-center">
          <p>© 2026 HES.DEV. All rights reserved.</p>
          <p className="font-mono">{CONTACT_INFO.location}</p>
        </div>
      </div>
    </footer>
  );
}
