import { PROFILE_DATA } from "@/data/portfolio";
import { Bot, Code2, Globe, Mail, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer
      id="contact"
      className="border-t border-slate-200/70 bg-white/50 py-12 backdrop-blur-lg dark:border-slate-800/70 dark:bg-slate-950/50"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              Let&apos;s Build Something Impactful
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {PROFILE_DATA.currentRole} @ {PROFILE_DATA.currentCompany} •{" "}
              {PROFILE_DATA.location}
            </p>
            <div className="mt-3 flex flex-wrap gap-4 text-sm text-slate-700 dark:text-slate-300">
              <a
                href={`mailto:${PROFILE_DATA.email}`}
                className="inline-flex items-center gap-1.5 hover:text-indigo-600 dark:hover:text-indigo-400"
              >
                <Mail className="h-4 w-4 text-indigo-500" />
                {PROFILE_DATA.email}
              </a>
              <a
                href={`tel:${PROFILE_DATA.phone.replace(/[^+\d]/g, "")}`}
                className="inline-flex items-center gap-1.5 hover:text-indigo-600 dark:hover:text-indigo-400"
              >
                <Phone className="h-4 w-4 text-indigo-500" />
                {PROFILE_DATA.phone}
              </a>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href="https://obsidian-ai-1.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-surface inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold text-slate-800 hover:text-indigo-600 dark:text-slate-200 dark:hover:text-indigo-400"
            >
              <Bot className="h-4 w-4" />
              Obsidian AI
            </a>
            <a
              href="https://github.com/gitcoder-23"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-surface inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold text-slate-800 hover:text-indigo-600 dark:text-slate-200 dark:hover:text-indigo-400"
            >
              <Code2 className="h-4 w-4" />
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/prabhat-kanti-pandit-softwareengineer/"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-surface inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold text-slate-800 hover:text-indigo-600 dark:text-slate-200 dark:hover:text-indigo-400"
            >
              <Globe className="h-4 w-4" />
              LinkedIn
            </a>
          </div>
        </div>

        <p className="mt-8 border-t border-slate-200/60 pt-6 text-center text-xs text-slate-500 dark:border-slate-800/60 dark:text-slate-500">
          © 2026 {PROFILE_DATA.name}. All rights reserved. Crafted with passion for scalable engineering &amp; AI.
        </p>
      </div>
    </footer>
  );
}
