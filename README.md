# The Inspector's Ledger — SEO + GEO Audit Toolkit (Workshop No. 2)

[![Live demo](https://img.shields.io/badge/Live%20demo-Open%20now-E9A13B?style=flat-square)](https://beingcrazyasalways.github.io/seo-geo-audit-toolkit/) [![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=flat-square)](LICENSE) ![Last commit](https://img.shields.io/github/last-commit/beingcrazyasalways/seo-geo-audit-toolkit?style=flat-square)

**▶ Try it live:** https://beingcrazyasalways.github.io/seo-geo-audit-toolkit/ — no install, runs in your browser.

![SEO + GEO Audit Toolkit screenshot](docs/screenshot.webp)


**Part of [The Builder's Atlas](https://beingcrazyasalways.github.io/Suryansh-Portfolio/#projects)** — Suryansh Thakur's playable portfolio. Workshop No. 2 of 8.

A free, in-browser audit tool that scores a web page for **classic SEO** *and* **GEO (generative engine optimisation)** — how ready the page is to be quoted and cited by AI answer engines like ChatGPT, Perplexity, Gemini and Google AI Overviews. In the Atlas it is **The Inspector's Ledger**: an audit lab report on hairline graph paper, with gauge score rings and checklist ticks.

Everything runs locally in your browser. No sign-up, no uploads, no fake data: every score is computed in JavaScript from the content you provide.

> **Honest framing:** this is an educational / portfolio tool. Scores are transparent heuristics (simulated guidance) that guide improvements — they do not guarantee rankings or AI citations. Verify important decisions in Google Search Console.

> **Languages / 言語:** This tool is bilingual — use the **EN / 日本語** switcher in the Atlas strip, or open it with `?lang=ja` (English: `?lang=en`). The choice is remembered on this device (`localStorage` key `atlas-lang`). All 21 checks, scores and exports are localized; the audit logic and scoring are identical in both languages, and the built-in sample page content stays in English (it is example page content, like your own input, which is never translated). / このツールは英語・日本語の2言語対応です。アトラスストリップの **EN / 日本語** スイッチャー、または `?lang=ja` で開いてください（英語は `?lang=en`）。選択はこのデバイスに保存されます（`localStorage` の `atlas-lang`）。21項目すべてのチェック、スコア、エクスポートがローカライズされ、監査ロジックとスコア計算は両言語で同一です。内蔵サンプルページのコンテンツは英語のままです（入力内容と同様、翻訳されることはありません）。

## Workshop identity & palette

- **Workshop:** No. 2 — The Inspector's Ledger · SEO + GEO Audit Toolkit
- **Fonts:** Space Grotesk (display/body) + IBM Plex Mono (ledger labels, gauges, counts), via Google Fonts
- **Motif:** graph-paper hairline grid, score rings as gauges with dashed bezels, ledger stamp, ✓ checklist ticks, dashed route divider
- **Dual theme:** dark "Midnight Atlas" (default) and light "Daylight Atlas", toggled with the **◐ Theme** button in the Atlas strip; your choice persists in `localStorage` (`atlas-theme`)

| Token | Midnight (dark) | Daylight (light) |
|---|---|---|
| Background | `#0B0C0E` | `#FAF8F3` |
| Panel | `#141619` | `#FFFFFF` |
| Raised | `#1C1F23` | `#F1EEE6` |
| Hairline | `#2A2E33` | `#E2DED3` |
| Text | `#EDE9E1` | `#17181A` |
| Muted | `#9BA1A8` | `#5C6268` |
| Accent (Glacier Teal) | `#6FB7A5` | `#2E7D6B` |

## What it does

Paste a page's HTML (or enter its fields manually, or load the built-in sample) and get:

- **Three scores** — Overall, SEO, and GEO — shown as animated score rings with a plain-language verdict
- **21 itemised checks**, each rated Pass / Needs work / Fail / Info, with the measured evidence and a specific fix
- A **"Fix these first"** priority list (fails first, heaviest-weighted first)
- A **keyword-density bar** (healthy zone 0.5–2.5%) and a **Flesch readability gauge**
- A page-stats strip (words, title/meta lengths, headings, alt coverage, links, schema…)
- **Exportable reports** — download as Markdown (`.md`) or plain text (`.txt`), or copy a one-line summary

## Why GEO matters

Search is splitting in two. Classic SEO earns a ranking and a click; **GEO earns a citation inside the AI-generated answer itself**. Answer engines favour pages that:

- name a clear entity/brand they can attribute claims to,
- answer the question directly in the first lines (answer-first writing),
- structure facts in lists and tables that are easy to extract,
- mark up FAQs and articles with JSON-LD schema,
- back claims with specific, citable statistics,
- show author and date trust signals,
- use semantic HTML so parsers can isolate the real content.

This toolkit audits both layers side by side, so a page can win the click *and* the citation.

## Features

### Input modes
1. **Paste HTML / text** — full HTML is parsed with `DOMParser`: title, meta description, headings, images, links, lists, tables, JSON-LD schema, semantic landmarks, author/date signals are all detected automatically. Plain text works too (structural checks simply report what is missing).
2. **Manual entry** — title, meta description, heading outline (`H1: …` per line), body text, image/link counts, author/date and feature checkboxes. Character counters guide you to the ideal ranges as you type.
3. **Fetch URL** — attempts a direct `fetch()`. Most sites block this via CORS (see Limitations); when that happens the tool explains the paste-HTML fallback instead of faking a result. No third-party proxy is used.
4. **Load sample** — a realistic CRM-guide page with a few deliberate flaws (one image missing alt text, no TL;DR block), so you can see a meaningful audit instantly.

### SEO checks (11)
| Check | Rule of thumb |
|---|---|
| Title tag | 50–60 characters |
| Meta description | 150–160 characters |
| H1 heading | Exactly one |
| Heading hierarchy | H1 → H2 → H3, no skipped levels |
| Content depth | Word count (800+ for topical pages) |
| Keyword density | 0.5–2.5%, plus placement in title / H1 / intro |
| Readability | Flesch Reading Ease (syllables computed in JS) |
| Image alt text | % of images with alt attributes |
| Internal links | 3+ recommended |
| External links | Credible citations present |
| URL & HTTPS | HTTPS, clean slug, keyword-in-URL hint |

### GEO checks (10)
| Check | What it looks for |
|---|---|
| Entity / brand clarity | Brand mentions AI engines can attribute |
| Question-style headings | H2s phrased like real prompts |
| Answer-first paragraphs | Concise opening answer, short paragraphs |
| FAQ & Article schema | `FAQPage` / `Article` JSON-LD detection |
| Lists & tables | Extractable structured formats |
| Author & date signals | Byline + publish/update date |
| Citation-worthy statistics | %, prices, counts, dates worth quoting |
| Semantic landmarks | `header`, `main`, `article`, `section`… |
| Plain-language definitions | "X is a …" sentences for "what is" answers |
| Summary / key takeaways | TL;DR-style block presence |

### Scoring
Each check returns a 0–100 score and a weight; category scores are weighted averages (checks that cannot be assessed — e.g. URL checks with no URL — are shown as Info and excluded, never scored as zero). Overall = 55% SEO + 45% GEO. Edge cases are guarded: empty input shows a friendly message, and no score can render as `NaN`.

## Tech used

- **Vanilla HTML5, CSS3, JavaScript (ES6+)** — no frameworks, no build step
- `DOMParser` for HTML analysis, Blob + `URL.createObjectURL` for report downloads, Clipboard API for copy-summary. All user-derived strings are escaped (`esc`) before DOM insertion
- Google Fonts (Space Grotesk, IBM Plex Mono) via CDN — the only external requests; a strict Content-Security-Policy meta tag allows only this origin, Google Fonts, and HTTPS connections for the optional Fetch-URL mode
- SVG score rings, CSS custom properties for dual theming, responsive grid, `prefers-reduced-motion` support, ARIA-labelled tabs/meters, full keyboard navigation, 44px+ touch targets

## How to run

**Option 1 — just open it:** double-click `index.html` (or open it in any modern browser). Everything works from `file://`.

**Option 2 — static server (recommended for the Fetch-URL demo):**

```bash
cd seo-geo-audit-toolkit
python3 -m http.server 8000
# then visit http://localhost:8000
```

**Option 3 — GitHub Pages:** push this folder to a repository, enable *Settings → Pages → Deploy from branch*, and the tool is live at `https://<username>.github.io/<repo>/`.

## Limitations

- **CORS:** browsers block most cross-origin fetches, so "Fetch URL" only succeeds for sites that send permissive CORS headers. The reliable path is *view-source → copy → paste HTML*. This is a browser security feature, not a bug, and the tool deliberately does not route URLs through third-party proxies.
- **Heuristics, not ground truth:** thresholds (e.g. title 50–60 chars, density 0.5–2.5%) are widely used guidelines, not ranking factors with fixed values. Flesch syllable counting is an approximation. Schema detection reads JSON-LD in the pasted HTML; JavaScript-rendered schema added at runtime will not appear in view-source.
- **Single page only:** no crawling, no Core Web Vitals, no backlink or SERP data. Pair with Search Console / PageSpeed Insights for the full picture.
- **GEO is evolving:** AI engines do not publish their citation criteria; these checks encode current best practice, not guarantees.

## Future scope

- Multi-page / sitemap audit with per-page scorecards
- Live fetch via an optional user-supplied CORS proxy or a tiny serverless function
- Core Web Vitals + render-blocking checks via PageSpeed Insights API
- Keyword cannibalisation and internal-link graph views
- "Rewrite suggestions" — auto-draft an answer-first intro or FAQ block from the page content
- Save/compare audit history in `localStorage` with score-over-time charts
- Export to PDF and shareable report links

## Project structure

```
seo-geo-audit-toolkit/
├── index.html    # Atlas strip, ledger head, hero, input panel (3 tabs), results dashboard
├── style.css     # Dual-theme Midnight/Daylight Atlas styling, graph grid, gauge rings, responsive layout
├── theme-init.js # Sets data-theme before paint (stored choice → system preference → dark) and wires the ◐ Theme toggle
├── app.js        # Parsing, 21 checks, scoring, rendering, export, sample data (unchanged from the original build)
└── README.md     # This file
```

## Author

Built by **Suryansh Thakur** — front-end developer and SEO practitioner extending into GEO / AI-search optimisation. A portfolio project demonstrating honest, client-side analysis: if a number appears in the UI, JavaScript computed it from your input. Part of [The Builder's Atlas](https://beingcrazyasalways.github.io/Suryansh-Portfolio/#projects).

## Engineering notes

- Readability uses a real Flesch Reading Ease implementation with its own syllable counter, returning null when there is too little text to score honestly.
- SEO checks and GEO (AI-answer readiness) checks are separate check sets, each rolled into category scores and an overall verdict.
- Pasted HTML is parsed in-browser with `DOMParser`; manual-input mode covers pages you cannot paste. Nothing leaves the device.
- Every finding is a structured object (check, severity, evidence, fix), so the report renders from data rather than string templates.

## Licence

MIT — see [LICENSE](LICENSE). Built by [Suryansh Thakur](https://github.com/beingcrazyasalways) as part of [The Builder's Atlas](https://beingcrazyasalways.github.io/Suryansh-Portfolio/).
