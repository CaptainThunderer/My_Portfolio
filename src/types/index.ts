export type ThemeId = "616" | "42" | "1610";

export interface Profile {
  name: string;
  displayName: string;
  identityLabel: string;
  role: string;
  positioning: string;
  tagline: string;
  location: string;
  intro: string;
  summary: string;
  philosophy: string;
  education: {
    school: string;
    shortName: string;
    degree: string;
    period: string;
    cgpa: string;
  };
  earlierEducation: Array<{
    school: string;
    program: string;
    score: string;
  }>;
  interests: string[];
  portrait: string | null;
  resumeUrl: string | null;
  links: {
    github: string | null;
    linkedin: string | null;
    email: string | null;
  };
}

export interface ProjectLink {
  label: string;
  href: string;
  kind: "github" | "pypi" | "website" | "demo";
}

export type ProjectArtworkVariant =
  | "neuroverse"
  | "project-guardian"
  | "ai-suite"
  | "sales-analytics"
  | "truthlens"
  | "smartsync"
  | "smartzero"
  | "eventos"
  | "railmind";

export type ProjectFilter = "all" | "flagship" | "ai-data" | "fullstack";

export interface Project {
  slug: string;
  missionCode: string;
  title: string;
  subtitle: string;
  category: string;
  filterGroup: Exclude<ProjectFilter, "all">;
  featured: boolean;
  description: string;
  longDescription: string;
  highlights: string[];
  architecture: string[];
  stack: string[];
  thumbnail: string | null;
  artworkVariant: ProjectArtworkVariant;
  problem: string;
  solution: string;
  status: string;
  statusTone: "released" | "active" | "prototype" | "completed";
  versionNote?: string;
  role: string;
  recognition?: string[];
  githubUrl: string | null;
  demoUrl: string | null;
  extraLinks?: ProjectLink[];
}

export interface SkillGroup {
  category: string;
  icon: "code" | "server" | "brain" | "database" | "wrench";
  description: string;
  skills: string[];
}

export interface Experience {
  organization: string;
  title: string;
  period: string;
  summary: string;
  type: "Internship" | "Technical";
}

export interface LeadershipItem {
  organization: string;
  role: string;
  period: string;
  scale?: string;
  summary: string;
}

export interface AwardItem {
  title: string;
  event: string;
  prize: string;
  project: string;
  note: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date?: string;
  verifyUrl?: string;
}
