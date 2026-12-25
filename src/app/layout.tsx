import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { PROFILE_DATA } from "@/data/portfolio";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://prabhat-bio.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Prabhat Kanti Pandit | Senior Associate (Assistant Manager) & Full-Stack AI Engineer",
    template: "%s | Prabhat Kanti Pandit",
  },
  description:
    "Portfolio of Prabhat Kanti Pandit — Senior Associate (Assistant Manager) at PwC India with 7+ years of experience in React, Next.js, TypeScript, JavaScript, Node.js, Python, React Native, Flutter, Google Cloud, Claude AI, and Obsidian AI.",
  keywords: [
    "Prabhat Kanti Pandit",
    "Senior Associate PwC India",
    "Assistant Manager",
    "Full Stack Developer",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "React",
    "Node.js",
    "Python",
    "Django",
    "FastAPI",
    "React Native",
    "Flutter",
    "Obsidian AI",
    "Claude AI",
    "Google Cloud",
  ],
  authors: [{ name: PROFILE_DATA.name, url: SITE_URL }],
  creator: PROFILE_DATA.name,
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: SITE_URL,
    title:
      "Prabhat Kanti Pandit | Senior Associate (Assistant Manager) & Full-Stack AI Engineer",
    description:
      "7+ years building scalable web, mobile, and AI-enabled applications (PwC India, LTIMindtree, Obsidian AI).",
    siteName: "Prabhat Kanti Pandit Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Prabhat Kanti Pandit | Senior Associate (Assistant Manager) & Full-Stack AI Engineer",
    description:
      "7+ years building scalable web, mobile, and AI-enabled applications (PwC India, LTIMindtree, Obsidian AI).",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  dateModified: "2026-12-25",
  mainEntity: {
    "@type": "Person",
    name: PROFILE_DATA.name,
    jobTitle: PROFILE_DATA.currentRole,
    worksFor: {
      "@type": "Organization",
      name: PROFILE_DATA.currentCompany,
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Kolkata",
      addressCountry: "IN",
    },
    email: PROFILE_DATA.email,
    telephone: PROFILE_DATA.phone,
    url: SITE_URL,
    sameAs: [
      "https://github.com/gitcoder-23",
      "https://www.linkedin.com/in/prabhat-kanti-pandit-softwareengineer/",
      "https://obsidian-ai-1.vercel.app/",
    ],
    hasCredential: [
      {
        "@type": "EducationalOccupationalCredential",
        name: "Claude AI Certificate",
        recognizedBy: { "@type": "Organization", name: "Anthropic" },
      },
      {
        "@type": "EducationalOccupationalCredential",
        name: "Google Cloud All Certificate Programs",
        recognizedBy: { "@type": "Organization", name: "Google Cloud" },
      },
    ],
    knowsAbout: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Node.js",
      "Python",
      "Django",
      "FastAPI",
      "React Native",
      "Flutter",
      "PostgreSQL",
      "Google Cloud Platform",
      "Claude AI",
      "AI Agents",
    ],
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
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
