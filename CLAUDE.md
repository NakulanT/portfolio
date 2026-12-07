# Portfolio project context

Personal portfolio of Nakulan T (AI Engineer, Chennai). Live root site: https://nakulant.github.io/portfolio/.
The live design is branch `sculpture` (name is historical): `npm run deploy` from it publishes `dist` to `gh-pages`, which serves the site.

## Design (owner's direction: one attractive theme, no multi-page / POV "street" navigation)
- **One normal scrolling page**, light and editorial:
  - Colours: warm paper `#f3efe7`, ink `#141414`, a single cobalt accent `#2f4bff`.
  - Fonts: Instrument Serif (display), Inter Tight (body), JetBrains Mono (labels).
- **No 3D.** The owner removed the liquid-chrome sculpture on 2026-12-02 ("the 3D stuff is not needed"); `three` is uninstalled. Don't add a 3D or WebGL element back unless asked. The old version is in git history and on `archive/five-worlds`.
- Layout: content sits in one centred column up to 1200px (`--col`); the nav lines up with it. Under 900px content is full width.
- Content comes from `src/data.js`; layout and markup are in `src/App.jsx`; all CSS is in `src/styles.css`.
- Section order (ids): `top` (hero), `work`, `open-source`, `writing`, `method`, `projects`, `stack`, `path`, `contact`. (`data-mood` attributes are leftovers from the sculpture and do nothing.) The "In numbers" strip was removed on 2026-12-02: its figures already appear in the work and project rows.
- `data.js` keys: `profile`, `links`, `cert` (AWS certification shown as a badge in the hero), `work` (ranked by how much of the problem-solving was the owner's, how hard the problem was and AI/ML fit: quote pricing → vision → observability → coaching → RAG → CI → tracking → LBW → cattle → Keycloak → Flutter; columns "Problem" and "How I solved it", plus an optional `part` ("My part", under Problem) saying what the owner personally did; optional `link` renders under the tags), `openSource` (published tools with a repo/package link and a blog-post link), `blog` (`home`, `feed`), `posts` (static fallback for Writing), `principles`, `stack`, `timeline`, `projects` (ranked, uncommon AI/ML first; optional `post` adds a "Read the post" link; only Lineage, LBW and Cattle since 2026-12-07: the owner removed the small early builds (Tic Tac Toe, Chennai house prices, the e-commerce, chat-room and medical-shop apps), so don't add them back). `work`, `openSource` and `projects` items take an optional `icons` list (`ml` machine learning (trained models; vision items use `eye` instead), `eye` vision, `shield` guardrails/security, `lock` identity/IdP, `robot` AI agents, `web` web app, `mobile` mobile app, `chart` analytics/dashboards, `cloud` runs on AWS, `terminal` developer tooling, `chat` chat, `cart` e-commerce, `game` game; at most 3 per item), drawn small in the item's top-right corner by `src/icons.jsx`, with a one-word label that shows on hover (tap on phones); only tag what really fits.
- Writing fetches `blog.feed` (https://nakulant.github.io/rss.xml) at runtime and shows up to 4 items; `posts` renders first and stays if the fetch fails. The nav's Blog link goes to https://nakulant.github.io/blog/ (a separate site/repo).
- Hero photo: plain circle, 240px (168px under 900px), with the AWS certification badge beside it (below it on phones). Source `src/assets/profile.jpg` is a 750×750 crop (zoomed in about 1.2× on 2026-12-03).

## Performance rules (the owner has complained about lag before)
- Keep the page light: no WebGL, no `backdrop-filter`, no heavy scroll effects.

## Content rules (from the owner)
- Research-minded framing (owner, 2026-12-07): show the owner as the person who works out the business problem, not "a blind coder". Hero: "I solve business problems with AI and prove the answer holds." Principle 02 is "Prove it on data" (replaced "Design the whole experience"). Investigation steps must come from the vault (see Resume/CLAUDE.md for the sources); never claim lead or ownership the vault doesn't show.
- Solution-first: problem, then what was built, then tools. No client names, and never the word "client".
- Real figures only: ~30 FPS, 4 Grafana dashboards, 98% (LBW), 93.59% cattle, 97.8% of test quotes within ±5% (quote pricing). Never invent metrics.
- The quote-pricing work item must stay unnamed (it's a customer project).
- Profile photo is plain, with no effects on it.

## Commands
`npm run dev` / `npm run build` / `npm run deploy`. Deploy replaces the live site, so only run it after the owner approves.
`vite.config.js` `base` = `VITE_BASE` or `/portfolio/`.

## Branches
- `main`: the older site; no longer what's deployed.
- `hermes-theme`, `rl-portfolio`, `multi-mode`: older experiments.
- `archive/five-worlds`: the full 3D five-worlds version with Bit, the guide character. The owner rejected it as over-hyped and too POV, but it was kept for possible future use.
- `sculpture`: current branch (deployed to `gh-pages`); despite the name, the sculpture has been removed.
