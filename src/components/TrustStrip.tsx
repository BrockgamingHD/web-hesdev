import { TRUST_HIGHLIGHTS } from "@/data/studio";
import { StaggerGrid, StaggerItem } from "@/components/MotionPrimitives";

export function TrustStrip() {
  return (
    <section
      aria-label="Engineering Highlights"
      className="border-b border-white/[0.06] bg-[#101216]/60"
    >
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <StaggerGrid className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-white/[0.07]">
          {TRUST_HIGHLIGHTS.map((item, idx) => (
            <StaggerItem
              key={item.label}
              className={`${idx > 0 ? "lg:pl-7" : ""} ${
                idx < TRUST_HIGHLIGHTS.length - 1 ? "lg:pr-7" : ""
              }`}
            >
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#4F8CFF]">
                {item.label}
              </p>
              <h2 className="mt-2 text-sm font-semibold text-[#F5F5F5]">
                {item.title}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-[#9298A3]">
                {item.detail}
              </p>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
