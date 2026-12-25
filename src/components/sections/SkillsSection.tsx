import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SKILL_CATEGORIES } from "@/data/portfolio";

export function SkillsSection() {
  return (
    <section id="skills" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Arsenal"
          title="Full-Stack, Mobile & AI Engineering Stack"
          subtitle="Comprehensive, production-tested capabilities across MERN, Next.js, Python (Django/FastAPI), React Native, Flutter, Cloud, and AI Agents."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category) => (
            <GlassCard key={category.id} className="p-6">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                {category.title}
              </h3>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                {category.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-slate-200/80 bg-white/70 px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-slate-700/70 dark:bg-slate-800/70 dark:text-slate-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
