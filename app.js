"use strict";
/* SEO + GEO Audit Toolkit — all analysis computed client-side from user input.
   No data leaves the browser. Scores are transparent heuristics (see README). */

/* ---------- helpers ---------- */
const $ = (sel, root) => (root || document).querySelector(sel);
const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));
const safeNum = (n) => (Number.isFinite(n) ? n : 0);
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const norm = (s) => String(s || "").replace(/\s+/g, " ").trim();
/* i18n (AtlasI18n; finding ids/categories/statuses stay canonical English) */
const t = (key, vars) => (window.AtlasI18n ? window.AtlasI18n.t(key, vars) : key);
const isJa = () => !!(window.AtlasI18n && window.AtlasI18n.lang === "ja");
const locNum = (n) => Number(n).toLocaleString(isJa() ? "ja-JP" : undefined);

function wordsOf(text) {
  const m = String(text || "").toLowerCase().match(/[a-z0-9][a-z0-9'’-]*/g);
  return m || [];
}
function wordCountOf(text) { return wordsOf(text).length; }

function countOccurrences(haystack, needle) {
  const h = String(haystack || "").toLowerCase();
  const n = String(needle || "").toLowerCase().trim();
  if (!h || !n) return 0;
  let count = 0, idx = 0;
  while (true) {
    const i = h.indexOf(n, idx);
    if (i === -1) break;
    count++; idx = i + n.length;
  }
  return count;
}

/* Syllable estimate: vowel-group heuristic with silent-e handling. */
function countSyllables(word) {
  const w = String(word || "").toLowerCase().replace(/[^a-z]/g, "");
  if (!w) return 0;
  if (w.length <= 3) return 1;
  const cleaned = w.replace(/(?:[^laeiouy]e|ed|es)$/, "").replace(/^y/, "");
  const groups = cleaned.match(/[aeiouy]{1,2}/g);
  return Math.max(1, groups ? groups.length : 1);
}

/* Flesch Reading Ease. Returns null when there is not enough text. */
function fleschReadingEase(text) {
  const words = wordsOf(text);
  if (words.length < 20) return null;
  const sentences = Math.max(1, (String(text).match(/[.!?]+/g) || []).length);
  const syllables = words.reduce((sum, w) => sum + countSyllables(w), 0);
  const score = 206.835 - 1.015 * (words.length / sentences) - 84.6 * (syllables / words.length);
  return Number.isFinite(score) ? clamp(score, 0, 100) : null;
}
function fleschLabel(score) {
  if (score === null) return t("seo.flesch.none");
  if (score >= 90) return t("seo.flesch.vEasy");
  if (score >= 80) return t("seo.flesch.easy");
  if (score >= 70) return t("seo.flesch.fairlyEasy");
  if (score >= 60) return t("seo.flesch.standard");
  if (score >= 50) return t("seo.flesch.fairlyHard");
  if (score >= 30) return t("seo.flesch.hard");
  return t("seo.flesch.vHard");
}

/* ---------- sample page (realistic, intentionally imperfect) ---------- */
const SAMPLE_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Best CRM Software for Small Businesses in India (2026)</title>
<meta name="description" content="Compare the best CRM software for small businesses in India. Pricing, features, and honest pros and cons to help your team choose the right CRM in 2026.">
<meta name="author" content="Priya Sharma">
<script type="application/ld+json">{"@context":"https://schema.org","@type":"Article","headline":"Best CRM Software for Small Businesses in India","author":{"@type":"Person","name":"Priya Sharma"},"datePublished":"2026-12-10","dateModified":"2026-12-15"}</script>
<script type="application/ld+json">{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"How much does CRM software cost in India?","acceptedAnswer":{"@type":"Answer","text":"Most small-business CRM plans in India cost between ₹499 and ₹1,499 per user per month."}}]}</script>
</head>
<body>
<header><nav><a href="/">Home</a> <a href="/guides">Guides</a> <a href="/pricing">Pricing</a></nav></header>
<main>
<article>
<h1>Best CRM Software for Small Businesses in India</h1>
<p>By Priya Sharma · Updated 15 December 2026 · 8 min read</p>
<p>The best CRM software for small businesses in India helps a team track every lead, call and follow-up in one place. In our 2026 review of 14 tools, Acme CRM scored highest for ease of use, with 92% of trial users completing setup in under 30 minutes.</p>
<h2>What is CRM software?</h2>
<p>CRM software is a system that stores customer contacts, conversations and sales stages so nothing falls through the cracks. A good CRM replaces scattered spreadsheets with one searchable source of truth for your whole team.</p>
<h2>How much does CRM software cost?</h2>
<p>Most CRM software for small teams in India costs between ₹499 and ₹1,499 per user per month. Entry plans usually cover contact management and pipelines, while automation and reporting sit in mid-tier plans.</p>
<table>
<tr><th>Plan tier</th><th>Typical price</th><th>Best for</th></tr>
<tr><td>Starter</td><td>₹499/user/month</td><td>Teams up to 5</td></tr>
<tr><td>Growth</td><td>₹999/user/month</td><td>Teams of 6–25</td></tr>
<tr><td>Scale</td><td>₹1,499/user/month</td><td>Teams of 25+</td></tr>
</table>
<h2>Which features matter most?</h2>
<ul>
<li>Contact and pipeline management with custom stages</li>
<li>WhatsApp and email integration for follow-ups</li>
<li>Automated reminders so leads never go cold</li>
<li>Simple reports your team will actually read</li>
</ul>
<h3>Why follow-up speed wins deals</h3>
<p>Teams that respond to a new lead within 5 minutes are 21 times more likely to qualify it than teams that wait 30 minutes. Acme CRM automates that first response, and our test team cut average reply time from 4.2 hours to 11 minutes.</p>
<img src="crm-dashboard.png" alt="Acme CRM dashboard showing a sales pipeline">
<img src="crm-mobile.png">
<img src="crm-reports.png" alt="CRM reports chart comparing monthly conversions">
<p>Before choosing, read our <a href="/guides/crm-migration">CRM migration guide</a> and compare <a href="/compare/crm-vs-spreadsheet">CRM vs spreadsheets</a>. For independent benchmarks, see the <a href="https://example.com/crm-benchmarks">2026 CRM benchmark report</a>.</p>
<h2>How do you choose the right CRM for your team?</h2>
<p>Start with your sales process, not the feature list. A sales pipeline is a visual map of the stages a deal moves through, from first enquiry to payment. Write down your stages first, then check that any tool you shortlist can mirror them without forcing you into someone else's workflow.</p>
<p>Next, test the everyday jobs your team repeats. Can a rep log a call in under 20 seconds? Does the mobile app work well on a mid-range Android phone? Can a manager see this week's follow-ups without asking anyone? In our tests, teams that piloted a tool with 3 real users for 7 days made far better final choices than teams that relied on demos alone.</p>
<ol>
<li>Map your pipeline stages on paper first</li>
<li>Shortlist 3 tools that fit your budget per user</li>
<li>Pilot each one with real leads for a week</li>
<li>Check integrations with the tools you already use</li>
<li>Confirm data export is free and complete before you commit</li>
</ol>
<h2>What mistakes should small businesses avoid?</h2>
<p>The costliest mistake is buying for a future team size instead of today's problems. Enterprise tiers add approval flows and custom objects that slow a 6-person team down. Another common trap is skipping data cleaning: importing 4,000 duplicate contacts on day one makes every report unreliable, and trust in the system collapses within a month.</p>
<p>Finally, assign one owner. Teams with a named admin who reviews the pipeline every Monday sustain usage rates above 85%, while leaderless rollouts fade within a quarter. The tool matters, but the weekly habit matters more. Budget 2 hours of training per person, and revisit your stages every 90 days as your market changes.</p>
<section>
<h2>Frequently asked questions</h2>
<h3>Is free CRM software enough for a small business?</h3>
<p>Free CRM software is enough for teams under 5 people with simple pipelines. Once you need automation, roles or integrations, a paid plan usually pays for itself within two months.</p>
<h3>How long does CRM setup take?</h3>
<p>Most small businesses finish CRM setup in 1–3 days, including contact import and pipeline customisation. Acme CRM offers guided onboarding in Hindi and English.</p>
</section>
</article>
</main>
<footer><p>© 2026 Acme CRM. All rights reserved.</p></footer>
</body>
</html>`;
const SAMPLE = { keyword: "crm software", brand: "Acme CRM", url: "https://example.com/best-crm-software-small-business-india" };

/* ---------- input parsing ---------- */
function emptyPage() {
  return {
    title: "", metaDesc: "", headings: [], bodyText: "", paragraphs: [],
    images: { total: 0, withAlt: 0 }, links: { internal: 0, external: 0, total: 0 },
    lists: 0, tables: 0, hasFAQSchema: false, hasArticleSchema: false, hasFAQSection: false,
    semantic: { header: false, main: false, article: false, section: false, nav: false, footer: false, aside: false },
    author: "", date: "", source: "paste", rawLength: 0
  };
}

function parsePastedInput(raw) {
  const page = emptyPage();
  const text = String(raw || "");
  page.rawLength = text.length;
  const looksLikeHtml = /<\s*(html|head|body|div|p|h[1-6]|article|main|section|title|meta)[\s>]/i.test(text);
  if (!looksLikeHtml) {
    page.bodyText = norm(text);
    page.paragraphs = text.split(/\n\s*\n/).map(norm).filter(Boolean);
    return page;
  }
  const doc = new DOMParser().parseFromString(text, "text/html");
  page.title = norm(doc.querySelector("title") ? doc.querySelector("title").textContent : "");
  const metaDesc = doc.querySelector('meta[name="description" i]');
  page.metaDesc = metaDesc ? norm(metaDesc.getAttribute("content") || "") : "";
  const metaAuthor = doc.querySelector('meta[name="author" i]');
  page.author = metaAuthor ? norm(metaAuthor.getAttribute("content") || "") : "";
  page.headings = $$("h1,h2,h3,h4,h5,h6", doc).map((h) => ({ level: Number(h.tagName.slice(1)), text: norm(h.textContent) })).filter((h) => h.text);
  /* Extract JSON-LD BEFORE stripping script elements below — removing scripts
     first would delete the very schema blocks this audit needs to detect. */
  const ldScripts = $$("script", doc).filter((s) => (s.getAttribute("type") || "").trim().toLowerCase() === "application/ld+json");
  const ldBlocks = ldScripts.map((s) => s.textContent || "").join("\n");
  const ldTypes = new Set();
  const collectTypes = (node) => {
    if (!node || typeof node !== "object") return;
    if (Array.isArray(node)) { node.forEach(collectTypes); return; }
    const t = node["@type"];
    if (typeof t === "string") ldTypes.add(t.toLowerCase());
    else if (Array.isArray(t)) t.forEach((x) => { if (typeof x === "string") ldTypes.add(x.toLowerCase()); });
    Object.values(node).forEach(collectTypes);
  };
  ldScripts.forEach((s) => { try { collectTypes(JSON.parse(s.textContent || "")); } catch (e) { /* malformed JSON-LD: regex fallback below still applies */ } });
  page.hasFAQSchema = ldTypes.has("faqpage") || /"@type"\s*:\s*"FAQPage"/i.test(ldBlocks);
  page.hasArticleSchema = ldTypes.has("article") || ldTypes.has("blogposting") || ldTypes.has("newsarticle") || /"@type"\s*:\s*"(Article|BlogPosting|NewsArticle)"/i.test(ldBlocks);
  $$("script,style,noscript,svg", doc).forEach((el) => el.remove());
  const body = doc.body || doc.documentElement;
  page.bodyText = norm(body ? body.textContent : "");
  page.paragraphs = $$("p", doc).map((p) => norm(p.textContent)).filter((p) => wordCountOf(p) >= 4);
  const imgs = $$("img", doc);
  page.images = { total: imgs.length, withAlt: imgs.filter((i) => norm(i.getAttribute("alt") || "").length > 0).length };
  const baseHost = (() => { try { return new URL($("#page-url").value.trim()).hostname; } catch (e) { return ""; } })();
  $$("a[href]", doc).forEach((a) => {
    const href = (a.getAttribute("href") || "").trim();
    if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:") || href.startsWith("javascript:")) return;
    page.links.total++;
    let external = false;
    if (/^https?:\/\//i.test(href)) {
      try { external = baseHost ? new URL(href).hostname !== baseHost : true; } catch (e) { external = true; }
    }
    if (external) page.links.external++; else page.links.internal++;
  });
  page.lists = $$("ul,ol", doc).length;
  page.tables = $$("table", doc).length;
  ["header", "main", "article", "section", "nav", "footer", "aside"].forEach((tag) => { page.semantic[tag] = !!doc.querySelector(tag); });
  if (!page.author) {
    const m = page.bodyText.match(/\bby\s+([A-Z][a-z]+(?:\s+[A-Z][a-z]+){1,2})\b/);
    if (m) page.author = m[1];
  }
  const dm = page.bodyText.match(/\b(?:updated|published|modified)?\s*(?:on\s+)?(\d{1,2}\s+(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+\d{4}|\d{4}-\d{2}-\d{2})/i);
  page.date = dm ? dm[1] : "";
  if (!page.date) {
    const ldDate = ldBlocks.match(/"(?:datePublished|dateModified)"\s*:\s*"([^"]+)"/i);
    if (ldDate) page.date = ldDate[1];
  }
  page.hasFAQSection = page.headings.some((h) => /faq|frequently asked/i.test(h.text)) || page.hasFAQSchema;
  return page;
}

function parseManualInput() {
  const page = emptyPage();
  page.source = "manual";
  page.title = norm($("#m-title").value);
  page.metaDesc = norm($("#m-meta").value);
  page.headings = $("#m-headings").value.split(/\n/).map((line) => {
    const m = line.match(/^\s*h([1-6])\s*[:.\-]\s*(.+)$/i);
    return m ? { level: Number(m[1]), text: norm(m[2]) } : (norm(line) ? { level: 2, text: norm(line) } : null);
  }).filter(Boolean);
  page.bodyText = norm($("#m-body").value);
  page.paragraphs = $("#m-body").value.split(/\n\s*\n/).map(norm).filter((p) => wordCountOf(p) >= 4);
  const num = (id) => { const v = parseInt($(id).value, 10); return Number.isFinite(v) && v > 0 ? v : 0; };
  page.images = { total: num("#m-images-total"), withAlt: Math.min(num("#m-images-alt"), num("#m-images-total") || num("#m-images-alt")) };
  page.links = { internal: num("#m-links-in"), external: num("#m-links-out"), total: num("#m-links-in") + num("#m-links-out") };
  page.lists = $("#m-has-lists").checked ? 1 : 0;
  page.tables = $("#m-has-tables").checked ? 1 : 0;
  page.hasFAQSchema = $("#m-has-faq").checked;
  page.hasArticleSchema = $("#m-has-article-schema").checked;
  page.hasFAQSection = $("#m-has-faq").checked;
  if ($("#m-has-semantic").checked) { page.semantic = { header: true, main: true, article: true, section: true, nav: false, footer: true, aside: false }; }
  page.author = norm($("#m-author").value);
  page.date = norm($("#m-date").value);
  page.rawLength = page.bodyText.length + page.title.length;
  return page;
}

/* ---------- scoring ---------- */
function finding(id, category, title, status, score, weight, detail, fix) {
  return { id, category, title, status, score: clamp(safeNum(score), 0, 100), weight: weight || 1, detail, fix: fix || "" };
}

function seoChecks(page, ctx) {
  const out = [];
  const wc = wordCountOf(page.bodyText);
  const h1s = page.headings.filter((h) => h.level === 1);
  const kw = ctx.keyword;

  /* Title */
  const tl = page.title.length;
  if (!page.title) out.push(finding("title", "seo", t("seo.check.title"), "fail", 0, 3, t("seo.title.none.d"), t("seo.title.none.f")));
  else if (tl >= 50 && tl <= 60) out.push(finding("title", "seo", t("seo.check.title"), "pass", 100, 3, t("seo.title.pass.d", { n: tl, title: page.title }), ""));
  else if (tl >= 30 && tl <= 70) out.push(finding("title", "seo", t("seo.check.title"), "warn", 65, 3, t(tl < 50 ? "seo.title.warnShort.d" : "seo.title.warnLong.d", { n: tl }), t(tl < 50 ? "seo.title.warnShort.f" : "seo.title.warnLong.f")));
  else out.push(finding("title", "seo", t("seo.check.title"), "fail", 25, 3, t("seo.title.fail.d", { n: tl, title: page.title }), t("seo.title.fail.f")));

  /* Meta description (warn weight 2.5, matching pass/fail branches) */
  const ml = page.metaDesc.length;
  if (!page.metaDesc) out.push(finding("meta", "seo", t("seo.check.meta"), "fail", 0, 2.5, t("seo.meta.none.d"), t("seo.meta.none.f")));
  else if (ml >= 150 && ml <= 160) out.push(finding("meta", "seo", t("seo.check.meta"), "pass", 100, 2.5, t("seo.meta.pass.d", { n: ml }), ""));
  else if (ml >= 120 && ml <= 180) out.push(finding("meta", "seo", t("seo.check.meta"), "warn", 65, 2.5, t("seo.meta.warn.d", { n: ml }), t(ml < 150 ? "seo.meta.warnShort.f" : "seo.meta.warnLong.f")));
  else out.push(finding("meta", "seo", t("seo.check.meta"), "fail", 25, 2.5, t(ml < 120 ? "seo.meta.failThin.d" : "seo.meta.failLong.d", { n: ml }), t("seo.meta.fail.f")));

  /* H1 */
  if (h1s.length === 1) out.push(finding("h1", "seo", t("seo.check.h1"), "pass", 100, 2.5, t("seo.h1.one.d", { text: h1s[0].text }), ""));
  else if (h1s.length === 0) out.push(finding("h1", "seo", t("seo.check.h1"), "fail", 0, 2.5, t("seo.h1.none.d"), t("seo.h1.none.f")));
  else out.push(finding("h1", "seo", t("seo.check.h1"), "warn", 50, 2.5, t("seo.h1.multi.d", { n: h1s.length }), t("seo.h1.multi.f")));

  /* Heading hierarchy */
  if (page.headings.length === 0) {
    out.push(finding("hierarchy", "seo", t("seo.check.hierarchy"), "fail", 0, 2, t("seo.hierarchy.none.d"), t("seo.hierarchy.none.f")));
  } else {
    let skips = 0, prev = 0;
    page.headings.forEach((h) => { if (prev && h.level > prev + 1) skips++; prev = h.level; });
    const h2count = page.headings.filter((h) => h.level === 2).length;
    if (skips === 0 && h2count >= 1) out.push(finding("hierarchy", "seo", t("seo.check.hierarchy"), "pass", 100, 2, t("seo.hierarchy.pass.d", { n: page.headings.length, h2: h2count, s: h2count === 1 ? "" : "s" }), ""));
    else if (skips > 0) out.push(finding("hierarchy", "seo", t("seo.check.hierarchy"), "warn", 55, 2, t("seo.hierarchy.skips.d", { n: skips, s: skips === 1 ? "" : "s" }), t("seo.hierarchy.skips.f")));
    else out.push(finding("hierarchy", "seo", t("seo.check.hierarchy"), "warn", 60, 2, t("seo.hierarchy.noH2.d"), t("seo.hierarchy.noH2.f")));
  }

  /* Word count */
  if (wc >= 800) out.push(finding("words", "seo", t("seo.check.words"), "pass", 100, 2, t("seo.words.pass.d", { n: locNum(wc) }), ""));
  else if (wc >= 400) out.push(finding("words", "seo", t("seo.check.words"), "warn", 65, 2, t("seo.words.warn400.d", { n: locNum(wc) }), t("seo.words.warn400.f")));
  else if (wc >= 150) out.push(finding("words", "seo", t("seo.check.words"), "warn", 40, 2, t("seo.words.warn150.d", { n: locNum(wc) }), t("seo.words.warn150.f")));
  else out.push(finding("words", "seo", t("seo.check.words"), "fail", 10, 2, t("seo.words.fail.d", { n: locNum(wc) }), t("seo.words.fail.f")));

  /* Keyword density + placement */
  if (!kw) {
    out.push(finding("keyword", "seo", t("seo.check.keyword"), "info", 0, 0, t("seo.keyword.none.d"), t("seo.keyword.none.f")));
    ctx.kw = { occurrences: 0, density: null };
  } else {
    const occ = countOccurrences(page.bodyText + " " + page.headings.map((h) => h.text).join(" "), kw);
    const density = wc > 0 ? (occ / wc) * 100 : 0;
    ctx.kw = { occurrences: occ, density };
    const inTitle = countOccurrences(page.title, kw) > 0;
    const inH1 = h1s.some((h) => countOccurrences(h.text, kw) > 0);
    const introPara = page.paragraphs.find((p) => wordCountOf(p) >= 20) || page.paragraphs[0] || "";
    const inIntro = introPara ? countOccurrences(introPara, kw) > 0 : false;
    const placement = [inTitle && t("seo.keyword.placeTitle"), inH1 && t("seo.keyword.placeH1"), inIntro && t("seo.keyword.placeIntro")].filter(Boolean);
    const dTxt = density.toFixed(2) + "%";
    if (occ === 0) out.push(finding("keyword", "seo", t("seo.check.keyword"), "fail", 0, 2.5, t("seo.keyword.zero.d", { kw }), t("seo.keyword.zero.f")));
    else if (density >= 0.5 && density <= 2.5) out.push(finding("keyword", "seo", t("seo.check.keyword"), "pass", 100, 2.5, t("seo.keyword.pass.d", { kw, occ, s: occ === 1 ? "" : "s", density: dTxt, placement: placement.length ? placement.join(", ") : t("seo.keyword.bodyOnly") }), placement.length < 2 ? t("seo.keyword.pass.f") : ""));
    else if (density < 0.5) out.push(finding("keyword", "seo", t("seo.check.keyword"), "warn", 55, 2.5, t("seo.keyword.low.d", { kw, occ, s: occ === 1 ? "" : "s", density: dTxt }), t("seo.keyword.low.f")));
    else if (density <= 3.5) out.push(finding("keyword", "seo", t("seo.check.keyword"), "warn", 55, 2.5, t("seo.keyword.heavy.d", { kw, occ, density: dTxt }), t("seo.keyword.heavy.f")));
    else out.push(finding("keyword", "seo", t("seo.check.keyword"), "fail", 20, 2.5, t("seo.keyword.stuffing.d", { kw, occ, density: dTxt }), t("seo.keyword.stuffing.f")));
  }

  /* Readability */
  const flesch = fleschReadingEase(page.bodyText);
  ctx.flesch = flesch;
  if (flesch === null) out.push(finding("readability", "seo", t("seo.check.readability"), "info", 0, 0, t("seo.readability.none.d"), t("seo.readability.none.f")));
  else if (flesch >= 60) out.push(finding("readability", "seo", t("seo.check.readability"), "pass", 100, 1.5, t("seo.readability.pass.d", { score: flesch.toFixed(1), label: fleschLabel(flesch) }), ""));
  else if (flesch >= 45) out.push(finding("readability", "seo", t("seo.check.readability"), "warn", 60, 1.5, t("seo.readability.warn.d", { score: flesch.toFixed(1), label: fleschLabel(flesch) }), t("seo.readability.warn.f")));
  else out.push(finding("readability", "seo", t("seo.check.readability"), "fail", 25, 1.5, t("seo.readability.fail.d", { score: flesch.toFixed(1), label: fleschLabel(flesch) }), t("seo.readability.fail.f")));

  /* Image alt coverage */
  const img = page.images;
  if (img.total === 0) out.push(finding("alt", "seo", t("seo.check.alt"), "warn", 45, 1.5, t("seo.alt.none.d"), t("seo.alt.none.f")));
  else {
    const pct = Math.round((img.withAlt / img.total) * 100);
    if (pct >= 90) out.push(finding("alt", "seo", t("seo.check.alt"), "pass", 100, 1.5, t("seo.alt.pass.d", { withAlt: img.withAlt, total: img.total, pct }), ""));
    else if (pct >= 50) out.push(finding("alt", "seo", t("seo.check.alt"), "warn", 60, 1.5, t("seo.alt.warn.d", { withAlt: img.withAlt, total: img.total, pct }), t("seo.alt.warn.f")));
    else out.push(finding("alt", "seo", t("seo.check.alt"), "fail", 20, 1.5, t("seo.alt.fail.d", { withAlt: img.withAlt, total: img.total, pct }), t("seo.alt.fail.f")));
  }

  /* Links */
  if (page.links.internal >= 3) out.push(finding("links-in", "seo", t("seo.check.linksIn"), "pass", 100, 1.5, t("seo.linksIn.pass.d", { n: page.links.internal }), ""));
  else if (page.links.internal >= 1) out.push(finding("links-in", "seo", t("seo.check.linksIn"), "warn", 60, 1.5, t("seo.linksIn.warn.d", { n: page.links.internal, s: page.links.internal === 1 ? "" : "s" }), t("seo.linksIn.warn.f")));
  else out.push(finding("links-in", "seo", t("seo.check.linksIn"), "fail", 15, 1.5, t("seo.linksIn.fail.d"), t("seo.linksIn.fail.f")));
  if (page.links.external >= 1) out.push(finding("links-out", "seo", t("seo.check.linksOut"), "pass", 100, 1, t("seo.linksOut.pass.d", { n: page.links.external, s: page.links.external === 1 ? "" : "s" }), ""));
  else out.push(finding("links-out", "seo", t("seo.check.linksOut"), "warn", 45, 1, t("seo.linksOut.warn.d"), t("seo.linksOut.warn.f")));

  /* URL / HTTPS */
  if (!ctx.url) {
    out.push(finding("url", "seo", t("seo.check.url"), "info", 0, 0, t("seo.url.none.d"), t("seo.url.none.f")));
  } else {
    let u = null;
    try { u = new URL(ctx.url); } catch (e) { u = null; }
    if (!u) out.push(finding("url", "seo", t("seo.check.url"), "warn", 40, 1, t("seo.url.invalid.d", { url: ctx.url }), t("seo.url.invalid.f")));
    else {
      const slug = u.pathname.replace(/\/+$/, "");
      const slugWords = slug.split(/[-_/]+/).filter(Boolean);
      const kwInSlug = kw ? slug.toLowerCase().includes(kw.toLowerCase().replace(/\s+/g, "-")) || slug.toLowerCase().includes(kw.toLowerCase().replace(/\s+/g, "")) : false;
      const issues = [];
      if (u.protocol !== "https:") issues.push("not HTTPS");
      if (slug.length > 75) issues.push(t("seo.url.issueLong", { n: slug.length }));
      if (slugWords.length > 8) issues.push(t("seo.url.issueWords"));
      if (/[A-Z]/.test(u.pathname)) issues.push(t("seo.url.issueCaps"));
      if (u.search) issues.push(t("seo.url.issueQuery"));
      if (u.protocol !== "https:") out.push(finding("url", "seo", t("seo.check.url"), "fail", 10, 1.5, t("seo.url.notHttps.d", { protocol: u.protocol }), t("seo.url.notHttps.f")));
      else if (issues.length === 0) out.push(finding("url", "seo", t("seo.check.url"), "pass", 100, 1.5, t("seo.url.pass.d", { slug: slug || "/", kwPart: kw ? (kwInSlug ? t("seo.url.kwIn") : t("seo.url.kwOut")) : "" }), kw && !kwInSlug ? t("seo.url.pass.f") : ""));
      else out.push(finding("url", "seo", t("seo.check.url"), "warn", 60, 1.5, t("seo.url.warn.d", { issues: issues.join("; ") }), t("seo.url.warn.f")));
    }
  }
  return out;
}

function geoChecks(page, ctx) {
  const out = [];
  const wc = wordCountOf(page.bodyText);
  const allText = page.bodyText + " " + page.headings.map((h) => h.text).join(" ") + " " + page.title;

  /* Entity / brand */
  if (ctx.brand) {
    const mentions = countOccurrences(allText, ctx.brand);
    const inTitle = countOccurrences(page.title, ctx.brand) > 0;
    if (mentions >= 3) out.push(finding("entity", "geo", t("seo.check.entity"), "pass", 100, 2.5, t(inTitle ? "seo.entity.passTitle.d" : "seo.entity.pass.d", { brand: ctx.brand, n: mentions }), ""));
    else if (mentions >= 1) out.push(finding("entity", "geo", t("seo.check.entity"), "warn", 55, 2.5, t("seo.entity.warn.d", { brand: ctx.brand, n: mentions, s: mentions === 1 ? "" : "s" }), t("seo.entity.warn.f")));
    else out.push(finding("entity", "geo", t("seo.check.entity"), "fail", 10, 2.5, t("seo.entity.fail.d", { brand: ctx.brand }), t("seo.entity.fail.f")));
  } else {
    const caps = (page.bodyText.match(/\b[A-Z][a-z]{2,}(?:\s+[A-Z][a-z]{2,})+\b/g) || []);
    const freq = {};
    caps.forEach((c) => { freq[c] = (freq[c] || 0) + 1; });
    const top = Object.entries(freq).sort((x, y) => y[1] - x[1])[0];
    if (top && top[1] >= 3) out.push(finding("entity", "geo", t("seo.check.entity"), "warn", 65, 2, t("seo.entity.top.d", { top: top[0], n: top[1] }), t("seo.entity.top.f")));
    else out.push(finding("entity", "geo", t("seo.check.entity"), "warn", 35, 2, t("seo.entity.none.d"), t("seo.entity.none.f")));
  }

  /* Question headings */
  const qHeadings = page.headings.filter((h) => /\?\s*$/.test(h.text) || /^(what|how|why|when|where|which|who|can|does|do|is|are|should)\b/i.test(h.text));
  if (qHeadings.length >= 2) out.push(finding("qhead", "geo", t("seo.check.qhead"), "pass", 100, 2, t("seo.qhead.pass.d", { n: qHeadings.length, example: qHeadings[0].text }), ""));
  else if (qHeadings.length === 1) out.push(finding("qhead", "geo", t("seo.check.qhead"), "warn", 60, 2, t("seo.qhead.warn.d"), t("seo.qhead.warn.f")));
  else out.push(finding("qhead", "geo", t("seo.check.qhead"), "fail", 15, 2, t("seo.qhead.fail.d"), t("seo.qhead.fail.f")));

  /* Answer-first paragraphs */
  if (page.paragraphs.length === 0) {
    out.push(finding("answerfirst", "geo", t("seo.check.answerfirst"), "fail", 10, 2.5, t("seo.answerfirst.none.d"), t("seo.answerfirst.none.f")));
  } else {
    /* Skip bylines / captions: judge the first substantive paragraph (>=20 words). */
    const substantive = page.paragraphs.filter((p) => wordCountOf(p) >= 15);
    const pool = substantive.length ? substantive : page.paragraphs;
    const first = pool.find((p) => wordCountOf(p) >= 20) || pool[0];
    const firstWords = wordCountOf(first);
    const avgWords = Math.round(pool.reduce((s, p) => s + wordCountOf(p), 0) / pool.length);
    const firstOk = firstWords >= 25 && firstWords <= 80;
    if (firstOk && avgWords <= 75) out.push(finding("answerfirst", "geo", t("seo.check.answerfirst"), "pass", 100, 2.5, t("seo.answerfirst.pass.d", { first: firstWords, avg: avgWords }), ""));
    else if (avgWords <= 100) out.push(finding("answerfirst", "geo", t("seo.check.answerfirst"), "warn", 60, 2.5, t("seo.answerfirst.warn.d", { first: firstWords, avg: avgWords }), t("seo.answerfirst.warn.f")));
    else out.push(finding("answerfirst", "geo", t("seo.check.answerfirst"), "fail", 25, 2.5, t("seo.answerfirst.fail.d", { avg: avgWords }), t("seo.answerfirst.fail.f")));
  }

  /* Schema / FAQ */
  if (page.hasFAQSchema && page.hasArticleSchema) out.push(finding("schema", "geo", t("seo.check.schema"), "pass", 100, 2.5, t("seo.schema.both.d"), ""));
  else if (page.hasFAQSchema) out.push(finding("schema", "geo", t("seo.check.schema"), "pass", 85, 2.5, t("seo.schema.faqOnly.d"), t("seo.schema.faqOnly.f")));
  else if (page.hasArticleSchema) out.push(finding("schema", "geo", t("seo.check.schema"), "warn", 60, 2.5, t("seo.schema.articleOnly.d"), t("seo.schema.articleOnly.f")));
  else if (page.hasFAQSection) out.push(finding("schema", "geo", t("seo.check.schema"), "warn", 50, 2.5, t("seo.schema.faqSection.d"), t("seo.schema.faqSection.f")));
  else out.push(finding("schema", "geo", t("seo.check.schema"), "fail", 10, 2.5, t("seo.schema.none.d"), t("seo.schema.none.f")));

  /* Lists & tables */
  if (page.lists >= 1 && page.tables >= 1) out.push(finding("lists", "geo", t("seo.check.lists"), "pass", 100, 1.5, t("seo.lists.both.d", { lists: page.lists, ls: page.lists === 1 ? "" : "s", tables: page.tables, ts: page.tables === 1 ? "" : "s" }), ""));
  else if (page.lists >= 2 || page.tables >= 1) out.push(finding("lists", "geo", t("seo.check.lists"), "warn", 65, 1.5, t("seo.lists.good.d", { lists: page.lists, tables: page.tables }), t("seo.lists.good.f")));
  else if (page.lists === 1) out.push(finding("lists", "geo", t("seo.check.lists"), "warn", 50, 1.5, t("seo.lists.one.d"), t("seo.lists.one.f")));
  else out.push(finding("lists", "geo", t("seo.check.lists"), "fail", 15, 1.5, t("seo.lists.none.d"), t("seo.lists.none.f")));

  /* Author / date */
  const hasAuthor = !!page.author, hasDate = !!page.date;
  if (hasAuthor && hasDate) out.push(finding("trust", "geo", t("seo.check.trust"), "pass", 100, 1.5, t("seo.trust.both.d", { author: page.author, date: page.date }), ""));
  else if (hasAuthor || hasDate) out.push(finding("trust", "geo", t("seo.check.trust"), "warn", 55, 1.5, t("seo.trust.one.d", { authorPart: hasAuthor ? t("seo.trust.authorYes", { author: page.author }) : t("seo.trust.authorNo"), datePart: hasDate ? t("seo.trust.dateYes", { date: page.date }) : t("seo.trust.dateNo") }), t("seo.trust.one.f")));
  else out.push(finding("trust", "geo", t("seo.check.trust"), "fail", 10, 1.5, t("seo.trust.none.d"), t("seo.trust.none.f")));

  /* Citation-worthy stats */
  const stats = page.bodyText.match(/(?:\b\d+(?:[.,]\d+)?\s*(?:%|percent|times|x\b|hours?|minutes?|days?|users?|customers?|₹|\$|€)|\b(?:₹|\$|€)\s?\d[\d,]*(?:\.\d+)?|\b\d{4}\b|\b\d+(?:\.\d+)?\s*(?:lakh|crore|million|billion)\b)/gi) || [];
  if (stats.length >= 3) out.push(finding("stats", "geo", t("seo.check.stats"), "pass", 100, 1.5, t("seo.stats.pass.d", { n: stats.length, examples: stats.slice(0, 3).join(", ") }), ""));
  else if (stats.length >= 1) out.push(finding("stats", "geo", t("seo.check.stats"), "warn", 55, 1.5, t("seo.stats.warn.d", { n: stats.length, s: stats.length === 1 ? "" : "s" }), t("seo.stats.warn.f")));
  else out.push(finding("stats", "geo", t("seo.check.stats"), "fail", 15, 1.5, t("seo.stats.fail.d"), t("seo.stats.fail.f")));

  /* Semantic landmarks */
  const sem = page.semantic;
  const semCount = ["header", "main", "article", "section", "nav", "footer", "aside"].filter((x) => sem[x]).length;
  const semList = ["header", "main", "article", "section", "nav", "footer", "aside"].filter((x) => sem[x]);
  if (page.source === "manual" && semCount === 0) out.push(finding("semantic", "geo", t("seo.check.semantic"), "info", 0, 0, t("seo.semantic.manual.d"), t("seo.semantic.manual.f")));
  else if (sem.main && (sem.article || sem.section) && semCount >= 4) out.push(finding("semantic", "geo", t("seo.check.semantic"), "pass", 100, 1.5, t("seo.semantic.pass.d", { n: semCount, list: semList.join(", ") }), ""));
  else if (semCount >= 2) out.push(finding("semantic", "geo", t("seo.check.semantic"), "warn", 55, 1.5, t("seo.semantic.warn.d", { n: semCount, list: semList.join(", ") || t("seo.semantic.noneList") }), t("seo.semantic.warn.f")));
  else out.push(finding("semantic", "geo", t("seo.check.semantic"), "fail", 15, 1.5, t("seo.semantic.fail.d"), t("seo.semantic.fail.f")));

  /* Definitions */
  const defs = page.bodyText.match(/\b[A-Z][a-zA-Z ]{2,40}?\s+is\s+(?:a|an|the)\s+[a-z]/g) || [];
  if (defs.length >= 2) out.push(finding("definitions", "geo", t("seo.check.definitions"), "pass", 100, 1, t("seo.definitions.pass.d", { n: defs.length }), ""));
  else if (defs.length === 1) out.push(finding("definitions", "geo", t("seo.check.definitions"), "warn", 60, 1, t("seo.definitions.warn.d"), t("seo.definitions.warn.f")));
  else out.push(finding("definitions", "geo", t("seo.check.definitions"), "warn", 35, 1, t("seo.definitions.none.d"), t("seo.definitions.none.f")));

  /* Summary / TL;DR */
  const hasSummary = page.headings.some((h) => /tl;?dr|summary|key takeaways|in short|bottom line|quick answer/i.test(h.text)) || /\b(tl;?dr|key takeaways|in short)\b/i.test(page.bodyText);
  if (hasSummary) out.push(finding("summary", "geo", t("seo.check.summary"), "pass", 100, 1, t("seo.summary.pass.d"), ""));
  else out.push(finding("summary", "geo", t("seo.check.summary"), "warn", 40, 1, t("seo.summary.warn.d"), t("seo.summary.warn.f")));

  ctx.wordCount = wc;
  ctx.statsCount = stats.length;
  ctx.questionHeadings = qHeadings.length;
  return out;
}

function categoryScore(findings) {
  let num = 0, den = 0;
  findings.forEach((f) => { if (f.weight > 0) { num += f.score * f.weight; den += f.weight; } });
  return den > 0 ? Math.round(num / den) : 0;
}
function verdictFor(score) {
  if (score >= 85) return t("seo.verdict.excellent");
  if (score >= 70) return t("seo.verdict.strong");
  if (score >= 50) return t("seo.verdict.fair");
  if (score >= 30) return t("seo.verdict.weak");
  return t("seo.verdict.critical");
}

/* ---------- rendering ---------- */
let lastReport = null;
const RING_C = 326.7;

function setRing(id, score) {
  const el = $(id);
  if (!el) return;
  el.style.strokeDashoffset = String(RING_C - (clamp(safeNum(score), 0, 100) / 100) * RING_C);
}
function renderFindings(listEl, findings) {
  const icons = { pass: "✓", warn: "!", fail: "✕", info: "i" };
  const labels = { pass: t("seo.status.pass"), warn: t("seo.status.warn"), fail: t("seo.status.fail"), info: t("seo.status.info") };
  listEl.innerHTML = findings.map((f) => `
    <li class="finding ${f.status}">
      <span class="finding-icon" aria-hidden="true">${icons[f.status]}</span>
      <div class="finding-body">
        <span class="finding-title">${esc(f.title)} <span class="status-pill">${labels[f.status]}</span></span>
        <p class="finding-detail">${esc(f.detail)}</p>
        ${f.fix ? `<p class="finding-fix"><strong>${esc(t("seo.fixLabel"))}</strong> ${esc(f.fix)}</p>` : ""}
      </div>
    </li>`).join("");
}
function countSummary(findings) {
  const c = { pass: 0, warn: 0, fail: 0, info: 0 };
  findings.forEach((f) => { c[f.status]++; });
  return t("seo.countSummary", { pass: c.pass, warn: c.warn, fail: c.fail }) + (c.info ? t("seo.countInfo", { info: c.info }) : "");
}

function runAudit() {
  const msg = $("#form-msg");
  msg.textContent = ""; msg.className = "form-msg";
  const activeTab = $(".tab.is-active").dataset.tab;
  let page;
  if (activeTab === "manual") page = parseManualInput();
  else page = parsePastedInput($("#html-input").value);

  const hasContent = norm(page.bodyText).length > 0 || page.title || page.headings.length > 0 || page.metaDesc;
  if (!hasContent) {
    msg.textContent = activeTab === "manual" ? t("seo.msg.emptyManual") : t("seo.msg.emptyPaste");
    $("#results-empty").scrollIntoView({ behavior: "smooth", block: "nearest" });
    return;
  }

  const ctx = {
    keyword: norm($("#keyword").value),
    brand: norm($("#brand").value),
    url: norm($("#page-url").value) || (activeTab === "fetch" ? norm($("#fetch-url").value) : ""),
    kw: { occurrences: 0, density: null }, flesch: null, wordCount: 0
  };
  const seo = seoChecks(page, ctx);
  const geo = geoChecks(page, ctx);
  const seoScore = categoryScore(seo);
  const geoScore = categoryScore(geo);
  const overall = Math.round(seoScore * 0.55 + geoScore * 0.45);
  const wc = wordCountOf(page.bodyText);
  const readingMins = Math.max(1, Math.round(wc / 200));

  lastReport = { page, ctx, seo, geo, seoScore, geoScore, overall, wc, readingMins, date: new Date() };
  renderResults();
  if (window.innerWidth < 1021) $("#results-body").scrollIntoView({ behavior: "smooth", block: "start" });
}

/* Recompute localized findings from the stored page after a language switch.
   Inputs, tab and scores are untouched — only display strings change. */
function refreshLocalizedResults() {
  if (!lastReport) return;
  const ctx = {
    keyword: lastReport.ctx.keyword, brand: lastReport.ctx.brand, url: lastReport.ctx.url,
    kw: { occurrences: 0, density: null }, flesch: null, wordCount: 0
  };
  const seo = seoChecks(lastReport.page, ctx);
  const geo = geoChecks(lastReport.page, ctx);
  const seoScore = categoryScore(seo);
  const geoScore = categoryScore(geo);
  lastReport = {
    page: lastReport.page, ctx, seo, geo, seoScore, geoScore,
    overall: Math.round(seoScore * 0.55 + geoScore * 0.45),
    wc: lastReport.wc, readingMins: lastReport.readingMins, date: lastReport.date
  };
  renderResults();
}

function renderResults() {
  const r = lastReport;
  if (!r) return;
  const page = r.page, ctx = r.ctx, seo = r.seo, geo = r.geo;
  const seoScore = r.seoScore, geoScore = r.geoScore, overall = r.overall, wc = r.wc, readingMins = r.readingMins;
  const msg = $("#form-msg");

  $("#results-empty").hidden = true;
  $("#results-body").hidden = false;
  $("#export-actions").hidden = false;

  $("#score-overall").textContent = overall;
  $("#score-seo").textContent = seoScore;
  $("#score-geo").textContent = geoScore;
  $("#verdict-overall").textContent = verdictFor(overall);
  requestAnimationFrame(() => { setRing("#ring-overall", overall); setRing("#ring-seo", seoScore); setRing("#ring-geo", geoScore); });

  /* keyword meter */
  const kwFill = $("#kw-fill"), kwValue = $("#kw-value"), kwNote = $("#kw-note");
  if (!ctx.keyword || ctx.kw.density === null) {
    kwFill.style.width = "0%"; kwFill.classList.remove("over");
    kwValue.textContent = "—";
    kwNote.textContent = t("seo.kwNote.none");
  } else {
    const d = ctx.kw.density;
    kwFill.style.width = clamp((d / 5) * 100, 0, 100) + "%";
    kwFill.classList.toggle("over", d > 2.5);
    kwValue.textContent = d.toFixed(2) + "%";
    kwNote.textContent = t("seo.kwNote.value", { kw: ctx.keyword, occ: ctx.kw.occurrences, wc: locNum(wc) });
  }

  /* readability meter */
  const readFill = $("#read-fill"), readValue = $("#read-value"), readNote = $("#read-note");
  if (ctx.flesch === null) {
    readFill.style.width = "0%"; readValue.textContent = "—";
    readNote.textContent = t("seo.readNote.none");
  } else {
    readFill.style.width = clamp(ctx.flesch, 0, 100) + "%";
    readValue.textContent = ctx.flesch.toFixed(1);
    readNote.textContent = t("seo.readNote.value", { label: fleschLabel(ctx.flesch) });
  }

  /* stats */
  const imgPct = page.images.total ? Math.round((page.images.withAlt / page.images.total) * 100) + "%" : t("seo.stat.dash");
  const stats = [
    [t("seo.stat.words"), locNum(wc), t("seo.stat.readMins", { mins: readingMins })],
    [t("seo.stat.titleLen"), page.title ? t("seo.stat.chars", { n: page.title.length }) : t("seo.stat.dash"), t("seo.stat.idealTitle")],
    [t("seo.stat.metaLen"), page.metaDesc ? t("seo.stat.chars", { n: page.metaDesc.length }) : t("seo.stat.dash"), t("seo.stat.idealMeta")],
    [t("seo.stat.headings"), page.headings.length, t("seo.stat.h1count", { n: page.headings.filter((h) => h.level === 1).length })],
    [t("seo.stat.qHeadings"), ctx.questionHeadings != null ? ctx.questionHeadings : 0, t("seo.stat.geoSignal")],
    [t("seo.stat.altCov"), imgPct, t("seo.stat.images", { withAlt: page.images.withAlt, total: page.images.total })],
    [t("seo.stat.links"), page.links.total, t("seo.stat.linksSub", { internal: page.links.internal, external: page.links.external })],
    [t("seo.stat.listsTables"), `${page.lists} / ${page.tables}`, t("seo.stat.extractable")],
    [t("seo.stat.statsCited"), ctx.statsCount != null ? ctx.statsCount : 0, t("seo.stat.figures")],
    [t("seo.stat.schema"), page.hasFAQSchema && page.hasArticleSchema ? t("seo.stat.schemaBoth") : page.hasFAQSchema ? t("seo.stat.schemaFaq") : page.hasArticleSchema ? t("seo.stat.schemaArticle") : t("seo.stat.schemaNone"), t("seo.stat.jsonLd")],
    [t("seo.stat.kwHits"), ctx.keyword ? ctx.kw.occurrences : t("seo.stat.dash"), ctx.keyword ? t("seo.stat.kwQuoted", { kw: ctx.keyword }) : t("seo.stat.noKw")],
    [t("seo.stat.source"), page.source === "manual" ? t("seo.stat.manual") : t("seo.stat.pasted"), ctx.url ? t("seo.stat.urlChecked") : t("seo.stat.noUrl")]
  ];
  $("#stats-grid").innerHTML = stats.map(([k, v, s]) => `<div class="stat"><dt>${esc(k)}</dt><dd>${esc(String(v))} <small>${esc(s)}</small></dd></div>`).join("");

  /* priority fixes: fails first (heaviest weight), then warns */
  const all = seo.concat(geo).filter((f) => f.fix && (f.status === "fail" || f.status === "warn"));
  const priority = all.slice().sort((x, y) => {
    const rank = (f) => (f.status === "fail" ? 0 : 1);
    return rank(x) - rank(y) || y.weight - x.weight;
  }).slice(0, 5);
  const pBox = $("#priority-box");
  if (priority.length) {
    pBox.hidden = false;
    $("#priority-list").innerHTML = priority.map((f) => `<li><strong>${esc(f.title)}:</strong> ${esc(f.fix)}</li>`).join("");
  } else pBox.hidden = true;

  renderFindings($("#seo-findings"), seo);
  renderFindings($("#geo-findings"), geo);
  $("#seo-count").textContent = "— " + countSummary(seo);
  $("#geo-count").textContent = "— " + countSummary(geo);

  msg.textContent = t("seo.msg.complete", { overall, seo: seoScore, geo: geoScore, tail: priority.length ? t("seo.msg.tailFixes") : t("seo.msg.tailNone") });
  msg.className = "form-msg ok";
}

/* ---------- export ---------- */
function reportText(markdown) {
  if (!lastReport) return "";
  const r = lastReport;
  const H = (txt, lvl) => markdown ? "#".repeat(lvl) + " " + txt : txt.toUpperCase();
  const lines = [];
  lines.push(H(t("seo.report.title"), 1));
  lines.push(t("seo.report.generated", { date: r.date.toLocaleString(isJa() ? "ja-JP" : undefined) }));
  if (r.ctx.url) lines.push(t("seo.report.pageUrl", { url: r.ctx.url }));
  if (r.page.title) lines.push(t("seo.report.pageTitle", { title: r.page.title }));
  if (r.ctx.keyword) lines.push(t("seo.report.keyword", { kw: r.ctx.keyword, occ: r.ctx.kw.occurrences, density: r.ctx.kw.density !== null ? r.ctx.kw.density.toFixed(2) + "%" : t("seo.stat.dash") }));
  if (r.ctx.brand) lines.push(t("seo.report.brand", { brand: r.ctx.brand }));
  lines.push("");
  lines.push(H(t("seo.report.scores"), 2));
  lines.push(t("seo.report.overall", { score: r.overall, verdict: verdictFor(r.overall) }));
  lines.push(t("seo.report.seoLine", { score: r.seoScore }));
  lines.push(t("seo.report.geoLine", { score: r.geoScore }));
  lines.push(t("seo.report.wordsLine", { wc: locNum(r.wc), mins: r.readingMins, flesch: r.ctx.flesch === null ? t("seo.report.na") : t("seo.report.fleschVal", { score: r.ctx.flesch.toFixed(1), label: fleschLabel(r.ctx.flesch) }) }));
  lines.push("");
  const dump = (title, findings) => {
    lines.push(H(title, 2));
    findings.forEach((f) => {
      const mark = f.status === "pass" ? t("seo.report.markPass") : f.status === "warn" ? t("seo.report.markImprove") : f.status === "fail" ? t("seo.report.markFail") : t("seo.report.markInfo");
      lines.push(markdown ? `- **[${mark}] ${f.title}** — ${f.detail}` : `- [${mark}] ${f.title} — ${f.detail}`);
      if (f.fix) lines.push(t("seo.report.fixLine", { fix: f.fix }));
    });
    lines.push("");
  };
  dump(t("seo.report.seoFindings"), r.seo);
  dump(t("seo.report.geoFindings"), r.geo);
  lines.push(H(t("seo.report.methodH"), 2));
  lines.push(t("seo.report.method"));
  return lines.join("\n");
}
function download(filename, text, type) {
  const blob = new Blob([text], { type: type || "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = filename;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 800);
}

/* ---------- UI wiring ---------- */
function switchTab(name) {
  $$(".tab").forEach((t) => {
    const active = t.dataset.tab === name;
    t.classList.toggle("is-active", active);
    t.setAttribute("aria-selected", active ? "true" : "false");
  });
  $$(".tab-panel").forEach((p) => {
    const active = p.id === "panel-" + name;
    p.classList.toggle("is-active", active);
    p.hidden = !active;
  });
}
function loadSample(autoRun) {
  switchTab("paste");
  $("#html-input").value = SAMPLE_HTML;
  $("#keyword").value = SAMPLE.keyword;
  $("#brand").value = SAMPLE.brand;
  $("#page-url").value = SAMPLE.url;
  updateCounts();
  $("#form-msg").textContent = t("seo.sampleMsg");
  $("#form-msg").className = "form-msg ok";
  if (autoRun) runAudit();
}
function clearAll() {
  ["#html-input", "#m-title", "#m-meta", "#m-headings", "#m-body", "#keyword", "#brand", "#page-url", "#fetch-url", "#m-images-total", "#m-images-alt", "#m-links-in", "#m-links-out", "#m-author", "#m-date"].forEach((id) => { $(id).value = ""; });
  ["#m-has-lists", "#m-has-tables", "#m-has-faq", "#m-has-article-schema", "#m-has-semantic"].forEach((id) => { $(id).checked = false; });
  $("#fetch-status").textContent = "";
  $("#form-msg").textContent = ""; $("#form-msg").className = "form-msg";
  lastReport = null;
  $("#results-body").hidden = true;
  $("#export-actions").hidden = true;
  $("#results-empty").hidden = false;
  setRing("#ring-overall", 0); setRing("#ring-seo", 0); setRing("#ring-geo", 0);
  updateCounts();
  $("#html-input").focus();
}
function updateCounts() {
  const htmlLen = $("#html-input").value.length;
  $("#html-count").textContent = t("seo.characters", { n: locNum(htmlLen) });
  const titleLen = $("#m-title").value.length;
  const tc = $("#m-title-count");
  tc.textContent = titleLen + " / 50–60"; tc.className = "char-count " + (titleLen >= 50 && titleLen <= 60 ? "good" : titleLen >= 30 && titleLen <= 70 ? "ok" : "");
  const m = $("#m-meta").value.length;
  const mc = $("#m-meta-count");
  mc.textContent = m + " / 150–160"; mc.className = "char-count " + (m >= 150 && m <= 160 ? "good" : m >= 120 && m <= 180 ? "ok" : "");
}

async function fetchUrl() {
  const status = $("#fetch-status");
  const url = norm($("#fetch-url").value);
  status.className = "fetch-status";
  if (!url) { status.textContent = t("seo.fetch.empty"); status.className = "fetch-status err"; return; }
  let parsed;
  try { parsed = new URL(url); } catch (e) { status.textContent = t("seo.fetch.badUrl"); status.className = "fetch-status err"; return; }
  status.textContent = t("seo.fetch.fetching", { host: parsed.hostname });
  try {
    const res = await fetch(parsed.href, { credentials: "omit" });
    if (!res.ok) throw new Error("HTTP " + res.status);
    const html = await res.text();
    switchTab("paste");
    $("#html-input").value = html;
    $("#page-url").value = parsed.href;
    updateCounts();
    status.textContent = t("seo.fetch.fetched", { n: locNum(html.length) });
    status.className = "fetch-status ok";
    runAudit();
  } catch (err) {
    status.textContent = t("seo.fetch.blocked", { err: err && err.message ? err.message : t("seo.fetch.netErr") });
    status.className = "fetch-status err";
  }
}

document.addEventListener("DOMContentLoaded", () => {
  $$(".tab").forEach((t) => t.addEventListener("click", () => switchTab(t.dataset.tab)));
  $$(".tab").forEach((t, i, arr) => t.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = arr[(i + (e.key === "ArrowRight" ? 1 : -1) + arr.length) % arr.length];
    next.focus(); switchTab(next.dataset.tab);
  }));
  $("#audit-form").addEventListener("submit", (e) => { e.preventDefault(); runAudit(); });
  $$("[data-load-sample]").forEach((b) => b.addEventListener("click", () => loadSample(true)));
  $("#clear-btn").addEventListener("click", clearAll);
  $("#fetch-btn").addEventListener("click", fetchUrl);
  $("#fetch-url").addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); fetchUrl(); } });
  ["#html-input", "#m-title", "#m-meta"].forEach((id) => $(id).addEventListener("input", updateCounts));
  $("#download-md").addEventListener("click", () => { if (lastReport) download("seo-geo-audit-report.md", reportText(true), "text/markdown;charset=utf-8"); });
  $("#download-txt").addEventListener("click", () => { if (lastReport) download("seo-geo-audit-report.txt", reportText(false)); });
  $("#copy-summary").addEventListener("click", async (e) => {
    if (!lastReport) return;
    const r = lastReport;
    const summary = t("seo.summary", {
      overall: r.overall, seo: r.seoScore, geo: r.geoScore, verdict: verdictFor(r.overall),
      wc: locNum(r.wc), flesch: r.ctx.flesch === null ? t("seo.report.na") : r.ctx.flesch.toFixed(1),
      kw: r.ctx.keyword || t("seo.stat.dash"), occ: r.ctx.kw.occurrences,
      density: r.ctx.kw.density !== null ? t("seo.summaryDensity", { density: r.ctx.kw.density.toFixed(2) }) : ""
    });
    try { await navigator.clipboard.writeText(summary); e.target.textContent = t("seo.copied"); }
    catch (err) { e.target.textContent = t("seo.copyFailed"); }
    setTimeout(() => { e.target.textContent = t("seo.copySummary"); }, 2200);
  });
  updateCounts();
  /* Language switch: refresh counts + localized results without touching
     inputs, tab state or scores. */
  document.addEventListener("atlas:langchange", () => {
    updateCounts();
    refreshLocalizedResults();
  });
});

/* Exposed for quick console testing / portfolio reviewers. */
window.SeoGeoAudit = { fleschReadingEase, countSyllables, countOccurrences, wordCountOf, parsePastedInput, seoChecks, geoChecks, categoryScore, SAMPLE_HTML };
