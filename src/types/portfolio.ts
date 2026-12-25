export type ProjectCategory = "All" | "AI & Agents" | "Enterprise Web" | "Mobile Apps";

export interface SocialLink {
  label: string;
  href: string;
  platform: "github" | "linkedin" | "email" | "website";
}

export interface Profile {
  name: string;
  headline: string;
  currentRole: string;
  currentCompany: string;
  experienceYears: string;
  location: string;
  email: string;
  phone: string;
  summary: string;
  highlights: string[];
  languages: string[];
  socials: SocialLink[];
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  skills: string[];
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  isCurrent?: boolean;
  summary: string;
  highlights: string[];
  technologies: string[];
}

export interface Project {
  id: string;
  name: string;
  clientOrContext: string;
  category: Exclude<ProjectCategory, "All">;
  timeline: string;
  status: "Completed" | "Live" | "In Progress";
  role: string;
  url?: string;
  shortDescription: string;
  documentation: {
    overview: string;
    architecture: string;
    responsibilities: string[];
    impact: string;
  };
  technologies: string[];
  featured?: boolean;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  category: "AI & Agents" | "Cloud & DevOps";
  description: string;
  badgeText: string;
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  score: string;
}
