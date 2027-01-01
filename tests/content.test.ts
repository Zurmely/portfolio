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

describe("visual tokens", () => {
  it("keeps every experience logo as a 1:1 square", () => {
    const src = fs.readFileSync(path.join(root, "src/components/ExperienceLogo.tsx"), "utf8");
    expect(src).toContain('aspectRatio: "1 / 1"');
    expect(src).not.toContain('id === "ufmg"');
    expect(src).not.toContain("1.72");
  });

  it("uses a concentric shadcn/ui radius scale", () => {
    const css = fs.readFileSync(path.join(root, "src/styles/global.css"), "utf8");
    expect(css).toMatch(/--radius:\s*0\.5rem;/);
    expect(css).toMatch(/--radius-lg:\s*var\(--radius\);/);
    expect(css).toMatch(/--radius-xl:\s*calc\(var\(--radius\) \+ 4px\);/);
    expect(css).toMatch(/--radius-2xl:\s*calc\(var\(--radius\) \+ 8px\);/);
    expect(css).toMatch(/--radius-3xl:\s*calc\(var\(--radius\) \+ 16px\);/);
    expect(css).not.toMatch(/outline:\s*1\.5px solid/);
  });

  it("tiles the Inter mark on Inter orange", () => {
    const src = fs.readFileSync(path.join(root, "src/components/ExperienceLogo.tsx"), "utf8");
    expect(src).toContain("#FF7A00");
    expect(src).toContain("experience-logo-inter");
    expect(src).toContain("rounded-lg");
    expect(src).not.toContain("ring-1");
  });

  it("keeps chrome surfaces free of strokes and hairline shadows", () => {
    const skip = new Set(["previews.tsx", "separator.tsx"]);
    const dirs = [
      path.join(root, "src/components"),
      path.join(root, "src/pages"),
      path.join(root, "src/styles"),
    ];
    const files: string[] = [];
    function walk(dir: string) {
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) walk(full);
        else if (/\.(tsx|astro|css)$/.test(entry.name)) files.push(full);
      }
    }
    for (const dir of dirs) walk(dir);

    const stroke = /\b(ring-\d|divide-|shadow-sm|shadow-xs|shadow-\[inset)/;
    for (const file of files) {
      if (skip.has(path.basename(file))) continue;
      const src = fs.readFileSync(file, "utf8");
      expect(src, file).not.toMatch(stroke);
      expect(src, file).not.toMatch(/box-shadow:\s*0 \d+px/);
    }
  });
});

describe("brand assets", () => {
  it("keeps official Inter and UFMG SVG marks", () => {
    const brands = path.join(root, "src/assets/brands");
    const inter = fs.readFileSync(path.join(brands, "inter-mark.svg"), "utf8");
    const ufmg = fs.readFileSync(path.join(brands, "ufmg-logo.svg"), "utf8");
    expect(inter).toContain("commons.wikimedia.org/wiki/File:Logo_do_banco_Inter_(2023).svg");
    expect(inter).toContain('fill="#FFFFFF"');
    expect(inter).toContain("viewBox=\"0 23.088 105.29 101.94\"");
    expect(inter).toContain("#EA7100");
    expect(ufmg).toContain("commons.wikimedia.org/wiki/File:UFMG.svg");
    expect(ufmg).toContain("#C80019");
  });
});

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

  it("uses the Inter&Co brand orange and UFMG crimson", () => {
    const inter = matter(fs.readFileSync(path.join(contentDir, "experiences", "inter.md"), "utf8")).data;
    const ufmg = matter(fs.readFileSync(path.join(contentDir, "experiences", "ufmg.md"), "utf8")).data;
    expect(inter.brandColor).toBe("#EA7100");
    expect(ufmg.brandColor).toBe("#C80019");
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
