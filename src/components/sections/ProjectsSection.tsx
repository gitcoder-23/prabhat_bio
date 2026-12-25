"use client";

import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  getFilteredProjects,
  getProjectCategories,
} from "@/services/portfolioService";
import { Project, ProjectCategory } from "@/types/portfolio";
import {
  ArrowUpRight,
  Calendar,
  FileText,
  Layers,
  X,
} from "lucide-react";
import { useState } from "react";

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>("All");
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const categories = getProjectCategories();
  const projects = getFilteredProjects(selectedCategory);

  return (
    <section id="projects" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Portfolio & Documentation"
          title="Featured Projects & Timeline"
          subtitle="End-to-end systems delivered across AI Agents, Enterprise SaaS, Government Platforms, and Production Mobile Apps."
        />

        {/* Category Filter */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mb-8 flex flex-wrap gap-2"
        >
          {categories.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                  isActive
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/25"
                    : "glass-surface text-slate-700 hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-400"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <GlassCard key={project.id} className="flex flex-col p-6">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                    {project.clientOrContext}
                  </span>
                  <h3 className="mt-1 text-xl font-bold text-slate-900 dark:text-white">
                    {project.name}
                  </h3>
                </div>

                <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white/70 px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300">
                  <Calendar className="h-3 w-3 text-indigo-500" />
                  {project.timeline}
                </span>
              </div>

              <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {project.shortDescription}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md bg-slate-200/70 px-2 py-0.5 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/70 pt-4 dark:border-slate-700/60">
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-indigo-600 transition-colors hover:text-indigo-500 dark:text-indigo-400"
                >
                  <FileText className="h-4 w-4" />
                  <span>Read Documentation</span>
                </button>

                {project.url && (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 transition-colors hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-400"
                  >
                    <span>Live Preview</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </GlassCard>
          ))}
        </div>
      </div>

      {/* Project Documentation Modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-doc-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="glass-surface max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200/70 pb-4 dark:border-slate-700/60">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                  {activeProject.clientOrContext} • {activeProject.timeline}
                </p>
                <h3
                  id="project-doc-title"
                  className="mt-1 text-2xl font-bold text-slate-900 dark:text-white"
                >
                  {activeProject.name}
                </h3>
                <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                  Role: {activeProject.role}
                </p>
              </div>

              <button
                type="button"
                aria-label="Close documentation"
                onClick={() => setActiveProject(null)}
                className="cursor-pointer rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-slate-200/60 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 space-y-5 text-sm text-slate-700 dark:text-slate-300">
              <div>
                <h4 className="flex items-center gap-1.5 font-bold text-slate-900 dark:text-white">
                  <FileText className="h-4 w-4 text-indigo-500" />
                  Overview
                </h4>
                <p className="mt-1.5 leading-relaxed">
                  {activeProject.documentation.overview}
                </p>
              </div>

              <div>
                <h4 className="flex items-center gap-1.5 font-bold text-slate-900 dark:text-white">
                  <Layers className="h-4 w-4 text-cyan-500" />
                  Architecture & Stack
                </h4>
                <p className="mt-1.5 leading-relaxed">
                  {activeProject.documentation.architecture}
                </p>
              </div>

              <div>
                <h4 className="font-bold text-slate-900 dark:text-white">
                  Key Responsibilities
                </h4>
                <ul className="mt-2 space-y-1.5">
                  {activeProject.documentation.responsibilities.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/10 p-3.5">
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                  Business & Technical Impact
                </p>
                <p className="mt-1 text-slate-800 dark:text-slate-200">
                  {activeProject.documentation.impact}
                </p>
              </div>
            </div>

            {/* {activeProject.url && (
              <div className="mt-6 flex justify-end">
                <a
                  href={activeProject.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-indigo-500"
                >
                  <span>Visit Live Project</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            )} */}
          </div>
        </div>
      )}
    </section>
  );
}
