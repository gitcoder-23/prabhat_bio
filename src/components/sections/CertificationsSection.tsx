import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CERTIFICATIONS, EDUCATION } from "@/data/portfolio";
import { Award, GraduationCap } from "lucide-react";

export function CertificationsSection() {
  return (
    <section id="certifications" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="AI, Cloud & Academics"
          title="Certifications & Education"
          subtitle="Verified expertise in Anthropic Claude AI, Google Cloud Platform, and Electronics & Communication Engineering."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {CERTIFICATIONS.map((cert) => (
            <GlassCard key={cert.id} className="p-6">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-600 dark:text-indigo-400">
                    <Award className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      {cert.title}
                    </h3>
                    <p className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                      {cert.issuer}
                    </p>
                  </div>
                </div>
                <span className="rounded-full bg-cyan-500/15 px-3 py-1 text-xs font-semibold text-cyan-700 dark:text-cyan-300">
                  {cert.badgeText}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {cert.description}
              </p>
            </GlassCard>
          ))}
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {EDUCATION.map((edu) => (
            <GlassCard key={edu.id} className="p-6">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/15 text-violet-600 dark:text-violet-400">
                  <GraduationCap className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-300">
                    {edu.institution}
                  </p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    {edu.location} • {edu.period} •{" "}
                    <span className="font-semibold text-indigo-600 dark:text-indigo-400">
                      {edu.score}
                    </span>
                  </p>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
