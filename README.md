# zurmely.com

Portfolio for [Gabriel Zurmely](https://zurmely.com) — designer based in Belo Horizonte, Brazil.

Static **Astro** site (React island on the homepage, MDX project pages, Tailwind CSS 4, shadcn/ui), published to GitHub Pages at `zurmely.com`.

## Scripts

```bash
npm install
npm run dev          # local server
npm run check        # astro check / types
npm test             # content collection integrity
npm run build        # static output in dist/
npm run test:dist    # asserts GitHub Pages files exist in dist/
npm run preview      # serve dist/
```

## Authoring

Content lives in `src/content`. Adding work should not require new React pages.

### Site chrome

Edit `src/content/site.json` for name, bio, GitHub, LinkedIn, and email.

### New experience

1. Add `src/content/experiences/<id>.md` (ids in use: `inter`, `freelance`, `ufmg`, `gaming`). The filename is the id used in hashes and project `experience` fields.
2. Frontmatter: `company`, `role`, `roleProgression`, `dates`, `period` (compact year on the rail), `current`, `order`, `summary`, `cardSummary`, `brandColor` (accent + glyph fill), optional `brandActiveColor` (solid active rail; defaults to `brandColor`), optional `companyHref` / `note`. Built-in marks: Inter and UFMG use official Wikimedia SVGs (`src/assets/brands/`); Freelance (`Code2`) and Gaming (`Gamepad2`) use Lucide. Any other id uses a letter monogram. Brand-tinted surfaces live in `src/styles/global.css`.
3. Add the id to `experienceIds` in `src/lib/schemas.ts`.
4. Drop at least one project that sets `experience: <id>`.

### New project

1. Add `src/content/projects/<slug>.mdx`.
2. Frontmatter:

   | Field | Required | Notes |
   | --- | --- | --- |
   | `title`, `summary` | yes | Card + page |
   | `experience` | yes | `inter` \| `freelance` \| `ufmg` \| `gaming` |
   | `order` | yes | Order inside that experience |
   | `year`, `role` | yes | Metadata |
   | `tags` | no | Badges |
   | `liveUrl`, `repoUrl` | no | Outbound links |
   | `cover` | no | Image path under `public/` |
   | `preview` | no | Built-in SVG: `canvas`, `zinc`, `zui`, `ethics`, `inter-auth`, `inter-app`, `gaming` |
   | `draft` | no | Hidden when `true` |

3. Write the process narrative in MDX. Reusable components: `<ProcessStep>`, `<Figure>`, `<Callout>`.

The route `/work/<slug>/` is generated from the filename. The homepage card appears in the matching experience section automatically.

## Layout

- Desktop (≥1024px): left-aligned sticky rail (~27%) on a white card surface; company marks (Inter mark on a `#FF7A00` 1:1 tile with a white SVG; official UFMG SVG on a white 1:1 tile; Lucide glyphs on brand 1:1 tiles); tonal nav rows that become a solid brand rectangle (`rounded-2xl`) when active. Right column is a soft canvas of brand-tinted `rounded-3xl` experience containers with a bento project grid. Surfaces separate with background contrast and light shadows rather than strokes. Nested radii are concentric (`inner = outer − padding`): `--radius: 0.5rem` (8px tiles/buttons/previews), `rounded-2xl` (16px cards/nav), `rounded-3xl` (24px panels).
- Smaller screens: left-aligned profile, rounded social icon buttons, sticky rounded chips, same containers.
- Project pages have no sidebar — back link returns to `/#<experience>`.

## Deploy

Push to `master` / `main`. `.github/workflows/deploy.yml` builds `dist/`, copies `CNAME` (`zurme.ly`), and publishes with GitHub Pages.
