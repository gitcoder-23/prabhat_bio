import { PROJECTS } from "@/data/portfolio";
import { Project, ProjectCategory } from "@/types/portfolio";

/**
 * Filters projects by category while preserving chronological/featured order.
 */
export function getFilteredProjects(category: ProjectCategory): Project[] {
  if (category === "All") {
    return PROJECTS;
  }
  return PROJECTS.filter((project) => project.category === category);
}

/**
 * Returns all available project filter categories.
 */
export function getProjectCategories(): ProjectCategory[] {
  return ["All", "AI & Agents", "Enterprise Web", "Mobile Apps"];
}
