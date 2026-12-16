# Rebrand decision log

Raw notes for the Out of Cycle essay. Newest at the bottom.

---

## Judgment calls

Every time Malik rejects, redirects or overrides something Claude proposed. The reason is in Malik's own words; if he didn't give one, Claude asks before logging it. Newest at the bottom.

| # | Date | Claude proposed | Malik decided instead | Malik's reason (his words) | Screenshots |
|---|---|---|---|---|---|
| 1 | 2026-12-14 | Move the story page to `/the-edit` and 301-redirect `/about` there. | Keep the URL `/about`. The page is still called The Edit, but it lives at `/about`. | "while the-edit sounds great, I think we should keep /about for SEO purposes." | 00-baseline-live-about-1440, 00-baseline-live-about-390 |
| 2 | 2026-12-14 | Do the relaunch on one long-lived `rebrand` branch with one PR per phase, and leave the live site alone until launch. | Small PRs with one branch each, merged to `main` and shipped to production behind a feature flag. The new site stays hidden until the flag is flipped. | "I still believe in small PRs and I believe in one branch per PR. We should feature flag this change and make it so we can still release to prod without showing changes publically until we flip the switch." | n/a (process) |
| 3 | 2026-12-15 | Keep the old contact form working by moving the EmailJS keys into Netlify environment variables, then untrack `.env`. | Drop EmailJS completely and replace the form on the live site now with a plain email link (option A). Revisit forms later, possibly with a different email service plus Netlify Forms. | "It's currently not working and I don't plan to put work into it. I may go with a different email service and couple it with netlify forms later." | 02-contact-email-link-before-contact-*, 02-contact-email-link-after-contact-* |
| 4 | 2026-12-15 | Rename the production Netlify site from `test-malikfelix` to something new, like `malik-felix-site`. | Take back the `malikfelix` name for the production site, freeing it from the old v1 site. | "I chose malikfelix to be consistent with the live site. It's less guessing when needing to deal with DNS changes and as you can see, I aleady assumed this in digital ocean so the www. CNAME was pointing to the wrong place." | n/a (infrastructure) |
| 5 | 2026-12-15 | Delete the old v1 Netlify site to free the `malikfelix` name. | Keep it, renamed to `malikfelixold`. | "I'm not yet finished with this buildout and I may go all the way back to this site in the essay to talk about the transformation." | 00-baseline-legacy-netlify-home-1440, 00-baseline-legacy-netlify-home-390 |

---

## Change log

## 2026-12-14: Baseline of the old site

**What changed:** nothing yet. Captured the live site as it stands: home, about, work and contact, at 1440px and 390px.

**What the old site says about itself:** it's a freelance pitch. The first buttons are "Get a Website" and "Meet Malik"; there's a bright blue band reading "Let's discover your digital edge!", two client testimonials, a Services list (Mobile First Development, UX Design, API Integrations, Website Maintenance) and a project-inquiry form. The headline is a typed-out "Hey! I'm Malik". It's a capable site for a person selling websites, and none of that is the job anymore.

**A thing you can't see in a screenshot:** every page sends crawlers and link previews the same empty HTML shell and the same title. Share the About page on LinkedIn and the preview knows nothing about it. That's the main technical reason for the rebuild, alongside the brand.

**Screenshots:** `00-baseline-live-{home,about,work,contact}-{1440,390}.png`

---

## 2026-12-14: How to pre-render

**Decision (proposed, pending Malik):** use `vite-react-ssg` and stay on Vite, React and React Router.

**Why:** the brief asks for the simplest setup that fits the existing repo. This keeps the toolchain he already knows and still outputs one real HTML file per page.

**Alternatives:** Astro (arguably the best fit for a mostly static magazine site, but a full move), Next.js static export (more framework than the site needs), or a hand-written prerender script (fewer dependencies, more to maintain).

**Tradeoff accepted:** a smaller ecosystem than Astro or Next.js, in exchange for continuity.

---

## 2026-12-14: Phase 1 check-in answers

- **DNS stays on DigitalOcean.** The DigitalOcean account has to stay open even though the droplet is gone, because it now serves DNS only. During cleanup, delete old droplet records but leave the account and the DNS zone in place.
- **Routes:** The Edit lives at `/about` (Judgment call 1). Otherwise as proposed: `/features`, `/talks`, `/masthead`, `/contact`, with `/work` redirecting to `/features`.
- **Resume PDF: remove it.** A new spot for it comes later. The old About page still links to the file, so it's deleted in the post-launch cleanup PR, not before. Until then the live link keeps working and the new site doesn't link to it.
- **Contact email:** malikfelix50@gmail.com.
- **Git:** one small branch and PR per change, shipped to production behind a feature flag (Judgment call 2). `.env` and `dist/` get untracked.

---

## 2026-12-14: Feature flag

**What changed:** added the `VITE_REBRAND` build flag. With it on, Vite builds the new site from `src/site/`, which is a placeholder shell for now. With it off, Vite builds the current site exactly as before. Netlify turns it on for PR previews and branch deploys. Production is off until Malik flips it.

**Why:** Malik wants small PRs merged to `main` and shipped continuously, with nothing visible to the public until launch (Judgment call 2).

**How it works:** a small Vite plugin swaps the page's entry script when the flag is on, so each build contains only one site. Verified: the flag-off build is byte-for-byte identical to what's live today (same file hashes as malikfelix.com), and the flag-on bundle has no old-site code in it.

**Alternatives:** a runtime switch using a cookie or query string. It would ship both sites to every visitor or need an edge function to route between them, and it fits poorly with pre-rendered pages.

**Tradeoff accepted:** launching requires a redeploy instead of an instant toggle. A rollback also needs a redeploy, or Netlify's one-click rollback.

**A wrinkle found while building it:** values in `netlify.toml` override the Netlify UI. So production is deliberately left out of the file; otherwise flipping it in the UI would do nothing. The first try also silently built the old site with the flag on, because Vite had already read the script tag before the swap ran. The rebuild-and-diff check is what caught it.

**Screenshots:** `01-feature-flag-before-home-*` (current site), `01-feature-flag-after-flag-off-home-*` (identical files), `01-feature-flag-after-flag-on-home-*` (new shell).

---

## 2026-12-15: Contact form replaced with an email link

**What changed:** removed the project-inquiry form from the live Contact page. The page now says "Email me directly at malikfelix50@gmail.com or schedule a call below." EmailJS is uninstalled and `.env` is no longer tracked in git. This is the one change the public sees before launch.

**Why:** Judgment call 3. The form was already broken, and it was a freelance intake form (project type, budget, timeline), which the new brand doesn't do.

**Alternatives:** keep the keys in git until launch, or untrack them and leave a broken form up.

**Tradeoff accepted:** no form on the site for now. Email and Calendly cover it until a Netlify Forms setup is decided.

**To-do for Malik:** delete the service in the EmailJS dashboard. The old keys stay in git history.

**Screenshots:** `02-contact-email-link-before-contact-*`, `02-contact-email-link-after-contact-*`

---

## 2026-12-15: Untangling Netlify

**What we found:** the Netlify site serving malikfelix.com was named `test-malikfelix`, because `malikfelix` was taken by an older site. That older site is v1 of the portfolio: a teal gradient, "Software engineer in the NYC metro area", "Are you on the digital map?" Meanwhile the `www` DNS record pointed at `malikfelix.netlify.app`, the v1 site's address. Malik had assumed the production site carried that name. It kept working only because Netlify routes by domain name, not by the CNAME target.

**My mistake along the way:** I first read the "test" name as a sign that the repo wasn't wired to production, and suggested relinking. It was wired correctly; the name was the only odd thing. The giveaway was that `test-malikfelix.netlify.app` served the exact same bundle file as malikfelix.com.

**Decision:** rename the v1 site to `malikfelixold` (Judgment call 5) and the production site to `malikfelix` (Judgment call 4). The existing `www` record then becomes correct without a change.

**Order of operations:** temporarily point `www` at `test-malikfelix.netlify.app`, do both renames, point `www` back, and reconnect the repo.

**Also corrected:** the audit said `dist/` was committed to git. It wasn't; only `.env` was. The planned `untrack-dist` PR is dropped.

**Screenshots:** `00-baseline-legacy-netlify-home-*` (the v1 site, captured before the rename)
