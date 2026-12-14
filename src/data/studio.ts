export interface NavLink {
  label: string;
  href: string;
}

export interface TrustHighlight {
  label: string;
  title: string;
  detail: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: "code" | "building" | "target" | "layers" | "shield";
  tag: string;
}

export interface ProjectItem {
  number: string;
  name: string;
  category: string;
  description: string;
  tags: string[];
  mockupType: "booking" | "barber" | "platform";
  url?: string;
}

export interface TechItem {
  name: string;
  role: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface PricingTier {
  name: string;
  price: string;
  delivery: string;
  description: string;
  featured?: boolean;
}

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

export const TRUST_HIGHLIGHTS: TrustHighlight[] = [
  {
    label: "PERFORMANCE FIRST",
    title: "Lighthouse target: 95–100",
    detail: "Lean bundles, semantic markup, and fast time-to-interactive.",
  },
  {
    label: "CUSTOM ENGINEERING",
    title: "Built with modern technologies.",
    detail: "No bloated site builders or rigid off-the-shelf templates.",
  },
  {
    label: "SECURITY MINDED",
    title: "Defensive security and OWASP practices.",
    detail: "Input validation, hardened headers, and secure data flows.",
  },
  {
    label: "FULL OWNERSHIP",
    title: "100% source code ownership for clients.",
    detail: "Clean repository handover with zero vendor lock-in.",
  },
];

export const ABOUT_PRINCIPLES = [
  {
    index: "01",
    title: "Engineering over shortcuts.",
    description:
      "Every module is structured for clarity, maintainability, and long-term reliability rather than quick-fix patches.",
  },
  {
    index: "02",
    title: "Performance by design.",
    description:
      "Speed and responsiveness are engineered from the first line of code—not treated as an afterthought.",
  },
  {
    index: "03",
    title: "Ownership without limitations.",
    description:
      "Your digital product belongs completely to you—full source code, repository history, and infrastructure control.",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "custom-web",
    title: "Custom Website Development",
    description:
      "High-performance, responsive, and SEO-friendly websites built with custom code.",
    icon: "code",
    tag: "01 / WEB",
  },
  {
    id: "company-profile",
    title: "Business & Company Profile",
    description:
      "Professional digital presence for businesses, companies, and organizations.",
    icon: "building",
    tag: "02 / BRAND",
  },
  {
    id: "landing-page",
    title: "Landing Page Development",
    description:
      "Conversion-focused landing pages designed to turn visitors into customers.",
    icon: "target",
    tag: "03 / GROWTH",
  },
  {
    id: "web-apps",
    title: "Custom Web Applications",
    description:
      "Database-driven applications, booking systems, dashboards, and management platforms.",
    icon: "layers",
    tag: "04 / SYSTEMS",
  },
  {
    id: "cybersecurity",
    title: "Defensive Cybersecurity & Maintenance",
    description:
      "Security hardening, input validation, website maintenance, backup, and uptime monitoring.",
    icon: "shield",
    tag: "05 / SECURITY",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    number: "01",
    name: "Nurrias Pengantin",
    category: "Booking Website",
    description:
      "A custom booking website with CRUD functionality and WhatsApp API integration.",
    tags: ["Custom Web", "CRUD System", "WhatsApp API", "Booking Flow"],
    mockupType: "booking",
  },
  {
    number: "02",
    name: "Mahes Barbershop",
    category: "Business Website & Booking System",
    description:
      "A barbershop website featuring an online booking management system and WhatsApp integration.",
    tags: ["Business Web", "Booking Management", "WhatsApp Integration", "Responsive UI"],
    mockupType: "barber",
  },
  {
    number: "03",
    name: "Sekarsuli Coffee & Masakan Jawa",
    category: "Full-Stack Business Platform",
    description:
      "A custom booking platform with CRUD functionality, WhatsApp API integration, and payment gateway integration.",
    tags: ["Full-Stack", "CRUD Platform", "WhatsApp API", "Payment Gateway"],
    mockupType: "platform",
  },
];

export const TECH_STACK: TechItem[] = [
  { name: "Next.js", role: "Full-Stack Framework" },
  { name: "TypeScript", role: "Type-Safe Language" },
  { name: "Tailwind CSS", role: "Design System & UI" },
  { name: "PostgreSQL", role: "Relational Database" },
  { name: "Prisma ORM", role: "Data Modeling" },
  { name: "Node.js", role: "Runtime & APIs" },
  { name: "Git", role: "Version Control" },
  { name: "GitHub", role: "Code Hosting & CI" },
  { name: "Figma", role: "Interface Prototyping" },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Discovery & Consultation",
    description:
      "Understanding business needs, goals, and project requirements.",
  },
  {
    step: "02",
    title: "Architecture Planning",
    description:
      "Defining sitemap, information architecture, and system structure.",
  },
  {
    step: "03",
    title: "UI/UX Design",
    description:
      "Designing a modern, intuitive, and responsive interface.",
  },
  {
    step: "04",
    title: "Custom Development",
    description:
      "Building with clean, modular, and maintainable code.",
  },
  {
    step: "05",
    title: "QA & Security Testing",
    description:
      "Testing performance, responsiveness, and common security vulnerabilities.",
  },
  {
    step: "06",
    title: "Client Evaluation",
    description:
      "Reviewing the preview and implementing agreed revisions.",
  },
  {
    step: "07",
    title: "Deployment & Handover",
    description:
      "Launching the website and transferring full source code ownership.",
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    name: "Landing Page & Portfolio",
    price: "Rp 350.000",
    delivery: "Estimated delivery: 3–5 days",
    description:
      "Focused single-page presence engineered for clarity, speed, and conversion.",
  },
  {
    name: "Business Website & UMKM",
    price: "Rp 650.000",
    delivery: "Estimated delivery: 5–7 days",
    description:
      "Structured multi-section website tailored for growing local businesses and UMKM.",
  },
  {
    name: "Company Profile & Catalog",
    price: "Rp 1.200.000",
    delivery: "Estimated delivery: 7–10 days",
    description:
      "Comprehensive corporate identity with structured service or product showcase.",
    featured: true,
  },
  {
    name: "Custom Web Application",
    price: "Starting from Rp\u00A02.500.000",
    delivery: "Estimated delivery: 14–21 days",
    description:
      "Tailored full-stack systems, booking platforms, dashboards, and database workflows.",
  },
  {
    name: "Maintenance & Security Audit",
    price: "Rp 150.000/month",
    delivery: "Ongoing monthly coverage",
    description:
      "Defensive security checks, input validation reviews, backups, and uptime monitoring.",
  },
];

export const DIFFERENTIATORS: string[] = [
  "Custom-coded solutions instead of rigid instant templates.",
  "Performance-focused development.",
  "Security-conscious implementation.",
  "Direct communication with the developer.",
  "100% source code ownership.",
  "Transparent development process.",
  "Free bug fixes for issues originating from the developer's code, according to the service agreement.",
];

export const CONTACT_INFO = {
  whatsappDisplay: "081229021690",
  whatsappUrl: "https://wa.me/6281229021690",
  email: "halo@hes.dev",
  emailUrl: "mailto:halo@hes.dev",
  githubUrl: "https://github.com/BrockgamingHD",
  location: "Yogyakarta, Indonesia",
};
