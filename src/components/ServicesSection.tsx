import { Building2, Code2, Layers, ShieldCheck, Target } from "lucide-react";
import { SERVICES, type ServiceItem } from "@/data/studio";
import { SectionHeader, StaggerGrid, StaggerItem } from "@/components/MotionPrimitives";

function ServiceIcon({ icon }: { icon: ServiceItem["icon"] }) {
  const iconClass = "h-5 w-5 text-[#4F8CFF]";
  switch (icon) {
    case "code":
      return <Code2 className={iconClass} />;
    case "building":
      return <Building2 className={iconClass} />;
    case "target":
      return <Target className={iconClass} />;
    case "layers":
      return <Layers className={iconClass} />;
    case "shield":
      return <ShieldCheck className={iconClass} />;
  }
}

export function ServicesSection() {
  return (
    <section
      id="services"
      className="border-b border-white/[0.06] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="WHAT WE DO"
          title="Digital Solutions, Engineered With Purpose."
        />

        <StaggerGrid className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => (
            <StaggerItem
              key={service.id}
              className={
                index === 3 ? "md:col-span-1 lg:col-span-1" : ""
              }
            >
              <div className="group relative flex h-full flex-col justify-between rounded-xl border border-white/[0.08] bg-[#101216] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#4F8CFF]/35 hover:bg-[#14171D]">
                <div>
                  <div className="flex items-center justify-between">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.08] bg-[#08090B] transition-colors group-hover:border-[#4F8CFF]/30">
                      <ServiceIcon icon={service.icon} />
                    </div>
                    <span className="font-mono text-[11px] tracking-wider text-[#646A75]">
                      {service.tag}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-semibold tracking-tight text-[#F5F5F5]">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#9298A3]">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 h-px w-full bg-gradient-to-r from-white/[0.06] via-white/[0.03] to-transparent transition-colors group-hover:from-[#4F8CFF]/40" />
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
