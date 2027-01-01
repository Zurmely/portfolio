import type { ExperienceId, PreviewKey, Site } from "@/lib/schemas";

export type ExperienceView = {
  id: ExperienceId;
  company: string;
  companyHref?: string;
  note?: string;
  role: string;
  roleProgression: string;
  dates: string;
  current: boolean;
  order: number;
  summary: string;
  cardSummary: string;
  period: string;
  brandColor: string;
  brandActiveColor: string;
};

export type ProjectView = {
  slug: string;
  title: string;
  summary: string;
  experience: ExperienceId;
  order: number;
  year: string;
  role: string;
  tags: string[];
  liveUrl?: string;
  repoUrl?: string;
  cover?: string;
  preview?: PreviewKey;
};

export type PortfolioData = {
  site: Site;
  experiences: ExperienceView[];
  projects: ProjectView[];
};
