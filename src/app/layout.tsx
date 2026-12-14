import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "HES.DEV — Engineering-Driven Software, Web, & Defensive Cybersecurity",
  description:
    "An independent software engineering studio delivering modern, custom-coded, high-performance, and secure digital solutions for businesses, startups, organizations, and individuals.",
  keywords: [
    "HES.DEV",
    "Software Engineering Studio",
    "Custom Web Development",
    "Web Applications",
    "Defensive Cybersecurity",
    "Next.js",
    "TypeScript",
    "Yogyakarta",
  ],
  authors: [{ name: "HES.DEV" }],
  openGraph: {
    title: "HES.DEV — Engineering-Driven Software, Web, & Defensive Cybersecurity",
    description:
      "Modern, custom-coded, high-performance, and security-first web applications and digital infrastructure.",
    type: "website",
    locale: "en_US",
    siteName: "HES.DEV",
  },
  twitter: {
    card: "summary_large_image",
    title: "HES.DEV — Independent Software Engineering Studio",
    description:
      "Engineering Digital Experiences That Perform. Custom websites, scalable applications, and defensive cybersecurity.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark`}
    >
      <body className="min-h-screen bg-[#08090B] text-[#F5F5F5] antialiased selection:bg-[#4F8CFF]/25 selection:text-[#F5F5F5]">
        {children}
      </body>
    </html>
  );
}
