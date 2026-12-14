import { ABOUT_PRINCIPLES } from "@/data/studio";
import { FadeIn, SectionHeader, StaggerGrid, StaggerItem } from "@/components/MotionPrimitives";

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-b border-white/[0.06] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left: Narrative */}
          <div className="lg:col-span-6">
            <SectionHeader
              label="ABOUT THE STUDIO"
              title="More Than Just Building Websites."
            />

            <FadeIn delay={0.08} className="mt-6 space-y-4 text-base leading-relaxed text-[#9298A3]">
              <p>
                HES.DEV is an independent software engineering studio focused on
                creating high-performance websites, custom web applications, and
                reliable digital infrastructure.
              </p>
              <p>
                We believe great software should be fast, secure, maintainable,
                and designed to solve real-world problems.
              </p>
              <p>
                Every project is approached with engineering precision,
                transparent communication, and long-term scalability in mind.
              </p>
            </FadeIn>
          </div>

          {/* Right: Core Principles */}
          <StaggerGrid className="space-y-4 lg:col-span-6">
            {ABOUT_PRINCIPLES.map((principle) => (
              <StaggerItem key={principle.index}>
                <div className="group rounded-xl border border-white/[0.08] bg-[#101216] p-6 transition-colors hover:border-white/[0.16]">
                  <div className="flex items-start gap-4">
                    <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[#4F8CFF]/30 bg-[#4F8CFF]/10 font-mono text-xs font-medium text-[#4F8CFF]">
                      {principle.index}
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-[#F5F5F5]">
                        {principle.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#9298A3]">
                        {principle.description}
                      </p>
                    </div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </div>
    </section>
  );
}
