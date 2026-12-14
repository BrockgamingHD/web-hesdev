import { CheckCircle2, GitBranch, Lock, Shield, TerminalSquare } from "lucide-react";
import { DIFFERENTIATORS } from "@/data/studio";
import { FadeIn, SectionHeader, StaggerGrid, StaggerItem } from "@/components/MotionPrimitives";

export function WhyChooseSection() {
  return (
    <section
      id="why-hesdev"
      className="border-b border-white/[0.06] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Differentiators */}
          <div className="lg:col-span-6">
            <SectionHeader
              label="WHY CHOOSE HES.DEV"
              title="Your Digital Product. Your Ownership."
            />

            <StaggerGrid className="mt-8 space-y-3.5">
              {DIFFERENTIATORS.map((item) => (
                <StaggerItem key={item}>
                  <div className="flex items-start gap-3 rounded-lg border border-white/[0.06] bg-[#101216]/70 px-4 py-3 transition-colors hover:border-white/[0.14]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#4F8CFF]" />
                    <span className="text-sm leading-relaxed text-[#D0D5DD]">
                      {item}
                    </span>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>

          {/* Right Column: Technical Ownership Visual */}
          <FadeIn delay={0.1} className="lg:col-span-6">
            <div className="relative rounded-xl border border-white/[0.09] bg-[#101216] p-6 sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#4F8CFF]/45 to-transparent"
              />

              <div className="flex items-center justify-between border-b border-white/[0.07] pb-4">
                <div className="flex items-center gap-2 font-mono text-xs text-[#F5F5F5]">
                  <TerminalSquare className="h-4 w-4 text-[#4F8CFF]" />
                  <span>handover-manifest.json</span>
                </div>
                <span className="rounded border border-[#4F8CFF]/30 bg-[#4F8CFF]/10 px-2 py-0.5 font-mono text-[10px] text-[#4F8CFF]">
                  CLIENT-OWNED
                </span>
              </div>

              <div className="mt-6 space-y-4">
                <div className="flex items-start gap-3.5 rounded-lg border border-white/[0.06] bg-[#08090B] p-4">
                  <GitBranch className="mt-0.5 h-4 w-4 shrink-0 text-[#4F8CFF]" />
                  <div>
                    <p className="font-mono text-xs font-medium text-[#F5F5F5]">
                      Full Repository Transfer
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#9298A3]">
                      Complete source code, commit history, environment
                      templates, and deployment documentation delivered cleanly.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-lg border border-white/[0.06] bg-[#08090B] p-4">
                  <Shield className="mt-0.5 h-4 w-4 shrink-0 text-[#4F8CFF]" />
                  <div>
                    <p className="font-mono text-xs font-medium text-[#F5F5F5]">
                      Defensive Security Baseline
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#9298A3]">
                      Input sanitization, secure headers, and OWASP-aligned
                      checks baked into the build—not bolted on later.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-lg border border-white/[0.06] bg-[#08090B] p-4">
                  <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[#4F8CFF]" />
                  <div>
                    <p className="font-mono text-xs font-medium text-[#F5F5F5]">
                      Zero Platform Lock-In
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#9298A3]">
                      Deploy on your own infrastructure or preferred cloud
                      provider with direct developer accountability.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
