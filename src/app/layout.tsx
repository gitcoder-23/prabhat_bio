import { ThemeProvider } from "@/components/theme/ThemeProvider";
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

export const metadata: Metadata = {
  title:
    "Prabhat Kanti Pandit | Senior Associate (Assistant Manager) & Full-Stack AI Engineer",
  description:
    "Portfolio of Prabhat Kanti Pandit — Senior Associate (Assistant Manager) at PwC India with 6.11+ years of experience in React, Next.js, TypeScript, Node.js, Python, React Native, Flutter, Google Cloud, Claude AI, and Obsidian AI.",
  keywords: [
    "Prabhat Kanti Pandit",
    "Senior Associate PwC India",
    "Assistant Manager",
    "Full Stack Developer",
    "Next.js",
    "TypeScript",
    "React",
    "Node.js",
    "Python",
    "Obsidian AI",
    "Claude AI",
    "Google Cloud",
  ],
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
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
