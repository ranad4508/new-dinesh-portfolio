# Dinesh Kumar Rana — Portfolio

Full Stack · AI · AWS engineer portfolio.

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript (strict) · Tailwind CSS v4 · Motion (`motion/react`) ·
**Sanity** (content) · **Cloudinary** (images) · EmailJS (contact form).

```
portfolio/
├─ web/       the website — Next.js app
├─ studio/    Sanity Studio — where you edit content (standalone app, not embedded in the site)
└─ scripts/   one-off Node tooling: Cloudinary uploads, hero cutout, seed data
```

## How it fits together

- **Text content** (bio, projects, certificates, education, experience, skills, links…) lives in **Sanity**.
  The Next.js server fetches it in one request and renders the page to HTML, so search engines and link previews see
  the real content and there is **no browser-side CORS** to configure.
- **Caching:** the page is regenerated at most once a minute. If Sanity is down when a refresh happens, visitors keep
  getting the last good page (the error only appears in the server log).
- **Every image** is hosted on **Cloudinary** (folder `dinesh-portfolio-new`) and delivered resized and in WebP/AVIF by a
  custom `next/image` loader. Images are picked or uploaded from inside the Studio.
- **Validation** is in the schemas: required fields, length limits, URL formats (https only, GitHub links), date rules, and
  mandatory alt text on every image. The Studio refuses to publish an invalid document.

## Sanity setup — already done (kept here for reference)

The Studio is live at **https://dinesh-portfolio.sanity.studio** and the dataset is seeded. To redo it on another machine or
project:

```powershell
cd studio
npx sanity login                  # choose your provider, approve in the browser
npm run seed                      # loads the 27 starting documents (replaces any with the same IDs)
npx sanity documents validate -y  # checks every document (it reports 1 "error" for the Cloudinary picker's private
                                  # secrets.cloudinary doc — that isn't a schema type; the other 26 are valid)
npx sanity deploy                 # publishes the Studio (app ID is saved in sanity.cli.ts)
```

Local Studio while developing: `cd studio; npm run dev` → http://localhost:3333.

> **Document IDs must not contain a dot.** Sanity treats IDs like `project.foo` as private, so the website's public
> query can't read them (only the dash form `project-foo` works). The seed uses dashes; documents you create in the Studio get
> safe IDs automatically.

## Editing content

Open the Studio. The sidebar has:

| Section | What it controls |
| --- | --- |
| **Site → Profile & Hero** | name, hero words/intro/portrait, tech strip, contact details, social links, resume link, SEO |
| **Site → About me** | portrait, story, "What I do" cards, quick facts |
| **Projects / Certificates / Work experience / Education / Skill groups** | one document per item — add, edit, delete |

Notes:
- **Projects:** `Featured` ones come first, then newest year. A live-site link only shows if you fill it in.
- **Certificates:** the **newest** issue date becomes the large featured card.
- **Experience:** enter start/end dates — the period and duration ("1 yr 8 mos") are calculated. No end date = "Present".
- **Images:** click the image field → the Cloudinary picker opens (pre-configured with the cloud name and API key).
  Alt text is required.
- **Hero portrait:** use a transparent **PNG cutout**. To make one from a photo, see `scripts/hero-cutout.mjs`.
- **When do edits show up?** Within a minute automatically — or **instantly** with the optional webhook below.

### Optional: instant updates with a Sanity webhook

1. Set `REVALIDATE_SECRET` (any long random string) in the site's environment.
2. In Sanity (manage.sanity.io → API → Webhooks) add a webhook to `https://YOUR-SITE/api/revalidate`, method **POST**,
   with the custom header `x-revalidate-secret: <the same string>`, triggered on create/update/delete.

## Running the website

```powershell
cd web
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (fetches content from Sanity)
npm run start
npm run lint
npm run typecheck
```

From the repo root the same commands exist as `npm run dev | build | start | lint | typecheck`, plus `npm run studio`,
`npm run seed` and `npm run install:all`.

> `npm run build` needs the Sanity dataset to be seeded (otherwise there is nothing to render, and it says so).

### Environment variables

| File | Purpose |
| --- | --- |
| `web/.env.local` | the website (copy from `web/.env.example`) |
| `.env.local` (repo root) | credentials for `/scripts` only (copy from `.env.example`) |

In `web/.env.local`, variables **without** `NEXT_PUBLIC_` are server-only and never reach the browser; variables **with** it
are public and inlined into the page.

| Variable | Used for |
| --- | --- |
| `SANITY_PROJECT_ID`, `SANITY_DATASET` | server-side content fetch |
| `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` | building image URLs |
| `NEXT_PUBLIC_EMAILJS_SERVICE_ID`, `…_TEMPLATE_ID`, `…_PUBLIC_KEY` | contact form (without them it falls back to a `mailto:` draft) |
| `NEXT_PUBLIC_SITE_URL` *(optional)* | sitemap, robots, absolute URLs for social sharing |
| `REVALIDATE_SECRET` *(optional)* | enables `POST /api/revalidate` |

`CLOUDINARY_API_SECRET` lives **only** in the root `.env.local` and is used only by the Node scripts — it is never part of the
website. Set the website's variables in your host's dashboard for production.

Your EmailJS template should use: `from_name`, `from_email`, `subject`, `message`, `phone_number`, `to_name`.

## Scripts (run from the repo root)

| Script | Purpose |
| --- | --- |
| `node scripts/cloudinary-upload.mjs <dir>` | upload images to `dinesh-portfolio-new/…`, write `cloudinary-manifest.json` |
| `node scripts/hero-cutout.mjs --source <photo>` | background-removed hero PNG (Cloudinary AI + stray-fragment cleanup) → Cloudinary |
| `node scripts/build-seed.mjs` | regenerate `studio/seed/seed.ndjson` from `scripts/seed-content.mjs` |

## Structure of `web/src/`

```
app/          Next.js routes: layout (fonts, theme/intro boot script), page (server fetch + SEO),
              error page, robots, sitemap, /api/revalidate
components/
  site-shell.tsx   client root: intro, scroll/theme chrome, all sections
  layout/          navbar, footer, preloader, error screen, theme toggle, scroll progress
  sections/        one file per page section; sub-folders hold section-specific parts
  ui/              reusable primitives (modal, spotlight-card, cloud-image, timeline, marquee, …)
content/      queries.ts (one GROQ query), get-site-content.ts (server-only fetch + cache), use-content.ts
hooks/        use-theme, use-is-client, use-active-section, use-lock-scroll, use-focus-trap, use-contact-form
lib/          cloudinary URLs + next/image loader, icon registry, dates, validation, email, utils
types/        the shapes the site renders (mirrors the GROQ projections)
```

## Conventions

- Content is data: components render what `useContent()` returns. Nothing is hard-coded except layout.
- The page is server-rendered; interactivity lives under the `SiteShell` client boundary. Anything touching `window`/`document`
  during render must be hydration-safe (`useIsClient`, `useSyncExternalStore`) — see `use-theme.ts` and `modal.tsx`.
- Design tokens (colours, fonts) are CSS variables in `app/globals.css` for light and dark. Primary = violet,
  accent = amber (its complement), tertiary = cyan.
- Motion respects the OS setting (`MotionConfig reducedMotion="user"` + CSS fallback); the intro is skipped for those users.
- Skill/tech icons are chosen by key from `web/src/lib/icon-registry.ts` (mirrored in `studio/schemaTypes/iconKeys.ts`).
  An unknown key still renders with a generic icon.
- Import with the `@/` alias.
