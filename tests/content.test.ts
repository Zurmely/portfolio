import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import matter from "gray-matter";
import { describe, expect, it } from "vitest";

import {
  experienceIds,
  experienceSchema,
  projectSchema,
  siteSchema,
} from "../src/lib/schemas";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const contentDir = path.join(root, "src/content");

function readDir(dir: string, ext: string) {
  return fs.readdirSync(dir).filter((file) => file.endsWith(ext));
}

describe("site.json", () => {
  it("matches the site schema", () => {
    const raw = JSON.parse(fs.readFileSync(path.join(contentDir, "site.json"), "utf8"));
    const parsed = siteSchema.parse(raw);
    expect(parsed.github).toBe("https://github.com/Zurmely");
    expect(parsed.linkedin).toBe("https://www.linkedin.com/in/zurmely/");
    expect(parsed.email).toBe("g@zurme.ly");
  });
});

describe("experiences", () => {
  const files = readDir(path.join(contentDir, "experiences"), ".md");

  it("covers every required experience id exactly once", () => {
    const ids = files.map((file) => path.basename(file, ".md"));
    expect(ids.sort()).toEqual([...experienceIds].sort());
  });

  it("validates frontmatter and filename ids", () => {
    for (const file of files) {
      const raw = fs.readFileSync(path.join(contentDir, "experiences", file), "utf8");
      const { data } = matter(raw);
      const parsed = experienceSchema.parse(data);
      expect(experienceIds).toContain(path.basename(file, ".md"));
      expect(parsed.brandColor).toMatch(/^#[0-9A-Fa-f]{6}$/);
      expect(parsed.period.length).toBeGreaterThan(1);
      expect(parsed.cardSummary.length).toBeGreaterThan(8);
    }
  });
});

describe("projects", () => {
  const files = readDir(path.join(contentDir, "projects"), ".mdx");

  it("has unique slugs", () => {
    const slugs = files.map((file) => path.basename(file, ".mdx"));
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("validates frontmatter and experience references", () => {
    const used = new Set<string>();
    for (const file of files) {
      const raw = fs.readFileSync(path.join(contentDir, "projects", file), "utf8");
      const { data } = matter(raw);
      const parsed = projectSchema.parse(data);
      expect(experienceIds).toContain(parsed.experience);
      used.add(parsed.experience);
    }
    expect([...used].sort()).toEqual([...experienceIds].sort());
  });
});
