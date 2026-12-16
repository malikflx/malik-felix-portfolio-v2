# Relaunch plan (Phase 1: Audit)

Written 2026-12-14. Source brief: "malikfelix.com relaunch: Claude Code brief".

## What's there now

- **Stack:** Vite 5 + React 18, plain JavaScript (no TypeScript), React Router with 4 routes: `/`, `/about`, `/work`, `/contact`. Hosted on Netlify (`dist/`, SPA catch-all in `public/_redirects`).
- **Rendering:** client-side only. `curl https://malikfelix.com/about` returns an empty `<div id="root">` and the same title on every page. No meta description, no Open Graph tags. `robots.txt` and `sitemap.xml` "exist" only because the catch-all serves `index.html` for every path.
- **Positioning:** freelance-first ("Get a Website", "Let's discover your digital edge!", client testimonials, a Services list, a project-inquiry form via EmailJS). All of this conflicts with the brief and goes.
- **Look:** light gray background, bright blue `#5BC0EB`-style accent (the brief says no bright blue), pill-ish bordered buttons, typed "Hey! I'm Malik" hero.
- **Dependencies to drop:** styled-components (4 files), react-transition-group (1), EmailJS (2 packages), five Font Awesome packages plus the bogus `fortawesome` package, react-scroll and dotenv (unused).
- **Housekeeping:** `.env` (EmailJS IDs) is committed to git. (Corrected 2026-12-15: `dist/` was never tracked.) There's a stray, untracked `.package-lock.json.swp`. `src/normalize.css` has an uncommitted formatting change that I've left alone.
- **Logo kit:** `src/assets/malik-felix-logo-kit.zip` has all 20 files the brief lists. The old logo folders (`MF_Logo/`, `mf_logo_no_border/`) will be retired.

## DNS findings (needs your attention)

- **Nameservers for malikfelix.com are DigitalOcean** (`ns1–3.digitalocean.com`). The registrar is Namecheap, but DNS is served from DigitalOcean. If that DigitalOcean account is closed along with the droplet, **the whole domain stops resolving**. Before cleanup, either keep the DigitalOcean account (DNS is free) or move DNS to Namecheap or Netlify DNS.
- Apex `75.2.60.5` and `www` → `malikfelix.netlify.app`: both Netlify. (2026-12-15: the production site was actually named `test-malikfelix`, and `malikfelix` was the old v1 site. They're being renamed so `www` is correct; see log.md.)
- `codeblack` → `hashnode.network`: the blog to retire and redirect.
- There are no MX records, so there's no `@malikfelix.com` email. The contact email needs to be one you already use.
- I can only check names I can guess. Listing every record needs the DigitalOcean DNS panel, to confirm nothing still points at the old droplet.

## Proposed approach

**Pre-rendering: `vite-react-ssg`.** This keeps Vite, React and React Router, and writes one real HTML file per route at build time, with per-page `<head>` tags. Netlify serves static files, so no server or functions are needed.
- Other options: Astro with React islands is cleaner for a mostly static site but means moving the whole repo. Next.js static export is heavier than this site needs. A hand-rolled prerender script is less to install but more to maintain.
- Tradeoff: a smaller community than Astro or Next.js, in exchange for the smallest change to the repo.

**TypeScript.** The old components are being replaced rather than ported, so the new code starts in `.tsx` with `strict` on. The old `Layouts/` and `Components/` get deleted as each new page replaces them.

**Styling:** plain CSS with custom properties as design tokens, plus CSS modules per component. styled-components goes away, which also helps pre-rendering and performance.

**Fonts:** self-hosted, subset WOFF2 files for Bodoni Moda and DM Sans. Georgia is a system font, so it needs no download.

**Out of Cycle:** a `prebuild` script fetches `https://outofcycle.substack.com/feed` and writes the title, date, excerpt and link to JSON. Pages read that JSON at build time. If the feed fetch fails, the build keeps the last good copy instead of failing.

**Keeping posts fresh:** Netlify rebuilds on deploy only, so new posts appear on the next deploy. Option: a Netlify build hook on a daily schedule. This can wait until Phase 5.

**Proposed routes**

| Page | URL | Replaces |
|---|---|---|
| Cover | `/` | `/` |
| Features | `/features` | `/work` (301) |
| The Edit | `/about` | `/about` (URL kept for SEO, Judgment call 1) |
| Talks & Topics | `/talks` | none |
| Masthead | `/masthead` | none |
| Contact | `/contact` | `/contact` |

**Redirects:** the SPA catch-all is replaced by real 404 handling. `codeblack.malikfelix.com/*` → `outofcycle.substack.com` once the Hashnode blog is retired (a Netlify domain alias plus a redirect rule, or Hashnode's own redirect setting).

**Screenshots:** `rebrand/scripts/shoot.mjs` captures full-page shots at 1440px and 390px wide into `rebrand/screenshots/` using the naming from the brief. Baseline shots are prefixed `00-baseline-live-<page>-<width>.png`, and later shots will be `NN-change-name-before|after-<page>-<width>.png`.

**Git:** one small branch and PR per change, using the repo's existing kebab-case branch names (for example `add-rebrand-feature-flag`). Each PR merges to `main` and deploys to production with the flag off (Judgment call 2).

## Feature flag (proposed)

The goal: merge the new site to `main` and ship it to production while the public still sees the old site, then switch over without a code change.

**Mechanism: a build-time flag, `VITE_REBRAND`.**
- `main.jsx` checks `import.meta.env.VITE_REBRAND` and loads either the old app or the new one with a dynamic `import()`. Vite replaces the flag with a constant at build time, so each build contains only one site. The old site's bundle doesn't grow, and none of the new site leaks into production early.
- `npm run build` picks the build by the flag. Flag off: the current `vite build`, which leaves production byte-for-byte the same in behavior. Flag on: the `vite-react-ssg` pre-rendered build. The old site never goes through the pre-rendering step, so it can't be broken by it.
- Netlify sets the flag per deploy context:
  - **production:** off.
  - **deploy-preview and branch-deploy:** on, so every PR's preview shows the new site, which is where screenshots come from.
- **Flip:** set `VITE_REBRAND=true` for production in the Netlify UI, then redeploy. Production is deliberately left out of `netlify.toml`, because values there override the UI.
- **Local:** `npm run dev:rebrand` and `npm run build:rebrand`.
- **Rollback:** unset it, then redeploy. Netlify's instant rollback to the previous deploy also works.
- Redirects that differ between the two sites (`/work` → `/features`, the 404 page, `codeblack`) live in a `_redirects` file generated for each build, so the old site's SPA catch-all stays as it is until the flip.

**Why not a runtime flag** (cookie or query string)? Pages are pre-rendered static HTML, so a runtime switch would mean shipping both sites to every visitor, or adding a Netlify Edge Function to route between two builds. That's more moving parts than "hidden until launch" needs. If you want to view the new site on the real domain before launch, a Netlify `_redirects` rule with a cookie condition can be added later.

**After launch:** a cleanup PR deletes the old site (`src/Layouts`, `src/Components`, old logos, the resume PDF and the dropped dependencies), the flag and the split build.

## PR sequence (Phases 1–2)

1. `add-rebrand-audit`: `rebrand/` docs, baseline screenshots, screenshot script. No site change.
2. `add-rebrand-feature-flag`: the flag, Netlify contexts and an empty new-site shell. Production unchanged. ✅ #11
3. `replace-contact-form-with-email-link`: remove the EmailJS form from the live site, uninstall EmailJS, untrack `.env` (Judgment call 3).
4. `add-ssg-and-typescript`: `vite-react-ssg` and TypeScript for the new site only.
5. `add-design-tokens-and-fonts`: colors, type scale, spacing, self-hosted Bodoni Moda and DM Sans.
6. `add-logo-kit-and-favicons`: unpack the logo kit and generate the favicon and app icon set.

## Phase order (from the brief)

1. Audit: this document. ✅
2. Foundation: SSG setup, TypeScript, tokens, fonts, logo, favicons.
3. Cover page.
4. Features, The Edit, Talks & Topics, Masthead, Contact.
5. Polish: motion, SEO, OG image, a11y, performance.
6. Launch: January 2027.

## Questions for Malik before Phase 2 (answered 2026-12-14, see log.md)

1. **DNS:** keep DNS on DigitalOcean, or move it (to Namecheap or Netlify) as part of this work?
2. **Routes:** are the URLs above OK, especially `/the-edit` and `/talks`?
3. **Resume PDF** (`public/Malik_Felix_Resume_.pdf`): keep it linked for the employer audience, update it, or remove it?
4. **Contact email:** which address goes on the site?
5. **Git:** OK to work on a `rebrand` branch and to untrack `.env` and `dist/`? (`dist/` turned out not to be tracked.)

Answers: DNS stays on DigitalOcean. The Edit lives at `/about`. Remove the resume (at the post-launch cleanup). Email is malikfelix50@gmail.com. Small branches and PRs behind a feature flag.
