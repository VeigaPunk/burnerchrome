# burnerchrome

**Permanent burner Chrome + agent-browser CDP for the Musketeer family.**

Four adapters share one isolated Chrome for Testing profile on loopback port 9222:

| Bridge | CLI | Target | Behavior |
|--------|-----|--------|----------|
| [the-musketeer](https://github.com/VeigaPunk/the-musketeer) | `grok-web` | grok.com | Blocks until Copy capture |
| [the-puppeteer](https://github.com/VeigaPunk/the-puppeteer) | `chitchat` | chatgpt.com | Fire-and-forget |
| [the-kimiraikkoner](https://github.com/VeigaPunk/the-kimiraikkoner) | `kimiraikkoner` | kimi.ai | Fire-and-forget |
| [the-almanacker](https://github.com/VeigaPunk/the-almanacker) | `almanack` | NotebookLM | Fire-and-forget studio/chat |

Typeface is **JetBrainsMonoNL Nerd Font Mono** (no ligatures) on every surface.

## Site

This repo is the static product/docs site.

- **GitHub:** https://github.com/VeigaPunk/burnerchrome
- **Live:** https://burnerchrome-pages.vercel.app (Vercel project `burnerchrome-pages`, static, configured by `vercel.json`). Production deploys need a team member with deploy permission.
- **GitHub Pages:** not enabled, so nothing is published there and the `Deploy GitHub Pages` workflow skips its deploy job. An admin can enable it under Settings → Pages → Source: **GitHub Actions** and run the workflow again. Pages does not read `vercel.json`, so a copy there would have no Content-Security-Policy.

### Assets

- Pages load ~10 KB Latin subsets (`fonts/jbmono-nl-latin-*.woff2`). The full Nerd Font files load only when a page uses a glyph outside the subset. Fonts are cached as immutable, so give a regenerated subset a new file name. All of them are subsets of JetBrainsMonoNL Nerd Font Mono from Nerd Fonts 3.4.0, under the licence in `fonts/OFL.txt`.
- `vercel.json` sends a strict Content-Security-Policy: no inline scripts, inline styles or third-party assets. Style with classes in `assets/styles.css`.
- Check the markup with `npx html-validate '**/*.html'`.

## Why not Playwright?

Real Chrome (Turnstile passes), live OAuth (no cookie export), never your daily browser, ~2k-token a11y snapshots vs 50–100k DOM dumps, agent-first CLIs for web-GUI-only features (ChatGPT Pro / Deep Research, NotebookLM Studio, SuperGrok).

Marketplace plugins: [VeigaPunk/ds4cc-marketplace](https://github.com/VeigaPunk/ds4cc-marketplace) — plugin ids `the-musketeer`, `the-puppeteer`, `the-almanacker`, `the-kimiraikoner` (note spelling).

## Policy

- CDP on `127.0.0.1` only
- Isolated `--user-data-dir` (Chrome 136+ refuses CDP on the default profile)
- Sequential fires only
