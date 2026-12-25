import { GlassCard } from "@/components/ui/GlassCard";
import { PROFILE_DATA } from "@/data/portfolio";
import {
  ArrowUpRight,
  Bot,
  Briefcase,
  CheckCircle2,
  Code2,
  Globe,
  Mail,
  MapPin,
} from "lucide-react";

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pb-16 pt-14 sm:pb-24 sm:pt-20"
    >
      {/* Ambient glossy background blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-96 w-96 -translate-x-1/2 rounded-full bg-indigo-500/20 blur-3xl dark:bg-indigo-500/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-24 -z-10 h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl dark:bg-cyan-500/10"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3.5 py-1.5 text-xs font-semibold text-indigo-700 dark:text-indigo-300">
              <Briefcase className="h-3.5 w-3.5" />
              <span>
                {PROFILE_DATA.currentRole} @ {PROFILE_DATA.currentCompany}
              </span>
            </div>

            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
              {PROFILE_DATA.name}
            </h1>

            <p className="mt-3 bg-gradient-to-r from-indigo-600 via-cyan-600 to-violet-600 bg-clip-text text-lg font-bold text-transparent sm:text-xl dark:from-indigo-400 dark:via-cyan-400 dark:to-violet-400">
              {PROFILE_DATA.headline}
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {PROFILE_DATA.summary}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-slate-600 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-indigo-500" />
                {PROFILE_DATA.location}
              </span>
              <span className="inline-flex items-center gap-1.5 font-semibold text-slate-800 dark:text-slate-200">
                • {PROFILE_DATA.experienceYears} Experience
              </span>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="https://obsidian-ai-1.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="glossy-sheen inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/25 transition-transform hover:scale-[1.02]"
              >
                <Bot className="h-4 w-4" />
                <span>Launch Obsidian AI</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href="https://github.com/gitcoder-23"
                target="_blank"
                rel="noopener noreferrer"
                className="glass-surface inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-slate-800 transition-transform hover:scale-[1.02] dark:text-slate-100"
              >
                <Code2 className="h-4 w-4" />
                <span>GitHub</span>
              </a>

              <a
                href="https://www.linkedin.com/in/prabhat-kanti-pandit-softwareengineer/"
                target="_blank"
                rel="noopener noreferrer"
                className="glass-surface inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-slate-800 transition-transform hover:scale-[1.02] dark:text-slate-100"
              >
                <Globe className="h-4 w-4 text-sky-600 dark:text-sky-400" />
                <span>LinkedIn</span>
              </a>

              <a
                href={`mailto:${PROFILE_DATA.email}`}
                className="glass-surface inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-slate-800 transition-transform hover:scale-[1.02] dark:text-slate-100"
              >
                <Mail className="h-4 w-4 text-indigo-500" />
                <span>Email</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <GlassCard className="animate-float-slow p-6 sm:p-7">
              <div className="flex items-center justify-between gap-3 border-b border-slate-200/70 pb-4 dark:border-slate-700/60">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                    Executive Snapshot
                  </p>
                  <h2 className="mt-1 whitespace-nowrap text-lg font-bold text-slate-900 dark:text-white">
                    Career Highlights
                  </h2>
                </div>
                <span className="shrink-0 whitespace-nowrap rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                  Available for Impact
                </span>
              </div>

              <ul className="mt-5 space-y-3.5">
                {PROFILE_DATA.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-indigo-500" />
                    <span className="text-slate-700 dark:text-slate-300">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </GlassCard>
          </div>
        </div>
      </div>
    </section>
  );
}
