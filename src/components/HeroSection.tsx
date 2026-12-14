"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, Copy, Terminal } from "lucide-react";

const CODE_LINES = [
  { text: "const studio = {", indent: 0 },
  { text: 'name: "HES.DEV",', indent: 1 },
  {
    text: 'focus: ["Web Engineering", "Custom Software", "Cybersecurity"],',
    indent: 1,
  },
  { text: 'performance: "Optimized",', indent: 1 },
  { text: 'security: "Security First"', indent: 1 },
  { text: "};", indent: 0 },
];

const RAW_CODE = `const studio = {
  name: "HES.DEV",
  focus: ["Web Engineering", "Custom Software", "Cybersecurity"],
  performance: "Optimized",
  security: "Security First"
};`;

function renderHighlightedLine(line: string) {
  if (line.startsWith("const ")) {
    return (
      <>
        <span className="text-[#9E86FF]">const</span>{" "}
        <span className="text-[#F5F5F5]">studio</span>{" "}
        <span className="text-[#9298A3]">=</span>{" "}
        <span className="text-[#9298A3]">{"{"}</span>
      </>
    );
  }
  if (line.startsWith("name:")) {
    return (
      <>
        <span className="text-[#79B8FF]">name</span>
        <span className="text-[#9298A3]">: </span>
        <span className="text-[#7EE787]">&quot;HES.DEV&quot;</span>
        <span className="text-[#9298A3]">,</span>
      </>
    );
  }
  if (line.startsWith("focus:")) {
    return (
      <>
        <span className="text-[#79B8FF]">focus</span>
        <span className="text-[#9298A3]">: [</span>
        <span className="text-[#7EE787]">&quot;Web Engineering&quot;</span>
        <span className="text-[#9298A3]">, </span>
        <span className="text-[#7EE787]">&quot;Custom Software&quot;</span>
        <span className="text-[#9298A3]">, </span>
        <span className="text-[#7EE787]">&quot;Cybersecurity&quot;</span>
        <span className="text-[#9298A3]">],</span>
      </>
    );
  }
  if (line.startsWith("performance:")) {
    return (
      <>
        <span className="text-[#79B8FF]">performance</span>
        <span className="text-[#9298A3]">: </span>
        <span className="text-[#7EE787]">&quot;Optimized&quot;</span>
        <span className="text-[#9298A3]">,</span>
      </>
    );
  }
  if (line.startsWith("security:")) {
    return (
      <>
        <span className="text-[#79B8FF]">security</span>
        <span className="text-[#9298A3]">: </span>
        <span className="text-[#7EE787]">&quot;Security First&quot;</span>
      </>
    );
  }
  return <span className="text-[#9298A3]">{line}</span>;
}

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const [visibleLines, setVisibleLines] = useState(1);
  const [copied, setCopied] = useState(false);

  const effectiveVisibleLines = prefersReducedMotion
    ? CODE_LINES.length
    : visibleLines;

  useEffect(() => {
    if (prefersReducedMotion || visibleLines >= CODE_LINES.length) return;
    const timer = setTimeout(() => {
      setVisibleLines((prev) => Math.min(prev + 1, CODE_LINES.length));
    }, 180);
    return () => clearTimeout(timer);
  }, [visibleLines, prefersReducedMotion]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(RAW_CODE);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-white/[0.06] pt-14 pb-20 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32"
    >
      {/* Subtle Grid + Ambient Blue Lighting */}
      <div
        aria-hidden="true"
        className="bg-engineering-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_35%,transparent_80%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[#4F8CFF]/[0.09] blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Core Value Proposition */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.09] bg-[#101216] px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-[0.16em] text-[#9298A3]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#4F8CFF]" />
              <span>INDEPENDENT SOFTWARE ENGINEERING STUDIO</span>
            </div>

            <h1 className="mt-6 text-4xl font-semibold tracking-tight text-[#F5F5F5] sm:text-5xl lg:text-[54px] lg:leading-[1.08]">
              Engineering Digital Experiences That{" "}
              <span className="bg-gradient-to-r from-[#F5F5F5] via-[#C6D8FF] to-[#4F8CFF] bg-clip-text text-transparent">
                Perform.
              </span>
            </h1>

            <p className="mt-5 text-lg font-medium leading-snug text-[#D0D5DD] sm:text-xl">
              Custom websites, scalable applications, and security-focused digital
              solutions built with precision.
            </p>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#9298A3]">
              HES.DEV engineers modern digital products with clean custom code,
              exceptional performance, and security-first architecture.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-md bg-[#4F8CFF] px-5 py-2.5 text-sm font-medium text-[#08090B] transition-all hover:bg-[#6B9FFF]"
              >
                <span>Start a Project</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-md border border-white/10 bg-[#101216] px-5 py-2.5 text-sm font-medium text-[#F5F5F5] transition-colors hover:border-white/25 hover:bg-[#15181E]"
              >
                <span>Explore Projects</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Animated Terminal / Code Interface */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative rounded-xl border border-white/[0.09] bg-[#101216] shadow-[0_20px_70px_-20px_rgba(0,0,0,0.85)]">
              {/* Subtle top highlight */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[#4F8CFF]/50 to-transparent"
              />

              {/* Terminal Header */}
              <div className="flex items-center justify-between border-b border-white/[0.07] px-4 py-3">
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  </div>
                  <span className="ml-2 inline-flex items-center gap-1.5 font-mono text-xs text-[#9298A3]">
                    <Terminal className="h-3.5 w-3.5 text-[#4F8CFF]" />
                    studio.config.ts
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1 rounded border border-white/[0.08] bg-[#08090B] px-2 py-1 font-mono text-[11px] text-[#9298A3] transition-colors hover:border-white/20 hover:text-[#F5F5F5]"
                  aria-label="Copy studio configuration snippet"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-[#7EE787]" />
                      <span className="text-[#7EE787]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Code Body */}
              <div className="overflow-x-hidden px-4 py-5 font-mono text-[11px] leading-6 sm:text-[11.5px]">
                <div className="space-y-0.5">
                  {CODE_LINES.slice(0, effectiveVisibleLines).map((item, idx) => (
                    <div key={idx} className="flex">
                      <span className="w-5 shrink-0 select-none text-right text-xs leading-6 text-[#646A75]">
                        {idx + 1}
                      </span>
                      <span
                        className="ml-3 whitespace-pre-wrap break-words"
                        style={{ paddingLeft: `${item.indent * 12}px` }}
                      >
                        {renderHighlightedLine(item.text)}
                        {idx === effectiveVisibleLines - 1 ? (
                          <span
                            aria-hidden="true"
                            className="ml-1 inline-block h-4 w-[7px] translate-y-[2px] animate-pulse bg-[#4F8CFF]"
                          />
                        ) : null}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Terminal Status Footer */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.07] bg-[#08090B]/60 px-4 py-2.5 font-mono text-[11px] text-[#9298A3]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#4F8CFF]" />
                  TypeScript · Next.js
                </span>
                <span>Security-First Architecture</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
