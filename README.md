# Global Capital League — website

The public website of **Global Capital League (GCL)**, one of Asia's largest youth-led financial literacy nonprofits, founded by Mirzo Abdulloev.

It is a static site built with React, Vite and Tailwind CSS. There is no sign-in, no database and no server code: Donate, Apply and Register buttons open the visitor's email app, or a hosted form you configure. Deploying it only means hosting files.

## Run it locally

Requires Node.js 20 or newer.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # typecheck + production build into dist/
npm run preview    # serve the production build
```

## Deploy to Vercel

1. Go to [vercel.com/new](https://vercel.com/new) and choose **Import Git Repository**.
2. If this repository is not listed, click **Adjust GitHub App Permissions** and give Vercel access to it.
3. Pick the repository and leave every setting at its default. Vercel reads `vercel.json`: framework Vite, `npm ci`, `npm run build`, output `dist`.
4. Click **Deploy**. No environment variables are needed.

Every push to `main` redeploys the live site; other branches get preview links.

**Use one project only.** The live site is the Vercel project `gcl-tm67` (Root Directory: the repository root). Older projects connected to this repository whose Root Directory is `artifacts/api-server` or `artifacts/gcl-website` point at folders that no longer exist, so they will always fail. Delete them in Vercel → Project → Settings → Delete Project, or change their Root Directory to the repository root.

`netlify.toml` holds the same settings for Netlify, if you deploy there too.

`vercel.json` also:
- sends every page URL (like `/chapters`) to the app, so deep links work;
- adds strict security headers: a Content-Security-Policy that only allows the site's own files (it makes no third-party requests), HSTS, `X-Frame-Options: DENY`, `nosniff`, `Referrer-Policy` and `Permissions-Policy`;
- caches the fingerprinted files in `/assets/` for a year.

## Edit content

| File | What it controls |
|------|------------------|
| `src/config/site.ts` | Name, founder, the single contact email, **donation link**, **application form link**, social links, key facts, press boilerplate |
| `src/config/content.ts` | Principles, barriers, research areas, team, partners & engagement, achievements, priorities, chapter steps |
| `src/assets/gallery/` | **Photos — drop new ones here** |
| `src/config/gallery.ts` | Photo captions and the home-page **photo stories** |
| `src/assets/partners/` | Optional partner logo files for the hero slider |
| `src/assets/media/` | Videos and the GCL logo |

- **Donations:** set `donateUrl` to a hosted donation page (Stripe Payment Link, Givebutter, Donorbox…). Until then, Donate buttons email `globalcapitalleague@gmail.com`.
- **Applications:** set `applyUrl` to a Google Form or Tally link, or leave it empty to use email.
- **Social links:** fill in any of `social.instagram`, `linkedin`, `telegram`, `youtube`, `tiktok`. Empty ones are hidden.
- **Domain:** the site uses `https://gcl-tm67.vercel.app`. If you connect a custom domain, change `site.url` and the URLs in `index.html`, `public/robots.txt` and `public/sitemap.xml`.

## Design — "GCL OS"

A friendly early-2000s desktop (Y2K), built to stay easy to read and easy to navigate:
- **Navigation:** a glossy blue menu bar (Home · About ▾ · Olympiad · Team · Get involved · Donate). About opens a drop-down with **Who we are, Research, Chapters and Press**, which also appear as property-sheet tabs at the top of those pages. On phones, the Menu button and the taskbar's Start menu list every page.
- **Hero:** chrome headline "Money is ~~math~~ a behavior. We teach it.", draggable photo windows, LCD impact counters, clouds, bubbles and a hill — and a **sliding partner strip** (Peshraft labelled Partner; UNICEF, IFC, Freedom Bank and IEO labelled Engagement).
- **Photo stories:** a slideshow that says what is happening in each photo, Media Player windows with spinning CDs, polaroid walls, a "My Pictures" folder and film strips.
- **Y2K furniture:** Setup Wizard, Notepad, spreadsheet, profile windows, holographic stickers, a New Connection Wizard, 88×31 badges, and Penny — an original coin guide that points visitors to the right page.
- **Type:** Archivo for headlines and text, Pixelify Sans for pixel labels and accents. All fonts are self-hosted.
- **Colors:** sky blues, chrome silver, navy `#0A1633` from the logo, aqua `#3AA9FF`, hot pink `#FF4FC8` and lime `#B9FF4A`.

## Adding photos

Drop `.jpg`, `.png` or `.webp` files into **`src/assets/gallery/`** (for example by uploading them on GitHub) and they appear automatically in the "My Pictures" folder, the film strips and the photo counts. To feature one in the home-page stories, add an entry to `stories` in `src/config/gallery.ts`. Optional captions go in `src/config/gallery.ts`. Keep each photo around 1600px wide and under ~400 KB so the site stays fast.

## One domain

The official address is `https://gcl-tm67.vercel.app` (set in `src/config/site.ts`). Visitors who land on any other hosting address connected to this repository (other Vercel projects, Netlify, Cloudflare) are forwarded there automatically, keeping the page they asked for. Preview links for pull requests keep working. If you later buy a custom domain, set it as `site.url` and add it in Vercel.

## Project layout

```
index.html            page shell, SEO and social-share tags
src/
  config/site.ts      organisation facts and links
  config/content.ts   long-form content
  components/         shared UI and showcase components
  pages/              /, /about, /research, /olympiad, /chapters, /team, /press, /get-involved, /privacy, /terms
  assets/gallery/     photos (auto-loaded)
  assets/media/       logo, videos
public/               favicons, manifest, robots.txt, sitemap.xml, og.jpg
vercel.json           deployment settings and security headers
```
