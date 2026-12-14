"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Mail, MapPin, MessageCircle, Send } from "lucide-react";
import { GitHubIcon } from "@/components/GitHubIcon";
import { CONTACT_INFO } from "@/data/studio";
import { FadeIn, SectionHeader } from "@/components/MotionPrimitives";

const PROJECT_TYPES = [
  "Landing Page & Portfolio",
  "Business Website & UMKM",
  "Company Profile & Catalog",
  "Custom Web Application",
  "Defensive Cybersecurity & Maintenance",
];

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [projectType, setProjectType] = useState(PROJECT_TYPES[0]);
  const [message, setMessage] = useState("");
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formattedMessage = [
      "Hello HES.DEV, I would like to discuss a project.",
      "",
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      `Project Type: ${projectType}`,
      `Message: ${message.trim()}`,
    ].join("\n");

    const waUrl = `${CONTACT_INFO.whatsappUrl}?text=${encodeURIComponent(
      formattedMessage
    )}`;

    window.open(waUrl, "_blank", "noopener,noreferrer");
    setSubmittedNotice(true);
  };

  return (
    <section
      id="contact"
      className="border-b border-white/[0.06] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Direct Contact Info */}
          <div className="lg:col-span-5">
            <SectionHeader
              label="LET'S BUILD SOMETHING."
              title="Have an Idea? Let's Engineer It."
              description="Whether you need a professional business website, a custom web application, or a complete digital solution, HES.DEV is ready to help."
            />

            <FadeIn delay={0.08} className="mt-8 flex flex-wrap gap-3">
              <a
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-[#4F8CFF] px-4 py-2.5 text-sm font-medium text-[#08090B] transition-colors hover:bg-[#6B9FFF]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Chat on WhatsApp</span>
              </a>

              <a
                href={CONTACT_INFO.emailUrl}
                className="inline-flex items-center gap-2 rounded-md border border-white/10 bg-[#101216] px-4 py-2.5 text-sm font-medium text-[#F5F5F5] transition-colors hover:border-white/25 hover:bg-[#15181E]"
              >
                <Mail className="h-4 w-4" />
                <span>Send an Email</span>
              </a>
            </FadeIn>

            <FadeIn
              delay={0.12}
              className="mt-8 space-y-3 rounded-xl border border-white/[0.08] bg-[#101216] p-5"
            >
              <a
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between text-sm text-[#9298A3] transition-colors hover:text-[#F5F5F5]"
              >
                <span className="inline-flex items-center gap-2.5">
                  <MessageCircle className="h-4 w-4 text-[#4F8CFF]" />
                  <span>WhatsApp</span>
                </span>
                <span className="font-mono text-xs text-[#F5F5F5]">
                  {CONTACT_INFO.whatsappDisplay}
                </span>
              </a>

              <div className="h-px bg-white/[0.06]" />

              <a
                href={CONTACT_INFO.emailUrl}
                className="flex items-center justify-between text-sm text-[#9298A3] transition-colors hover:text-[#F5F5F5]"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-[#4F8CFF]" />
                  <span>Email</span>
                </span>
                <span className="font-mono text-xs text-[#F5F5F5]">
                  {CONTACT_INFO.email}
                </span>
              </a>

              <div className="h-px bg-white/[0.06]" />

              <a
                href={CONTACT_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between text-sm text-[#9298A3] transition-colors hover:text-[#F5F5F5]"
              >
                <span className="inline-flex items-center gap-2.5">
                  <GitHubIcon className="h-4 w-4 text-[#4F8CFF]" />
                  <span>GitHub</span>
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-xs text-[#F5F5F5]">
                  <span>BrockgamingHD</span>
                  <ArrowUpRight className="h-3 w-3" />
                </span>
              </a>

              <div className="h-px bg-white/[0.06]" />

              <div className="flex items-center justify-between text-sm text-[#9298A3]">
                <span className="inline-flex items-center gap-2.5">
                  <MapPin className="h-4 w-4 text-[#4F8CFF]" />
                  <span>Location</span>
                </span>
                <span className="font-mono text-xs text-[#F5F5F5]">
                  {CONTACT_INFO.location}
                </span>
              </div>
            </FadeIn>
          </div>

          {/* Right Column: WhatsApp Brief Form */}
          <FadeIn delay={0.1} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-xl border border-white/[0.08] bg-[#101216] p-6 sm:p-8"
            >
              <div className="flex items-center justify-between border-b border-white/[0.07] pb-4">
                <h3 className="text-base font-semibold text-[#F5F5F5]">
                  Start a Project Brief
                </h3>
                <span className="font-mono text-[11px] text-[#8A909B]">
                  VIA WHATSAPP
                </span>
              </div>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs font-medium text-[#9298A3]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="mt-2 w-full rounded-md border border-white/[0.1] bg-[#08090B] px-3.5 py-2.5 text-sm text-[#F5F5F5] placeholder:text-[#646A75] focus:border-[#4F8CFF] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-xs font-medium text-[#9298A3]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="mt-2 w-full rounded-md border border-white/[0.1] bg-[#08090B] px-3.5 py-2.5 text-sm text-[#F5F5F5] placeholder:text-[#646A75] focus:border-[#4F8CFF] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-project-type"
                  className="block font-mono text-xs font-medium text-[#9298A3]"
                >
                  Project Type
                </label>
                <select
                  id="contact-project-type"
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                  className="mt-2 w-full rounded-md border border-white/[0.1] bg-[#08090B] px-3.5 py-2.5 text-sm text-[#F5F5F5] focus:border-[#4F8CFF] focus:outline-none"
                >
                  {PROJECT_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs font-medium text-[#9298A3]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your project goals, timeline, and requirements..."
                  className="mt-2 w-full resize-y rounded-md border border-white/[0.1] bg-[#08090B] px-3.5 py-2.5 text-sm text-[#F5F5F5] placeholder:text-[#646A75] focus:border-[#4F8CFF] focus:outline-none"
                />
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-[#8A909B]">
                  Submitting opens WhatsApp with your structured project brief.
                </p>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-[#4F8CFF] px-5 py-2.5 text-sm font-medium text-[#08090B] transition-colors hover:bg-[#6B9FFF]"
                >
                  <Send className="h-4 w-4" />
                  <span>Send via WhatsApp</span>
                </button>
              </div>

              {submittedNotice ? (
                <p className="mt-4 rounded-md border border-[#4F8CFF]/30 bg-[#4F8CFF]/10 px-3.5 py-2 text-xs text-[#C6D8FF]">
                  WhatsApp has been opened with your formatted project brief. If
                  a popup blocker prevented it, use the &quot;Chat on WhatsApp&quot;
                  button on the left.
                </p>
              ) : null}
            </form>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
