import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { describe, expect, it } from "vitest";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const required = process.env.CI === "true" || process.env.DIST_REQUIRED === "1";

const projectRoutes = [
  "work/inter-auth-ai-tooling/index.html",
  "work/inter-homepage-gamification/index.html",
  "work/canvas-design/index.html",
  "work/zinc/index.html",
  "work/z-ui/index.html",
  "work/design-ethics/index.html",
  "work/gaming-venture/index.html",
];

describe.skipIf(!fs.existsSync(dist) && !required)("built output", () => {
  it("emits the GitHub Pages surface", () => {
    expect(fs.existsSync(dist), "dist/ missing; run npm run build").toBe(true);
    for (const file of [
      "index.html",
      "404.html",
      "CNAME",
      "robots.txt",
      "favicon.svg",
      ...projectRoutes,
    ]) {
      expect(fs.existsSync(path.join(dist, file)), file).toBe(true);
    }
    expect(
      fs.existsSync(path.join(dist, "sitemap-index.xml")) ||
        fs.existsSync(path.join(dist, "sitemap.xml")),
    ).toBe(true);
    expect(fs.readFileSync(path.join(dist, "CNAME"), "utf8").trim()).toBe("zurmely.com");
  });
});
