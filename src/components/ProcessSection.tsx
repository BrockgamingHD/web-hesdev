import { PROCESS_STEPS } from "@/data/studio";
import { SectionHeader, StaggerGrid, StaggerItem } from "@/components/MotionPrimitives";

export function ProcessSection() {
  return (
    <section
      id="process"
      className="border-b border-white/[0.06] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="HOW WE WORK"
          title="From Concept to Production."
          description="A structured seven-step engineering workflow designed for clarity, quality assurance, and predictable delivery."
        />

        <StaggerGrid className="relative mt-12 space-y-4">
          {/* Vertical connector line on desktop/tablet */}
          <div
            aria-hidden="true"
            className="absolute top-6 bottom-6 left-[27px] hidden w-px bg-gradient-to-b from-[#4F8CFF]/50 via-white/[0.1] to-transparent sm:block"
          />

          {PROCESS_STEPS.map((item) => (
            <StaggerItem key={item.step}>
              <div className="group relative flex flex-col gap-3 rounded-xl border border-white/[0.08] bg-[#101216] p-5 transition-colors hover:border-white/[0.16] sm:flex-row sm:items-center sm:gap-6 sm:p-6">
                <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#4F8CFF]/35 bg-[#08090B] font-mono text-xs font-semibold text-[#4F8CFF] transition-colors group-hover:border-[#4F8CFF] group-hover:bg-[#4F8CFF]/10">
                  {item.step}
                </div>

                <div className="flex flex-1 flex-col justify-between gap-1.5 sm:flex-row sm:items-center sm:gap-6">
                  <h3 className="text-base font-semibold text-[#F5F5F5] sm:w-64 sm:shrink-0">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#9298A3] sm:flex-1">
                    {item.description}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
