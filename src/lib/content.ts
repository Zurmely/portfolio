import { getCollection, getEntry, render } from "astro:content";

import type { ExperienceId } from "@/lib/schemas";

export async function getSite() {
  const entry = await getEntry("site", "site");
  if (!entry) {
    throw new Error("Missing src/content/site.json");
  }
  return entry.data;
}

export async function getExperiences() {
  const entries = await getCollection("experiences");
  return entries
    .map((entry) => ({
      id: entry.id as ExperienceId,
      ...entry.data,
      brandActiveColor: entry.data.brandActiveColor ?? entry.data.brandColor,
    }))
    .sort((a, b) => a.order - b.order);
}

export async function getProjects() {
  const entries = await getCollection("projects");
  return entries
    .filter((entry) => !entry.data.draft)
    .map((entry) => ({
      slug: entry.id,
      ...entry.data,
    }))
    .sort((a, b) => a.order - b.order);
}

export async function getProjectsByExperience() {
  const projects = await getProjects();
  const grouped = new Map<ExperienceId, typeof projects>();
  for (const project of projects) {
    const list = grouped.get(project.experience) ?? [];
    list.push(project);
    grouped.set(project.experience, list);
  }
  for (const list of grouped.values()) {
    list.sort((a, b) => a.order - b.order);
  }
  return grouped;
}

export async function getProject(slug: string) {
  const entry = await getEntry("projects", slug);
  if (!entry || entry.data.draft) return null;
  const { Content } = await render(entry);
  return {
    slug: entry.id,
    ...entry.data,
    Content,
  };
}

export function adjacentProjects(
  slug: string,
  projects: { slug: string; experience: ExperienceId; title: string }[],
) {
  const index = projects.findIndex((project) => project.slug === slug);
  return {
    prev: index > 0 ? projects[index - 1] : undefined,
    next: index >= 0 && index < projects.length - 1 ? projects[index + 1] : undefined,
  };
}
