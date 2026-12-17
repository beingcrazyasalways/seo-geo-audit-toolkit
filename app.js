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
  if (score === null) return "Not enough text";
  if (score >= 90) return "Very easy (grade 5)";
  if (score >= 80) return "Easy (grade 6)";
  if (score >= 70) return "Fairly easy (grade 7)";
  if (score >= 60) return "Standard (grades 8–9)";
  if (score >= 50) return "Fairly difficult (grade 10)";
  if (score >= 30) return "Difficult (college)";
  return "Very difficult (graduate+)";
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
  if (!page.title) out.push(finding("title", "seo", "Title tag", "fail", 0, 3, "No title found. The title is the strongest on-page ranking and click signal.", "Add a descriptive <title> of 50–60 characters with your target keyword near the front."));
  else if (tl >= 50 && tl <= 60) out.push(finding("title", "seo", "Title tag", "pass", 100, 3, `Title is ${tl} characters — inside the ideal 50–60 range: “${page.title}”`, ""));
  else if (tl >= 30 && tl <= 70) out.push(finding("title", "seo", "Title tag", "warn", 65, 3, `Title is ${tl} characters. Ideal is 50–60; ${tl < 50 ? "a little more specificity would help" : "it may be truncated in search results"}.`, tl < 50 ? "Expand the title toward 50–60 characters with a benefit or qualifier (year, audience, location)." : "Trim the title to 50–60 characters so it displays in full."));
  else out.push(finding("title", "seo", "Title tag", "fail", 25, 3, `Title is ${tl} characters — far from the 50–60 sweet spot: “${page.title}”`, "Rewrite the title to 50–60 characters, keyword first, written for a human click."));

  /* Meta description */
  const ml = page.metaDesc.length;
  if (!page.metaDesc) out.push(finding("meta", "seo", "Meta description", "fail", 0, 2.5, "No meta description found. Search engines will improvise one, and AI engines lose a clean summary to quote.", "Write a 150–160 character meta description that summarises the answer and earns the click."));
  else if (ml >= 150 && ml <= 160) out.push(finding("meta", "seo", "Meta description", "pass", 100, 2.5, `Meta description is ${ml} characters — inside the ideal 150–160 range.`, ""));
  else if (ml >= 120 && ml <= 180) out.push(finding("meta", "seo", "Meta description", "warn", 65, `Meta description is ${ml} characters. Ideal is 150–160.`, ml < 150 ? "Add a benefit, proof point or call to action to reach 150–160 characters." : "Trim to 150–160 characters to avoid truncation in results."));
  else out.push(finding("meta", "seo", "Meta description", "fail", 25, 2.5, `Meta description is ${ml} characters — ${ml < 120 ? "too thin to sell the click" : "long enough to be cut off"}.`, "Rewrite to 150–160 characters: answer + differentiator + soft call to action."));

  /* H1 */
  if (h1s.length === 1) out.push(finding("h1", "seo", "H1 heading", "pass", 100, 2.5, `Exactly one H1: “${h1s[0].text}”`, ""));
  else if (h1s.length === 0) out.push(finding("h1", "seo", "H1 heading", "fail", 0, 2.5, "No H1 found. The H1 tells engines and readers what the page is about.", "Add one clear H1 that matches the page's main topic and search intent."));
  else out.push(finding("h1", "seo", "H1 heading", "warn", 50, 2.5, `${h1s.length} H1 headings found. Multiple H1s dilute the page's main topic.`, "Keep one H1 for the page title; demote the rest to H2."));

  /* Heading hierarchy */
  if (page.headings.length === 0) {
    out.push(finding("hierarchy", "seo", "Heading hierarchy", "fail", 0, 2, "No headings found. Headings structure the page for readers, crawlers and AI extractors.", "Add an H1, then H2 sections (and H3 sub-points) that outline the page like a table of contents."));
  } else {
    let skips = 0, prev = 0;
    page.headings.forEach((h) => { if (prev && h.level > prev + 1) skips++; prev = h.level; });
    const h2count = page.headings.filter((h) => h.level === 2).length;
    if (skips === 0 && h2count >= 1) out.push(finding("hierarchy", "seo", "Heading hierarchy", "pass", 100, 2, `${page.headings.length} headings in clean order (H1 → H2 → H3), including ${h2count} H2 section${h2count === 1 ? "" : "s"}.`, ""));
    else if (skips > 0) out.push(finding("hierarchy", "seo", "Heading hierarchy", "warn", 55, 2, `Heading levels skip ${skips} time${skips === 1 ? "" : "s"} (e.g. H2 jumping to H4), which muddles the outline.`, "Nest headings in order: never jump from H2 to H4 without an H3 in between."));
    else out.push(finding("hierarchy", "seo", "Heading hierarchy", "warn", 60, 2, "Headings exist but there are no H2 sections to break the page into scannable topics.", "Add H2 headings for each major section so readers and AI engines can navigate the page."));
  }

  /* Word count */
  if (wc >= 800) out.push(finding("words", "seo", "Content depth (word count)", "pass", 100, 2, `${wc.toLocaleString()} words — substantial depth for a topical page.`, ""));
  else if (wc >= 400) out.push(finding("words", "seo", "Content depth (word count)", "warn", 65, 2, `${wc.toLocaleString()} words. Competitive informational pages often run 800+ words.`, "Expand thin sections: answer follow-up questions, add examples, comparisons or a short FAQ."));
  else if (wc >= 150) out.push(finding("words", "seo", "Content depth (word count)", "warn", 40, 2, `Only ${wc.toLocaleString()} words — likely too thin to satisfy search intent fully.`, "Grow the page toward 800+ words of genuinely useful content (or accept this is a landing page, where brevity is fine)."));
  else out.push(finding("words", "seo", "Content depth (word count)", "fail", 10, 2, `Only ${wc.toLocaleString()} words of body text detected.`, "Add substantive copy that fully answers the visitor's question before expecting rankings."));

  /* Keyword density + placement */
  if (!kw) {
    out.push(finding("keyword", "seo", "Keyword density", "info", 0, 0, "No target keyword entered, so density was not scored.", "Enter a target keyword above and re-run to measure density and placement."));
    ctx.kw = { occurrences: 0, density: null };
  } else {
    const occ = countOccurrences(page.bodyText + " " + page.headings.map((h) => h.text).join(" "), kw);
    const density = wc > 0 ? (occ / wc) * 100 : 0;
    ctx.kw = { occurrences: occ, density };
    const inTitle = countOccurrences(page.title, kw) > 0;
    const inH1 = h1s.some((h) => countOccurrences(h.text, kw) > 0);
    const introPara = page.paragraphs.find((p) => wordCountOf(p) >= 20) || page.paragraphs[0] || "";
    const inIntro = introPara ? countOccurrences(introPara, kw) > 0 : false;
    const placement = [inTitle && "title", inH1 && "H1", inIntro && "opening paragraph"].filter(Boolean);
    const dTxt = density.toFixed(2) + "%";
    if (occ === 0) out.push(finding("keyword", "seo", "Keyword density", "fail", 0, 2.5, `“${kw}” never appears in the content (0 occurrences, 0.00% density).`, "Use the keyword naturally in the title, H1, opening paragraph and a few section headings."));
    else if (density >= 0.5 && density <= 2.5) out.push(finding("keyword", "seo", "Keyword density", "pass", 100, 2.5, `“${kw}” appears ${occ} time${occ === 1 ? "" : "s"} (${dTxt} density) — inside the healthy 0.5–2.5% range. Placement: ${placement.length ? placement.join(", ") : "body only"}.`, placement.length < 2 ? "Also place the keyword in the title or H1 for a stronger relevance signal." : ""));
    else if (density < 0.5) out.push(finding("keyword", "seo", "Keyword density", "warn", 55, 2.5, `“${kw}” appears ${occ} time${occ === 1 ? "" : "s"} (${dTxt} density) — a weak relevance signal.`, "Use the keyword (and natural variants) a few more times, especially in headings and the intro."));
    else if (density <= 3.5) out.push(finding("keyword", "seo", "Keyword density", "warn", 55, 2.5, `“${kw}” appears ${occ} times (${dTxt} density) — slightly heavy; it may read as stuffed.`, "Trim a few repetitions and swap in synonyms or pronouns for natural flow."));
    else out.push(finding("keyword", "seo", "Keyword density", "fail", 20, 2.5, `“${kw}” appears ${occ} times (${dTxt} density) — keyword stuffing territory.`, "Cut repetitions back toward 0.5–2.5% and write for the reader first."));
  }

  /* Readability */
  const flesch = fleschReadingEase(page.bodyText);
  ctx.flesch = flesch;
  if (flesch === null) out.push(finding("readability", "seo", "Readability (Flesch)", "info", 0, 0, "Not enough body text (20+ words needed) to compute a reliable Flesch score.", "Add more body copy, then re-run."));
  else if (flesch >= 60) out.push(finding("readability", "seo", "Readability (Flesch)", "pass", 100, 1.5, `Flesch Reading Ease ${flesch.toFixed(1)} — ${fleschLabel(flesch)}. Accessible to most readers.`, ""));
  else if (flesch >= 45) out.push(finding("readability", "seo", "Readability (Flesch)", "warn", 60, 1.5, `Flesch Reading Ease ${flesch.toFixed(1)} — ${fleschLabel(flesch)}. Denser than ideal for a general audience.`, "Shorten sentences, prefer plain words, and break long paragraphs into 2–3 sentence chunks."));
  else out.push(finding("readability", "seo", "Readability (Flesch)", "fail", 25, 1.5, `Flesch Reading Ease ${flesch.toFixed(1)} — ${fleschLabel(flesch)}. Many readers will struggle or bounce.`, "Simplify: shorter sentences, everyday vocabulary, more lists and subheadings."));

  /* Image alt coverage */
  const img = page.images;
  if (img.total === 0) out.push(finding("alt", "seo", "Image alt text", "warn", 45, 1.5, "No images found. Images aid engagement and image search, but are not mandatory on every page.", "Add at least one relevant image with descriptive alt text (or ignore this for text-only pages)."));
  else {
    const pct = Math.round((img.withAlt / img.total) * 100);
    if (pct >= 90) out.push(finding("alt", "seo", "Image alt text", "pass", 100, 1.5, `${img.withAlt} of ${img.total} images have alt text (${pct}% coverage).`, ""));
    else if (pct >= 50) out.push(finding("alt", "seo", "Image alt text", "warn", 60, 1.5, `${img.withAlt} of ${img.total} images have alt text (${pct}% coverage). Missing alt hurts accessibility and image SEO.`, "Write short, descriptive alt text for every meaningful image; leave decorative ones empty (alt=\"\")."));
    else out.push(finding("alt", "seo", "Image alt text", "fail", 20, 1.5, `Only ${img.withAlt} of ${img.total} images have alt text (${pct}% coverage).`, "Add descriptive alt text to all content images — screen-reader users and search engines both depend on it."));
  }

  /* Links */
  if (page.links.internal >= 3) out.push(finding("links-in", "seo", "Internal links", "pass", 100, 1.5, `${page.links.internal} internal links help crawlers and readers discover related pages.`, ""));
  else if (page.links.internal >= 1) out.push(finding("links-in", "seo", "Internal links", "warn", 60, 1.5, `Only ${page.links.internal} internal link${page.links.internal === 1 ? "" : "s"} found.`, "Link to 3–5 relevant pages on your own site with descriptive anchor text."));
  else out.push(finding("links-in", "seo", "Internal links", "fail", 15, 1.5, "No internal links found. Orphan pages are hard for crawlers and readers to reach.", "Add internal links to related guides, product pages or next steps."));
  if (page.links.external >= 1) out.push(finding("links-out", "seo", "External links", "pass", 100, 1, `${page.links.external} external link${page.links.external === 1 ? "" : "s"} — citing sources supports trust.`, ""));
  else out.push(finding("links-out", "seo", "External links", "warn", 45, 1, "No external links. Linking to credible sources signals well-researched content.", "Cite 1–3 authoritative external sources where you make factual claims."));

  /* URL / HTTPS */
  if (!ctx.url) {
    out.push(finding("url", "seo", "URL & HTTPS", "info", 0, 0, "No page URL provided, so HTTPS and slug checks were skipped.", "Add the page URL above to check HTTPS, slug length and keyword-in-URL."));
  } else {
    let u = null;
    try { u = new URL(ctx.url); } catch (e) { u = null; }
    if (!u) out.push(finding("url", "seo", "URL & HTTPS", "warn", 40, 1, `“${ctx.url}” does not look like a valid URL.`, "Enter the full URL including https:// and re-run."));
    else {
      const slug = u.pathname.replace(/\/+$/, "");
      const slugWords = slug.split(/[-_/]+/).filter(Boolean);
      const kwInSlug = kw ? slug.toLowerCase().includes(kw.toLowerCase().replace(/\s+/g, "-")) || slug.toLowerCase().includes(kw.toLowerCase().replace(/\s+/g, "")) : false;
      const issues = [];
      if (u.protocol !== "https:") issues.push("not HTTPS");
      if (slug.length > 75) issues.push("slug is long (" + slug.length + " chars)");
      if (slugWords.length > 8) issues.push("slug has many words");
      if (/[A-Z]/.test(u.pathname)) issues.push("slug contains capitals");
      if (u.search) issues.push("URL carries query parameters");
      if (u.protocol !== "https:") out.push(finding("url", "seo", "URL & HTTPS", "fail", 10, 1.5, `URL uses ${u.protocol}// — browsers flag non-HTTPS pages and rankings suffer.`, "Serve the page over HTTPS with a valid certificate and redirect HTTP to HTTPS."));
      else if (issues.length === 0) out.push(finding("url", "seo", "URL & HTTPS", "pass", 100, 1.5, `HTTPS with a clean slug (“${slug || "/"}”).${kw ? (kwInSlug ? " Target keyword is in the URL." : " Target keyword is not in the slug (minor).") : ""}`, kw && !kwInSlug ? "Consider including the keyword in the slug for new pages — do not change live URLs without redirects." : ""));
      else out.push(finding("url", "seo", "URL & HTTPS", "warn", 60, 1.5, `HTTPS is on, but: ${issues.join("; ")}.`, "Keep slugs short, lowercase and hyphenated, e.g. /best-crm-software-india."));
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
    if (mentions >= 3) out.push(finding("entity", "geo", "Entity / brand clarity", "pass", 100, 2.5, `“${ctx.brand}” is mentioned ${mentions} times${inTitle ? ", including the title" : ""}. AI engines can attribute claims to a clear entity.`, ""));
    else if (mentions >= 1) out.push(finding("entity", "geo", "Entity / brand clarity", "warn", 55, 2.5, `“${ctx.brand}” appears only ${mentions} time${mentions === 1 ? "" : "s"}. Weak entity signal for AI attribution.`, "Name the brand in the title or intro, and again where you state key claims or recommendations."));
    else out.push(finding("entity", "geo", "Entity / brand clarity", "fail", 10, 2.5, `“${ctx.brand}” never appears in the content. AI engines cannot credit an unnamed source.`, "Introduce the brand/entity by name in the opening paragraph and title."));
  } else {
    const caps = (page.bodyText.match(/\b[A-Z][a-z]{2,}(?:\s+[A-Z][a-z]{2,})+\b/g) || []);
    const freq = {};
    caps.forEach((c) => { freq[c] = (freq[c] || 0) + 1; });
    const top = Object.entries(freq).sort((a, b) => b[1] - a[1])[0];
    if (top && top[1] >= 3) out.push(finding("entity", "geo", "Entity / brand clarity", "warn", 65, 2, `No brand entered, but “${top[0]}” repeats ${top[1]} times — a detectable entity. Enter your brand name for a precise check.`, "Add your brand/entity name above and re-run for an exact entity score."));
    else out.push(finding("entity", "geo", "Entity / brand clarity", "warn", 35, 2, "No brand name entered and no strongly repeated entity detected. AI engines need a clear who/what to cite.", "Enter your brand name above; in the copy, name the entity early and consistently."));
  }

  /* Question headings */
  const qHeadings = page.headings.filter((h) => /\?\s*$/.test(h.text) || /^(what|how|why|when|where|which|who|can|does|do|is|are|should)\b/i.test(h.text));
  if (qHeadings.length >= 2) out.push(finding("qhead", "geo", "Question-style headings", "pass", 100, 2, `${qHeadings.length} question-style headings match how people prompt AI engines (e.g. “${qHeadings[0].text}”).`, ""));
  else if (qHeadings.length === 1) out.push(finding("qhead", "geo", "Question-style headings", "warn", 60, 2, "Only one question-style heading found.", "Turn 2–4 H2s into the exact questions users ask, then answer each directly underneath."));
  else out.push(finding("qhead", "geo", "Question-style headings", "fail", 15, 2, "No question-style headings. AI engines match prompts to question-shaped sections.", "Rewrite key H2s as questions (“How much does X cost?”) and answer them in the first 1–2 sentences below."));

  /* Answer-first paragraphs */
  if (page.paragraphs.length === 0) {
    out.push(finding("answerfirst", "geo", "Answer-first paragraphs", "fail", 10, 2.5, "No paragraphs detected to assess answer-first structure.", "Open with a 40–60 word paragraph that answers the main question outright, then expand."));
  } else {
    /* Skip bylines / captions: judge the first substantive paragraph (>=20 words). */
    const substantive = page.paragraphs.filter((p) => wordCountOf(p) >= 15);
    const pool = substantive.length ? substantive : page.paragraphs;
    const first = pool.find((p) => wordCountOf(p) >= 20) || pool[0];
    const firstWords = wordCountOf(first);
    const avgWords = Math.round(pool.reduce((s, p) => s + wordCountOf(p), 0) / pool.length);
    const firstOk = firstWords >= 25 && firstWords <= 80;
    if (firstOk && avgWords <= 75) out.push(finding("answerfirst", "geo", "Answer-first paragraphs", "pass", 100, 2.5, `Opening paragraph is ${firstWords} words and paragraphs average ${avgWords} words — concise, extractable answers.`, ""));
    else if (avgWords <= 100) out.push(finding("answerfirst", "geo", "Answer-first paragraphs", "warn", 60, 2.5, `Opening paragraph is ${firstWords} words; average paragraph is ${avgWords} words. AI engines prefer a tight 40–60 word direct answer up front.`, "Lead with the answer in 40–60 words, then support it. Keep most paragraphs under ~75 words."));
    else out.push(finding("answerfirst", "geo", "Answer-first paragraphs", "fail", 25, 2.5, `Paragraphs average ${avgWords} words — dense walls of text are hard for AI engines to quote.`, "Split long paragraphs, front-load the answer, and use lists for multi-part points."));
  }

  /* Schema / FAQ */
  if (page.hasFAQSchema && page.hasArticleSchema) out.push(finding("schema", "geo", "FAQ & Article schema", "pass", 100, 2.5, "Both FAQPage and Article JSON-LD detected — strong machine-readable signals for AI answers.", ""));
  else if (page.hasFAQSchema) out.push(finding("schema", "geo", "FAQ & Article schema", "pass", 85, 2.5, "FAQPage JSON-LD detected. AI engines can lift Q&A pairs directly.", "Add Article schema too (headline, author, dates) for full coverage."));
  else if (page.hasArticleSchema) out.push(finding("schema", "geo", "FAQ & Article schema", "warn", 60, 2.5, "Article schema detected, but no FAQPage schema.", "Add a visible FAQ section plus FAQPage JSON-LD mirroring the same Q&As."));
  else if (page.hasFAQSection) out.push(finding("schema", "geo", "FAQ & Article schema", "warn", 50, 2.5, "An FAQ section exists but no FAQPage JSON-LD was detected.", "Add FAQPage structured data that mirrors the visible questions and answers."));
  else out.push(finding("schema", "geo", "FAQ & Article schema", "fail", 10, 2.5, "No FAQPage or Article JSON-LD detected in the pasted HTML.", "Add Article schema (author, dates) and an FAQ block with FAQPage JSON-LD. Keep schema text identical to visible copy."));

  /* Lists & tables */
  if (page.lists >= 1 && page.tables >= 1) out.push(finding("lists", "geo", "Lists & tables", "pass", 100, 1.5, `${page.lists} list${page.lists === 1 ? "" : "s"} and ${page.tables} table${page.tables === 1 ? "" : "s"} — highly extractable formats for AI answers.`, ""));
  else if (page.lists >= 2 || page.tables >= 1) out.push(finding("lists", "geo", "Lists & tables", "warn", 65, 1.5, `${page.lists} list(s), ${page.tables} table(s). Good start; AI engines extract structured data best.`, "Add a comparison/pricing table or a summary list where the content compares options or steps."));
  else if (page.lists === 1) out.push(finding("lists", "geo", "Lists & tables", "warn", 50, 1.5, "One list found, no tables.", "Convert feature/benefit runs into lists and comparisons into a table with clear headers."));
  else out.push(finding("lists", "geo", "Lists & tables", "fail", 15, 1.5, "No lists or tables found. Pure prose is harder for AI engines to extract and cite.", "Add bullet lists for key points and a table for any comparison, pricing or specs."));

  /* Author / date */
  const hasAuthor = !!page.author, hasDate = !!page.date;
  if (hasAuthor && hasDate) out.push(finding("trust", "geo", "Author & date signals", "pass", 100, 1.5, `Author “${page.author}” and date “${page.date}” detected — trust signals AI engines weigh.`, ""));
  else if (hasAuthor || hasDate) out.push(finding("trust", "geo", "Author & date signals", "warn", 55, 1.5, `${hasAuthor ? "Author found (“" + page.author + "”)" : "No author byline"}; ${hasDate ? "date found (“" + page.date + "”)" : "no publish/update date"}.`, "Show both a named author (with credentials) and a visible published/updated date; mirror them in Article schema."));
  else out.push(finding("trust", "geo", "Author & date signals", "fail", 10, 1.5, "No author byline or date detected. Anonymous, undated content is cited less by AI engines.", "Add an author byline and updated date near the top, plus Article schema."));

  /* Citation-worthy stats */
  const stats = page.bodyText.match(/(?:\b\d+(?:[.,]\d+)?\s*(?:%|percent|times|x\b|hours?|minutes?|days?|users?|customers?|₹|\$|€)|\b(?:₹|\$|€)\s?\d[\d,]*(?:\.\d+)?|\b\d{4}\b|\b\d+(?:\.\d+)?\s*(?:lakh|crore|million|billion)\b)/gi) || [];
  if (stats.length >= 3) out.push(finding("stats", "geo", "Citation-worthy statistics", "pass", 100, 1.5, `${stats.length} concrete figures detected (e.g. ${stats.slice(0, 3).join(", ")}). Specific numbers get quoted.`, ""));
  else if (stats.length >= 1) out.push(finding("stats", "geo", "Citation-worthy statistics", "warn", 55, 1.5, `Only ${stats.length} concrete figure${stats.length === 1 ? "" : "s"} detected.`, "Add verifiable numbers — percentages, prices, timeframes, sample sizes — with sources where possible."));
  else out.push(finding("stats", "geo", "Citation-worthy statistics", "fail", 15, 1.5, "No statistics, prices or concrete figures detected. Vague claims are rarely cited by AI engines.", "Back key claims with specific, sourced numbers (%, ₹/$ prices, dates, counts)."));

  /* Semantic landmarks */
  const sem = page.semantic;
  const semCount = ["header", "main", "article", "section", "nav", "footer", "aside"].filter((t) => sem[t]).length;
  const semList = ["header", "main", "article", "section", "nav", "footer", "aside"].filter((t) => sem[t]);
  if (page.source === "manual" && semCount === 0) out.push(finding("semantic", "geo", "Semantic HTML landmarks", "info", 0, 0, "Manual mode: semantic landmarks were not confirmed (checkbox unchecked), so this check was skipped.", "Tick “Uses semantic HTML” in manual entry, or paste full HTML for automatic detection."));
  else if (sem.main && (sem.article || sem.section) && semCount >= 4) out.push(finding("semantic", "geo", "Semantic HTML landmarks", "pass", 100, 1.5, `${semCount} landmarks found (${semList.join(", ")}). Parsers can isolate the main content cleanly.`, ""));
  else if (semCount >= 2) out.push(finding("semantic", "geo", "Semantic HTML landmarks", "warn", 55, 1.5, `Only ${semCount} landmarks found (${semList.join(", ") || "none"}).`, "Wrap content in <main> and <article>, sections in <section>, with <header>/<footer> landmarks."));
  else out.push(finding("semantic", "geo", "Semantic HTML landmarks", "fail", 15, 1.5, "Almost no semantic landmarks. Generic <div> soup forces parsers to guess where content lives.", "Use <header>, <main>, <article> and <section> so machines can separate content from chrome."));

  /* Definitions */
  const defs = page.bodyText.match(/\b[A-Z][a-zA-Z ]{2,40}?\s+is\s+(?:a|an|the)\s+[a-z]/g) || [];
  if (defs.length >= 2) out.push(finding("definitions", "geo", "Plain-language definitions", "pass", 100, 1, `${defs.length} definition-style sentences (“X is a …”) found — exactly what AI engines lift for “what is” answers.`, ""));
  else if (defs.length === 1) out.push(finding("definitions", "geo", "Plain-language definitions", "warn", 60, 1, "One definition-style sentence found.", "Define your core term in one crisp sentence near the top (“X is …”), then expand."));
  else out.push(finding("definitions", "geo", "Plain-language definitions", "warn", 35, 1, "No clear “X is a …” definition detected.", "Add a one-sentence definition of the main topic early — it is prime material for AI answers."));

  /* Summary / TL;DR */
  const hasSummary = page.headings.some((h) => /tl;?dr|summary|key takeaways|in short|bottom line|quick answer/i.test(h.text)) || /\b(tl;?dr|key takeaways|in short)\b/i.test(page.bodyText);
  if (hasSummary) out.push(finding("summary", "geo", "Summary / key takeaways", "pass", 100, 1, "A summary or key-takeaways element was detected — easy for AI engines to summarise from.", ""));
  else out.push(finding("summary", "geo", "Summary / key takeaways", "warn", 40, 1, "No TL;DR, summary or key-takeaways block detected.", "Add a short “Key takeaways” list near the top or bottom with the 3–5 main points."));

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
  if (score >= 85) return "Excellent — search & AI ready";
  if (score >= 70) return "Strong — a few fixes left";
  if (score >= 50) return "Fair — clear improvement path";
  if (score >= 30) return "Weak — needs real work";
  return "Critical — start with the basics";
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
  const labels = { pass: "Pass", warn: "Needs work", fail: "Fail", info: "Info" };
  listEl.innerHTML = findings.map((f) => `
    <li class="finding ${f.status}">
      <span class="finding-icon" aria-hidden="true">${icons[f.status]}</span>
      <div class="finding-body">
        <span class="finding-title">${esc(f.title)} <span class="status-pill">${labels[f.status]}</span></span>
        <p class="finding-detail">${esc(f.detail)}</p>
        ${f.fix ? `<p class="finding-fix"><strong>Fix:</strong> ${esc(f.fix)}</p>` : ""}
      </div>
    </li>`).join("");
}
function countSummary(findings) {
  const c = { pass: 0, warn: 0, fail: 0, info: 0 };
  findings.forEach((f) => { c[f.status]++; });
  return `${c.pass} pass · ${c.warn} to improve · ${c.fail} failing${c.info ? ` · ${c.info} info` : ""}`;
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
    msg.textContent = activeTab === "manual"
      ? "Add at least a title, headings or body text in manual entry — or load the sample to see how it works."
      : "Nothing to audit yet. Paste your page HTML or text, enter details manually, or tap “Load sample” to try it instantly.";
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
    kwNote.textContent = "Enter a target keyword to measure density. Healthy range: 0.5–2.5% (green zone).";
  } else {
    const d = ctx.kw.density;
    kwFill.style.width = clamp((d / 5) * 100, 0, 100) + "%";
    kwFill.classList.toggle("over", d > 2.5);
    kwValue.textContent = d.toFixed(2) + "%";
    kwNote.textContent = `“${ctx.keyword}” × ${ctx.kw.occurrences} in ${wc.toLocaleString()} words. Healthy range: 0.5–2.5% (green zone, scale 0–5%).`;
  }

  /* readability meter */
  const readFill = $("#read-fill"), readValue = $("#read-value"), readNote = $("#read-note");
  if (ctx.flesch === null) {
    readFill.style.width = "0%"; readValue.textContent = "—";
    readNote.textContent = "Needs 20+ words of body text. 60–80 reads easily for most audiences.";
  } else {
    readFill.style.width = clamp(ctx.flesch, 0, 100) + "%";
    readValue.textContent = ctx.flesch.toFixed(1);
    readNote.textContent = `${fleschLabel(ctx.flesch)}. Higher = easier. Aim for 60+ for general audiences.`;
  }

  /* stats */
  const imgPct = page.images.total ? Math.round((page.images.withAlt / page.images.total) * 100) + "%" : "—";
  const stats = [
    ["Words", wc.toLocaleString(), `≈ ${readingMins} min read`],
    ["Title length", page.title ? page.title.length + " chars" : "—", "ideal 50–60"],
    ["Meta length", page.metaDesc ? page.metaDesc.length + " chars" : "—", "ideal 150–160"],
    ["Headings", page.headings.length, `${page.headings.filter((h) => h.level === 1).length} × H1`],
    ["Question headings", ctx.questionHeadings != null ? ctx.questionHeadings : 0, "GEO signal"],
    ["Alt coverage", imgPct, `${page.images.withAlt}/${page.images.total} images`],
    ["Links", page.links.total, `${page.links.internal} internal · ${page.links.external} external`],
    ["Lists / tables", `${page.lists} / ${page.tables}`, "extractable formats"],
    ["Stats cited", ctx.statsCount != null ? ctx.statsCount : 0, "figures detected"],
    ["Schema", page.hasFAQSchema && page.hasArticleSchema ? "FAQ + Article" : page.hasFAQSchema ? "FAQPage" : page.hasArticleSchema ? "Article" : "None", "JSON-LD"],
    ["Keyword hits", ctx.keyword ? ctx.kw.occurrences : "—", ctx.keyword ? `“${ctx.keyword}”` : "no keyword set"],
    ["Source", page.source === "manual" ? "Manual" : "Pasted HTML", ctx.url ? "URL checked" : "no URL"]
  ];
  $("#stats-grid").innerHTML = stats.map(([k, v, s]) => `<div class="stat"><dt>${esc(k)}</dt><dd>${esc(String(v))} <small>${esc(s)}</small></dd></div>`).join("");

  /* priority fixes: fails first (heaviest weight), then warns */
  const all = seo.concat(geo).filter((f) => f.fix && (f.status === "fail" || f.status === "warn"));
  const priority = all.slice().sort((a, b) => {
    const rank = (f) => (f.status === "fail" ? 0 : 1);
    return rank(a) - rank(b) || b.weight - a.weight;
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

  msg.textContent = `Audit complete — Overall ${overall}/100 (SEO ${seoScore}, GEO ${geoScore}). ${priority.length ? "Start with the priority fixes on the right." : "No major issues found."}`;
  msg.className = "form-msg ok";
  if (window.innerWidth < 1021) $("#results-body").scrollIntoView({ behavior: "smooth", block: "start" });
}

/* ---------- export ---------- */
function reportText(markdown) {
  if (!lastReport) return "";
  const r = lastReport;
  const H = (t, lvl) => markdown ? "#".repeat(lvl) + " " + t : t.toUpperCase();
  const lines = [];
  lines.push(H("SEO + GEO Audit Report", 1));
  lines.push(`Generated: ${r.date.toLocaleString()} · Tool: SEO+GEO Audit Toolkit (in-browser, heuristic)`);
  if (r.ctx.url) lines.push(`Page URL: ${r.ctx.url}`);
  if (r.page.title) lines.push(`Page title: ${r.page.title}`);
  if (r.ctx.keyword) lines.push(`Target keyword: ${r.ctx.keyword} (${r.ctx.kw.occurrences} occurrences, ${r.ctx.kw.density !== null ? r.ctx.kw.density.toFixed(2) + "%" : "—"} density)`);
  if (r.ctx.brand) lines.push(`Brand / entity: ${r.ctx.brand}`);
  lines.push("");
  lines.push(H("Scores", 2));
  lines.push(`- Overall: ${r.overall}/100 — ${verdictFor(r.overall)}`);
  lines.push(`- SEO: ${r.seoScore}/100`);
  lines.push(`- GEO (AI-answer readiness): ${r.geoScore}/100`);
  lines.push(`- Words: ${r.wc.toLocaleString()} (~${r.readingMins} min read) · Flesch: ${r.ctx.flesch === null ? "n/a" : r.ctx.flesch.toFixed(1) + " (" + fleschLabel(r.ctx.flesch) + ")"}`);
  lines.push("");
  const dump = (title, findings) => {
    lines.push(H(title, 2));
    findings.forEach((f) => {
      const mark = f.status === "pass" ? "PASS" : f.status === "warn" ? "IMPROVE" : f.status === "fail" ? "FAIL" : "INFO";
      lines.push(markdown ? `- **[${mark}] ${f.title}** — ${f.detail}` : `- [${mark}] ${f.title} — ${f.detail}`);
      if (f.fix) lines.push(`  Fix: ${f.fix}`);
    });
    lines.push("");
  };
  dump("SEO findings", r.seo);
  dump("GEO findings", r.geo);
  lines.push(H("Method & limitations", 2));
  lines.push("Scores are transparent heuristics computed locally from the provided content (title/meta lengths, heading structure, keyword density, Flesch readability, schema/semantic detection, etc.). They guide improvements; they do not guarantee rankings or AI citations. Verify with Google Search Console and live AI-engine checks.");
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
  $("#form-msg").textContent = "Sample page loaded — a realistic CRM guide with a few deliberate flaws (one image missing alt text, no TL;DR).";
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
  $("#html-count").textContent = htmlLen.toLocaleString() + " characters";
  const t = $("#m-title").value.length;
  const tc = $("#m-title-count");
  tc.textContent = t + " / 50–60"; tc.className = "char-count " + (t >= 50 && t <= 60 ? "good" : t >= 30 && t <= 70 ? "ok" : "");
  const m = $("#m-meta").value.length;
  const mc = $("#m-meta-count");
  mc.textContent = m + " / 150–160"; mc.className = "char-count " + (m >= 150 && m <= 160 ? "good" : m >= 120 && m <= 180 ? "ok" : "");
}

async function fetchUrl() {
  const status = $("#fetch-status");
  const url = norm($("#fetch-url").value);
  status.className = "fetch-status";
  if (!url) { status.textContent = "Enter a URL first — e.g. https://example.com/your-page"; status.className = "fetch-status err"; return; }
  let parsed;
  try { parsed = new URL(url); } catch (e) { status.textContent = "That URL does not parse. Include the full address with https://"; status.className = "fetch-status err"; return; }
  status.textContent = "Fetching " + parsed.hostname + " …";
  try {
    const res = await fetch(parsed.href, { credentials: "omit" });
    if (!res.ok) throw new Error("HTTP " + res.status);
    const html = await res.text();
    switchTab("paste");
    $("#html-input").value = html;
    $("#page-url").value = parsed.href;
    updateCounts();
    status.textContent = "Fetched successfully (" + html.length.toLocaleString() + " characters). Running the audit now.";
    status.className = "fetch-status ok";
    runAudit();
  } catch (err) {
    status.textContent = "Fetch blocked (" + (err && err.message ? err.message : "network/CORS error") + "). This is usually CORS: the site does not allow cross-origin reads. Fallback: open the page, use view-source:, copy the HTML and paste it in the first tab — the audit will be identical.";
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
    const summary = `SEO+GEO Audit — Overall ${r.overall}/100 (SEO ${r.seoScore}, GEO ${r.geoScore}). ${verdictFor(r.overall)}. Words: ${r.wc}. Flesch: ${r.ctx.flesch === null ? "n/a" : r.ctx.flesch.toFixed(1)}. Keyword "${r.ctx.keyword || "—"}": ${r.ctx.kw.occurrences} hits${r.ctx.kw.density !== null ? " (" + r.ctx.kw.density.toFixed(2) + "%)" : ""}.`;
    try { await navigator.clipboard.writeText(summary); e.target.textContent = "Copied ✓"; }
    catch (err) { e.target.textContent = "Copy failed — use .md export"; }
    setTimeout(() => { e.target.textContent = "Copy summary"; }, 2200);
  });
  updateCounts();
});

/* Exposed for quick console testing / portfolio reviewers. */
window.SeoGeoAudit = { fleschReadingEase, countSyllables, countOccurrences, wordCountOf, parsePastedInput, seoChecks, geoChecks, categoryScore, SAMPLE_HTML };
