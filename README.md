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
| `src/assets/media/` | Photos, videos and the GCL logo |

- **Donations:** set `donateUrl` to a hosted donation page (Stripe Payment Link, Givebutter, Donorbox…). Until then, Donate buttons email `globalcapitalleague@gmail.com`.
- **Applications:** set `applyUrl` to a Google Form or Tally link, or leave it empty to use email.
- **Social links:** fill in any of `social.instagram`, `linkedin`, `telegram`, `youtube`, `tiktok`. Empty ones are hidden.
- **Domain:** the site uses `https://gcl-tm67.vercel.app`. If you connect a custom domain, change `site.url` and the URLs in `index.html`, `public/robots.txt` and `public/sitemap.xml`.
- **New photos:** export at about 1600px on the long side as WebP, put them in `src/assets/media/` and import them where needed.

## Design — "the corrected record"

The site is set like an institutional document that an editor has proof-read. It reflects what GCL does: it corrects flawed financial reasoning and removes barriers.
- **Proof marks:** misconceptions appear struck through in blue, with the correction written above (for example "Money is ~~math~~ a behavior."). The mission section crosses out each barrier to education as you scroll.
- **Document furniture:** numbered sections (§), margin notes, tables and figure captions ("Fig. 1"), footnotes that keep partner and engagement claims accurate, and ☑/☐ to keep achievements and plans apart.
- **Colors:** flat only, no gradients. Paper `#F4F3EE`, navy ink `#0A1633` (from the logo), logo blue `#3AA9FF` for marks and `#0F62D6` for blue text on paper.
- **Type:** Archivo for headlines and text, Instrument Serif italic for the editor's corrections, JetBrains Mono for document labels. All fonts are self-hosted.
- **Logo:** the original GLOBAL / CAPITAL LEAGUE logo (`src/assets/media/gcl-logo.png`) in the header and footer.

## Project layout

```
index.html            page shell, SEO and social-share tags
src/
  config/site.ts      organisation facts and links
  config/content.ts   long-form content
  components/         shared UI and showcase components
  pages/              /, /about, /research, /olympiad, /chapters, /team, /press, /get-involved, /privacy, /terms
  assets/media/       logo, photos, videos
public/               favicons, manifest, robots.txt, sitemap.xml, og.jpg
vercel.json           deployment settings and security headers
```
