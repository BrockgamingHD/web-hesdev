import { ArrowRight, Clock, Info } from "lucide-react";
import { PRICING_TIERS } from "@/data/studio";
import { FadeIn, SectionHeader, StaggerGrid, StaggerItem } from "@/components/MotionPrimitives";

export function PricingSection() {
  return (
    <section
      id="pricing"
      className="border-b border-white/[0.06] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="TRANSPARENT PRICING"
          title="Professional Engineering. Rational Pricing."
        />

        <StaggerGrid className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {PRICING_TIERS.map((tier) => (
            <StaggerItem key={tier.name}>
              <div
                className={`flex h-full flex-col justify-between rounded-xl border p-6 transition-colors ${
                  tier.featured
                    ? "border-[#4F8CFF]/45 bg-[#101216] shadow-[0_0_40px_-15px_rgba(79,140,255,0.2)]"
                    : "border-white/[0.08] bg-[#101216] hover:border-white/[0.16]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-semibold text-[#F5F5F5]">
                      {tier.name}
                    </h3>
                    {tier.featured ? (
                      <span className="rounded border border-[#4F8CFF]/40 bg-[#4F8CFF]/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#4F8CFF]">
                        Popular
                      </span>
                    ) : null}
                  </div>

                  <p className="mt-4 font-mono text-2xl font-semibold tracking-tight text-[#F5F5F5]">
                    {tier.price}
                  </p>

                  <div className="mt-2 inline-flex items-center gap-1.5 font-mono text-xs text-[#4F8CFF]">
                    <Clock className="h-3.5 w-3.5" />
                    <span>{tier.delivery}</span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#9298A3]">
                    {tier.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-white/[0.07] pt-5">
                  <a
                    href="#contact"
                    className={`inline-flex w-full items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-colors ${
                      tier.featured
                        ? "bg-[#4F8CFF] text-[#08090B] hover:bg-[#6B9FFF]"
                        : "border border-white/10 bg-[#08090B] text-[#F5F5F5] hover:border-white/25 hover:bg-[#15181E]"
                    }`}
                  >
                    <span>Discuss Your Project</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>

        <FadeIn delay={0.12} className="mt-8">
          <div className="flex items-start gap-3 rounded-lg border border-white/[0.08] bg-[#101216]/70 px-4 py-3.5 text-sm text-[#9298A3]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#4F8CFF]" />
            <p>
              Domain and cloud hosting costs are separate and can be arranged
              under the client&apos;s ownership.
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
