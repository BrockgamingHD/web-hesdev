import { TECH_STACK } from "@/data/studio";
import { SectionHeader, StaggerGrid, StaggerItem } from "@/components/MotionPrimitives";

export function TechStackSection() {
  return (
    <section
      id="technology"
      className="border-b border-white/[0.06] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="OUR TECHNOLOGY"
          title="Modern Tools. Solid Engineering."
        />

        <StaggerGrid className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {TECH_STACK.map((tech) => (
            <StaggerItem key={tech.name}>
              <div className="group flex flex-col justify-between rounded-lg border border-white/[0.08] bg-[#101216] px-4 py-3.5 transition-colors hover:border-white/[0.16] hover:bg-[#14171D]">
                <div className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#4F8CFF]/70 transition-colors group-hover:bg-[#4F8CFF]" />
                  <span className="text-sm font-medium text-[#F5F5F5]">
                    {tech.name}
                  </span>
                </div>
                <span className="mt-1 pl-3.5 font-mono text-[11px] text-[#646A75]">
                  {tech.role}
                </span>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
