import { ArrowUpRight, CalendarCheck, CreditCard, MessageSquare, Scissors } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/studio";
import { SectionHeader, StaggerGrid, StaggerItem } from "@/components/MotionPrimitives";

function ProjectMockupPlaceholder({ project }: { project: ProjectItem }) {
  return (
    <div className="relative overflow-hidden rounded-lg border border-white/[0.08] bg-[#08090B]">
      {/* Window Chrome */}
      <div className="flex items-center justify-between border-b border-white/[0.06] bg-[#101216]/80 px-3.5 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-white/15" />
          <span className="h-2 w-2 rounded-full bg-white/15" />
          <span className="h-2 w-2 rounded-full bg-white/15" />
        </div>
        <span className="font-mono text-[10px] uppercase tracking-wider text-[#8A909B]">
          UI PREVIEW PLACEHOLDER
        </span>
      </div>

      {/* Architectural Wireframe Preview */}
      <div className="bg-engineering-grid-sm relative flex h-52 flex-col justify-between p-5 sm:h-56">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex min-w-0 items-center gap-1.5 rounded border border-white/[0.08] bg-[#101216] px-2.5 py-1 font-mono text-[10px] text-[#9298A3]">
            {project.mockupType === "booking" && (
              <>
                <CalendarCheck className="h-3 w-3 shrink-0 text-[#4F8CFF]" />
                <span className="truncate">BOOKING &amp; CRUD ENGINE</span>
              </>
            )}
            {project.mockupType === "barber" && (
              <>
                <Scissors className="h-3 w-3 shrink-0 text-[#4F8CFF]" />
                <span className="truncate">APPOINTMENT SCHEDULER</span>
              </>
            )}
            {project.mockupType === "platform" && (
              <>
                <CreditCard className="h-3 w-3 shrink-0 text-[#4F8CFF]" />
                <span className="truncate">FULL-STACK + PAYMENT GATEWAY</span>
              </>
            )}
          </span>

          <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded border border-[#4F8CFF]/25 bg-[#4F8CFF]/10 px-2 py-0.5 font-mono text-[10px] text-[#4F8CFF]">
            <MessageSquare className="h-2.5 w-2.5 shrink-0" />
            <span>WA API</span>
          </span>
        </div>

        {/* Minimal Schematic Layout */}
        <div className="my-auto grid grid-cols-3 gap-2.5 pt-3">
          <div className="col-span-2 space-y-2 rounded-md border border-white/[0.06] bg-[#101216]/90 p-3">
            <div className="h-2 w-20 rounded bg-white/15" />
            <div className="h-2 w-full rounded bg-white/[0.06]" />
            <div className="h-2 w-3/4 rounded bg-white/[0.06]" />
            <div className="mt-2 flex gap-1.5">
              <div className="h-4 w-12 rounded bg-[#4F8CFF]/20" />
              <div className="h-4 w-12 rounded bg-white/[0.05]" />
            </div>
          </div>
          <div className="space-y-2 rounded-md border border-white/[0.06] bg-[#101216]/90 p-3">
            <div className="h-2 w-10 rounded bg-[#4F8CFF]/40" />
            <div className="h-8 w-full rounded bg-white/[0.04]" />
            <div className="h-2 w-full rounded bg-white/[0.06]" />
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 font-mono text-[10px] text-[#8A909B]">
          <span className="shrink-0">PROJECT {project.number}</span>
          <span className="text-right">Screenshot available upon request</span>
        </div>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="border-b border-white/[0.06] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="SELECTED WORK"
          title="Built to Solve Real Problems."
          description="Custom-engineered client systems built for operational clarity, booking automation, and reliable day-to-day performance."
        />

        <StaggerGrid className="mt-12 grid gap-8 lg:grid-cols-3">
          {PROJECTS.map((project) => (
            <StaggerItem key={project.number}>
              <article className="group flex h-full flex-col rounded-xl border border-white/[0.08] bg-[#101216] p-5 transition-colors hover:border-white/[0.16]">
                <ProjectMockupPlaceholder project={project} />

                <div className="mt-5 flex flex-1 flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#4F8CFF]">
                        Project {project.number} · {project.category}
                      </span>
                    </div>

                    <h3 className="mt-2 text-xl font-semibold tracking-tight text-[#F5F5F5]">
                      {project.name}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#9298A3]">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/[0.06]">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded border border-white/[0.08] bg-[#08090B] px-2.5 py-1 font-mono text-[11px] text-[#9298A3]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {project.url ? (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[#4F8CFF] hover:underline"
                      >
                        <span>View Project</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ) : null}
                  </div>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
