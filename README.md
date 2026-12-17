# Mehmet Keleş — Engineering Portfolio

Personal portfolio of Mehmet Keleş, Computer Engineer (Backend & AI). It is a
fully static Next.js site with three project case studies, hand-drawn
architecture diagrams, real screenshots and evaluation results taken from the
project repositories.

- No CMS, database, authentication, analytics, cookies, tracking or contact form.
- All content lives in typed TypeScript files under `src/content/`.
- Every page is prerendered at build time, including the Open Graph images.

## Technology stack

| Area | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, React Server Components, Cache Components) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 with CSS variables for both themes |
| Fonts | Geist and Geist Mono through `next/font/local` (no font requests at runtime) |
| Images | `next/image` (AVIF/WebP), sources prepared with `sharp` |
| Diagrams | Inline SVG React components with a text version for screen readers |
| Social images | `next/og`, generated statically per page |
| Testing | ESLint, `tsc`, Playwright + axe-core, contrast and wording checks |

Client-side JavaScript is limited to the theme toggle and the mobile menu.

## Requirements

- Node.js 20.9 or newer (developed with Node 22)
- npm

## Installation

```bash
npm install
```

## Local development

```bash
npm run dev            # http://localhost:3000
```

## Production build

```bash
npm run build
npm run start          # serves the build on http://localhost:3000
```

`npm run verify` runs everything that should pass before a commit: lint,
type check, colour-contrast check, banned-phrase check, the CV checks and the
production build.

### End-to-end tests

```bash
npx playwright install chromium   # once
npm run build
npm run test:e2e
```

The suite starts `next start` on port 3100 (or reuses a server already running
there; set `BASE_URL` to test another one) and checks every page at 375, 390,
768, 1024 and 1440 px in light and dark mode: horizontal overflow, console and
hydration errors, broken images, axe WCAG 2.1 AA rules, internal links, the 404
status of unknown URLs, theme persistence, the mobile menu, header anchors
(headings must clear the sticky header), the active-section marker, the
section order, the Education links, copied text without doubled
screen-reader words, the skip link, the project pager and the CV (served as a
PDF, downloaded as `Mehmet-Keles-CV.pdf`, Resume link in the desktop and
mobile navigation, CV link in the contact section).

`node scripts/screenshots.mjs http://localhost:3100` saves full-page and
viewport screenshots of every page at the same five widths to `qa/screenshots/`
(or to the folder in `SHOTS_DIR`; ignored by Git) for visual review.

## Directory structure

```
src/
  app/                      Routes, metadata, OG images, sitemap, robots, 404
    projects/[slug]/        Case study page and its OG/Twitter images
  components/
    layout/                 Header, footer, theme script/toggle, mobile menu
    home/                   Homepage sections
    project/                Project cover, links, highlights, result blocks
    diagrams/               SVG architecture diagrams and shared primitives
    ui/                     Buttons, links, icons, section headings, monogram
  content/                  All site content (edit these files)
    site.ts                 Name, title, contact links, CV switch, site URL
    projects.ts             Featured projects and case studies
    profile.ts              Experience, education, about, skills, thesis, other work
    types.ts                Content types
  lib/                      JSON-LD, OG image renderer, class helper
  assets/fonts/             Geist TTF files used by the OG image renderer
public/images/projects/     Optimised screenshots, one folder per project
public/Mehmet-Keles-CV.pdf  The CV served by the site (generated, see resume/)
resume/                     CV source, LaTeX version, fonts, ATS text preview
scripts/                    Image preparation, contrast, wording, screenshots, CV build and checks
tests/e2e/                  Playwright tests
CONTENT_AUDIT.md            Where every claim and number on the site comes from
```

## Editing content

All text is in `src/content/`. Components never contain personal or project
facts, so most changes touch only these files.

- **Name, headline, email, GitHub, LinkedIn:** `src/content/site.ts` (`person`).
- **Header links:** `navigation` and `contactNav` in `site.ts`. Each link's
  `section` is the id of the homepage section it marks as active.
- **Experience** (two or three `highlights` per role), **education** (with
  optional links in `points`), **about text, skills, thesis, other work:**
  `src/content/profile.ts`.
- **Projects and case studies:** `src/content/projects.ts`. Each project has
  homepage fields (`description`, `technologies`, `highlights`, `status`,
  `links`, `cover`, and optionally `homeVisual` for a simpler homepage
  diagram) and a `caseStudy` object with the case study sections.

Homepage order: Hero, Featured projects, Additional engineering work,
Professional experience, Education, Technical skills, About me, Contact
(`src/app/page.tsx`). Case study pages end with the same contact section,
without a section number.
- **Page titles and descriptions:** `site` in `site.ts` and `seo` on each project.

After editing, run `npm run verify`. The wording check
(`scripts/check-banned-phrases.mjs`) fails the build step if a phrase from the
avoid-list (for example "cutting-edge" or "production-grade") appears, or if
FitFlow is described as AI-powered.

If a number changes, update `CONTENT_AUDIT.md` with its source as well.

## Replacing screenshots

1. Put the new image in `public/images/projects/<project-slug>/`, ideally as
   WebP around 1600 px wide. Check it for personal data first: real names,
   e-mail addresses, employer names, API keys or tokens.
2. Reference it in `src/content/projects.ts` with its real `width` and
   `height` (these prevent layout shift) and a descriptive `alt` text:

   ```ts
   {
     src: "/images/projects/fitflow/result-workout.webp",
     width: 1600,
     height: 1000,
     alt: "FitFlow workout tab with sets, reps and rest times for each day",
     caption: "Workout tab: …",
   }
   ```

`scripts/prepare-images.mjs` shows how the current images were cropped and
converted from local clones of the source repositories:
`node scripts/prepare-images.mjs /path/to/folder-with-clones`.

To read a file's dimensions, run
`node -e "require('sharp')('file.webp').metadata().then(m=>console.log(m.width,m.height))"`.

## Adding a project

1. Add an object to the `projects` array in `src/content/projects.ts`. The
   type in `src/content/types.ts` lists every required field; TypeScript
   reports anything missing. Give it a unique `slug` and the next `index`
   (`"04"`).
2. Choose a cover: `{ kind: "image", image: {...} }` or
   `{ kind: "diagram", diagram: "<id>" }`. A new diagram needs a component in
   `src/components/diagrams/`, an id in `DiagramId` and an entry in
   `diagram-figure.tsx`.
3. Run `npm run build`. The case study page, its OG and Twitter images, the
   sitemap entry, the homepage entry and the previous/next links are generated
   from the array; nothing else needs to change.

## CV

The CV is generated from `resume/cv.content.mjs`; see `resume/README.md`.

```bash
npm run resume && npm run check:resume
```

With `resume.enabled: true` in `src/content/site.ts` the site shows a
"Download CV" button in the hero (saved as `resume.filename`), a "Resume" link
before "Contact" in the desktop and mobile navigation (opens the PDF in a new
tab) and a "Resume" link in the contact section. Set `enabled: false` to hide
all three.

## Production domain

The canonical URL used in metadata, the sitemap, robots.txt, JSON-LD and Open
Graph tags comes from `resolveSiteUrl()` in `src/content/site.ts`:

1. `NEXT_PUBLIC_SITE_URL` if it is set (for example `https://example.com`, no trailing slash);
2. otherwise Vercel's `VERCEL_PROJECT_PRODUCTION_URL` (the project's production domain);
3. otherwise `http://localhost:3000`.

When you connect a custom domain, set `NEXT_PUBLIC_SITE_URL` to it in the
Vercel project settings and redeploy.

## Deploying to Vercel

**Current deployment:** https://mehmet-keles-portfolio.vercel.app (Vercel Hobby
plan, project `mehmet-keles-portfolio`). The project is connected to the
private GitHub repository: every push to `main` deploys to production, and
pushes to other branches create preview deployments. No environment variables
are set; the site URL comes from `VERCEL_PROJECT_PRODUCTION_URL`.

Manual deploys from the CLI need Vercel CLI 47.2.2 or newer
(`npx vercel@latest deploy --prod`). The CLI does not read `.gitignore`, so
`.vercelignore` keeps QA output, tests and local files out of the upload.

To set up a new deployment from scratch:

1. Create an empty GitHub repository and push this project:

   ```bash
   git remote add origin git@github.com:<user>/<repo>.git
   git push -u origin main
   ```

2. In Vercel, choose **Add New… → Project**, import the repository and keep the
   detected defaults (Framework: Next.js, Build command: `next build`, Output:
   automatic, Install command: `npm install`). Node.js 20 or newer is required
   (Project Settings → Build and Deployment → Node.js Version; 22.x recommended).
3. Optional: add the environment variable `NEXT_PUBLIC_SITE_URL` for
   Production once you have a custom domain.
4. Deploy. Every page is static, so no server functions, database or secrets
   are needed.
5. Custom domain: Project Settings → Domains → Add, follow the DNS
   instructions, then set `NEXT_PUBLIC_SITE_URL` and redeploy.
6. After the first deployment, open `/sitemap.xml`, `/robots.txt` and a case
   study's `/opengraph-image` to confirm they use the production domain, and
   test a link preview with a social card validator.

## Security headers

`next.config.ts` sends `X-Content-Type-Options`, `Referrer-Policy`,
`X-Frame-Options: DENY`, `Permissions-Policy` and HSTS. A Content Security
Policy is not set: Next.js injects inline scripts (and the theme script runs
inline to prevent a flash of the wrong theme), so a strict CSP would need a
nonce, which requires per-request rendering and would end static generation.

## License

Content, text and screenshots © Mehmet Keleş. The Geist fonts are distributed
under the SIL Open Font License (`src/assets/fonts/OFL-LICENSE.txt`).
