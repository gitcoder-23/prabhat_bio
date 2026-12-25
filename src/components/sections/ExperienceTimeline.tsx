import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EXPERIENCES } from "@/data/portfolio";
import { Building2, Calendar } from "lucide-react";

export function ExperienceTimeline() {
  return (
    <section id="experience" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Career Trajectory"
          title="Professional Experience Timeline"
          subtitle="6.11+ years of progressive engineering leadership across PwC India, LTIMindtree, Capital Numbers, and Clixlogic."
        />

        <div className="relative space-y-6 before:absolute before:left-4 before:top-2 before:h-[calc(100%-1rem)] before:w-0.5 before:bg-gradient-to-b before:from-indigo-500 before:via-cyan-500 before:to-transparent md:before:left-6">
          {EXPERIENCES.map((exp) => (
            <div key={exp.id} className="relative pl-12 md:pl-16">
              <span
                aria-hidden="true"
                className={`absolute left-2.5 top-6 h-3.5 w-3.5 rounded-full border-2 border-white dark:border-slate-950 md:left-4.5 ${
                  exp.isCurrent
                    ? "bg-emerald-500 ring-4 ring-emerald-500/25"
                    : "bg-indigo-500 ring-4 ring-indigo-500/20"
                }`}
              />

              <GlassCard className="p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                        {exp.role}
                      </h3>
                      {exp.isCurrent && (
                        <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                          Current
                        </span>
                      )}
                    </div>
                    <p className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 dark:text-indigo-400">
                      <Building2 className="h-4 w-4" />
                      {exp.company} • {exp.location}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white/60 px-3 py-1 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-300">
                    <Calendar className="h-3.5 w-3.5 text-indigo-500" />
                    {exp.period}
                  </span>
                </div>

                <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
                  {exp.summary}
                </p>

                <ul className="mt-4 space-y-2 text-sm text-slate-700 dark:text-slate-300">
                  {exp.highlights.map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-indigo-500/10 px-2.5 py-1 text-xs font-medium text-indigo-700 dark:text-indigo-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </GlassCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
