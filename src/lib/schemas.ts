import { z } from "zod";

export const experienceIds = ["inter", "freelance", "ufmg", "gaming"] as const;

export type ExperienceId = (typeof experienceIds)[number];

export const previewKeys = [
  "canvas",
  "zinc",
  "zui",
  "ethics",
  "inter-auth",
  "inter-app",
  "gaming",
] as const;

export type PreviewKey = (typeof previewKeys)[number];

export const siteSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  name: z.string().min(1),
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  role: z.string().min(1),
  location: z.string().min(1),
  tagline: z.string().min(1),
  bio: z.string().min(1),
  github: z.string().url(),
  linkedin: z.string().url(),
  email: z.string().email(),
});

export const experienceSchema = z.object({
  company: z.string().min(1),
  companyHref: z.string().url().optional(),
  note: z.string().optional(),
  role: z.string().min(1),
  roleProgression: z.string().min(1),
  dates: z.string().min(1),
  current: z.boolean().default(false),
  order: z.number().int(),
  summary: z.string().min(1),
  cardSummary: z.string().min(1),
  period: z.string().min(1),
  brandColor: z
    .string()
    .regex(/^#[0-9A-Fa-f]{6}$/, "Use a 6-digit hex color such as #EA7100"),
  brandActiveColor: z
    .string()
    .regex(/^#[0-9A-Fa-f]{6}$/)
    .optional(),
});

export const projectSchema = z.object({
  title: z.string().min(1),
  summary: z.string().min(1),
  experience: z.enum(experienceIds),
  order: z.number().int(),
  year: z.string().min(1),
  role: z.string().min(1),
  tags: z.array(z.string()).default([]),
  liveUrl: z.string().url().optional(),
  repoUrl: z.string().url().optional(),
  cover: z.string().optional(),
  preview: z.enum(previewKeys).optional(),
  draft: z.boolean().default(false),
});

export type Site = z.infer<typeof siteSchema>;
export type ExperienceData = z.infer<typeof experienceSchema>;
export type ProjectData = z.infer<typeof projectSchema>;
