/**
 * check-cv-sync — fails when the site drifts from the CV.
 *
 *   npm run check:cv        (plain Node ≥ 22.18: native TypeScript stripping)
 *
 * 1. Every role / company / date in `content/experience.ts` must equal the
 *    `### Role — Company — Dates` headings of `docs/CV_SOURCE_OF_TRUTH.md`,
 *    in the same order. The expected values are READ from that file, never
 *    copied here, so the two cannot silently diverge.
 * 2. Profile facts: headline, years of experience, languages, education.
 * 3. Banned claims (the CV's "NOT true" list) must not appear in any
 *    user-facing source file.
 * 4. i18n parity: every bilingual value has EN and RO; the EN and RO UI
 *    dictionaries have the same keys; RO text uses diacritics.
 *
 * Content files only use `import type`, so Node can load them directly.
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { extname, join, relative, sep } from "node:path";
import { pathToFileURL } from "node:url";

const ROOT = process.cwd();
const errors: string[] = [];
const fail = (message: string) => errors.push(message);

async function load(path: string) {
  return import(pathToFileURL(join(ROOT, path)).href);
}

/* ------------------------------------------------------------------ */
/* 1. Experience vs. CV source of truth                                */
/* ------------------------------------------------------------------ */

const source = readFileSync(join(ROOT, "docs", "CV_SOURCE_OF_TRUTH.md"), "utf8");

const experienceSection = source.split("## Work experience")[1]?.split(/\n## /)[0] ?? "";
const expectedRoles = [...experienceSection.matchAll(/^### (.+)$/gm)].map((match) => {
  const [role, company, dates] = match[1].split(" — ");
  return {
    role: role?.trim(),
    company: company?.trim(),
    period: dates?.replace(/\s*\(.*\)\s*$/, "").trim(),
  };
});

if (expectedRoles.length === 0) {
  fail("docs/CV_SOURCE_OF_TRUTH.md: no '### Role — Company — Dates' headings found under '## Work experience'.");
}

const { experience } = await load("content/experience.ts");
const { formatPeriod } = await load("content/l10n.ts");

if (experience.length !== expectedRoles.length) {
  fail(`content/experience.ts: ${experience.length} roles, CV has ${expectedRoles.length}.`);
}

expectedRoles.forEach((expected, index) => {
  const actual = experience[index];
  if (!actual) return;
  const period = formatPeriod(actual.start, actual.end, "en");
  const where = `content/experience.ts [${index}] (${actual.id})`;
  if (actual.role.en !== expected.role) fail(`${where}: role "${actual.role.en}" ≠ CV "${expected.role}"`);
  if (actual.company !== expected.company) fail(`${where}: company "${actual.company}" ≠ CV "${expected.company}"`);
  if (period !== expected.period) fail(`${where}: period "${period}" ≠ CV "${expected.period}"`);
});

/* ------------------------------------------------------------------ */
/* 2. Profile facts                                                    */
/* ------------------------------------------------------------------ */

const { profile } = await load("content/profile.ts");

const headline = source.match(/^- Headline: (.+)$/m)?.[1]?.trim();
if (headline && profile.headlineFull !== headline) {
  fail(`content/profile.ts: headlineFull "${profile.headlineFull}" ≠ CV "${headline}"`);
}
if (headline && !headline.startsWith(profile.headline)) {
  fail(`content/profile.ts: headline "${profile.headline}" is not the start of the CV headline.`);
}

const years = source.match(/^- Experience: (\d+\+) years \(since (\w+) (\d{4})\)/m);
if (years) {
  if (profile.yearsOfExperience !== years[1]) fail(`content/profile.ts: yearsOfExperience "${profile.yearsOfExperience}" ≠ CV "${years[1]}"`);
  const start = formatPeriod(profile.careerStart, "present", "en").split(" – ")[0];
  if (start !== `${years[2]} ${years[3]}`) fail(`content/profile.ts: careerStart "${start}" ≠ CV "${years[2]} ${years[3]}"`);
}

const languageLine = source.match(/^- Languages: (.+)$/m)?.[1] ?? "";
const expectedLanguages = languageLine.split(",").map((part) => part.trim().split(" ")[0]);
const actualLanguages: string[] = profile.languages.map((language: { name: { en: string } }) => language.name.en);
if (expectedLanguages.join("|") !== [...actualLanguages].sort((a, b) => expectedLanguages.indexOf(a) - expectedLanguages.indexOf(b)).join("|")) {
  fail(`content/profile.ts: languages [${actualLanguages.join(", ")}] ≠ CV [${expectedLanguages.join(", ")}]`);
}

if (!/CEITI[\s\S]*2019–2023/.test(source) || !profile.education.some((item: { school: string; period?: string }) => item.school.startsWith("CEITI") && item.period === "2019 – 2023")) {
  fail("content/profile.ts: education must list CEITI, 2019 – 2023 (as in the CV).");
}
if (!profile.education.some((item: { school: string }) => item.school.startsWith("USM"))) {
  fail("content/profile.ts: education must list USM (as in the CV).");
}

const { metrics } = await load("content/metrics.ts");
const yearsMetric = metrics.find((metric: { label: { en: string } }) => /years/i.test(metric.label.en));
if (!yearsMetric || yearsMetric.value !== profile.yearsOfExperience) {
  fail(`content/metrics.ts: the years metric must equal profile.yearsOfExperience (${profile.yearsOfExperience}).`);
}

/* ------------------------------------------------------------------ */
/* 3. Banned claims in user-facing sources                             */
/* ------------------------------------------------------------------ */

type Rule = { label: string; pattern: RegExp; only?: (file: string) => boolean };

const contentOnly = (file: string) => file.startsWith(`content${sep}`) || file === join("lib", "i18n.ts");

const BANNED: Rule[] = [
  { label: '"Xelack" spelling (use "Xelak Technology")', pattern: /xelack/i },
  { label: '"Self-employed" at Xelak', pattern: /self[- ]employed/i },
  { label: "BullMQ (not confirmed)", pattern: /bullmq/i },
  { label: "DLQ (not confirmed)", pattern: /\bDLQ\b/ },
  { label: "99.97% uptime (unsourced)", pattern: /99\.97/ },
  { label: "1.2K RPS (unsourced)", pattern: /\b1\.2\s?k\b/i },
  { label: "12+ systems (unsourced)", pattern: /(?<![\w.])12\+/ },
  { label: "4+ years (CV: 6+)", pattern: /(?<![\w.])4\+(?=\s*(years|yrs|"|$))/im },
  { label: "API Gateway v2.4 (unsourced)", pattern: /\bv2\.4\b/ },
  { label: "8 replicas (unsourced)", pattern: /\b8 replicas\b/i },
  { label: "primary + 2 replicas (unsourced)", pattern: /\+\s*2 replicas/i },
  { label: '"VERIFIED 2026" badge', pattern: /verified\s*[·•-]?\s*2026/i },
  { label: "ID OP-0419", pattern: /OP-0419/ },
  { label: "Instastore as his own / independent platform", pattern: /independent (full-stack )?marketplace/i },
  { label: "French is not on the CV", pattern: /\bFrench\b|\bFR\s*\(B1\)|· FR\b/ },
  { label: "1C experience (none)", pattern: /\b1C\b/, only: contentOnly },
];

const SCAN_DIRS = ["content", "components", "app", "lib"];
const SCAN_EXT = new Set([".ts", ".tsx", ".mdx", ".md", ".txt", ".json"]);

function walk(dir: string): string[] {
  const full = join(ROOT, dir);
  return readdirSync(full).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(join(ROOT, path)).isDirectory()) return walk(path);
    return SCAN_EXT.has(extname(name)) ? [path] : [];
  });
}

for (const file of SCAN_DIRS.flatMap(walk)) {
  const lines = readFileSync(join(ROOT, file), "utf8").split(/\r?\n/);
  lines.forEach((line, index) => {
    for (const rule of BANNED) {
      if (rule.only && !rule.only(file)) continue;
      if (rule.pattern.test(line)) fail(`${relative(ROOT, join(ROOT, file))}:${index + 1}: banned claim — ${rule.label}`);
    }
  });
}

/* ------------------------------------------------------------------ */
/* 4. i18n parity + Romanian diacritics                                */
/* ------------------------------------------------------------------ */

// Romanian words that are always misspelled without diacritics.
// Unicode-aware word boundaries: plain `\b` treats "ș" as a non-letter and
// would flag the "in" inside "Chișinău".
const RO_WITHOUT_DIACRITICS =
  /(?<!\p{L})(si|sa|in|Acasa|Descarca|Experienta|Educatie|Romana|Inapoi|urmator|pana|dupa|fara|intre|inca|catre|Cauta|Deruleaza|Viziteaza|Incarca)(?!\p{L})/u;

function checkRomanian(text: string, where: string) {
  const match = text.match(RO_WITHOUT_DIACRITICS);
  if (match) fail(`${where}: Romanian text without diacritics ("${match[0]}") — "${text.slice(0, 70)}…"`);
}

function walkL10n(value: unknown, where: string) {
  if (Array.isArray(value)) {
    value.forEach((item, index) => walkL10n(item, `${where}[${index}]`));
    return;
  }
  if (!value || typeof value !== "object") return;
  const record = value as Record<string, unknown>;
  const keys = Object.keys(record);
  if (keys.length === 2 && "en" in record && "ro" in record) {
    if (typeof record.en !== "string" || !record.en.trim()) fail(`${where}: empty EN text`);
    if (typeof record.ro !== "string" || !record.ro.trim()) fail(`${where}: empty RO text`);
    if (typeof record.ro === "string") checkRomanian(record.ro, where);
    return;
  }
  for (const key of keys) walkL10n(record[key], `${where}.${key}`);
}

const contentModules: Record<string, string[]> = {
  "content/profile.ts": ["profile"],
  "content/experience.ts": ["experience"],
  "content/skills.ts": ["skills"],
  "content/metrics.ts": ["metrics"],
  "content/architecture.ts": ["architectureNodes", "architectureCopy"],
  "content/projects.ts": ["projects"],
};

for (const [path, exports] of Object.entries(contentModules)) {
  const mod = await load(path);
  for (const name of exports) walkL10n(mod[name], `${path} ${name}`);
}

const { dictionaries } = await load("lib/i18n.ts");

function keyPaths(value: unknown, prefix = ""): string[] {
  if (!value || typeof value !== "object" || Array.isArray(value)) return [prefix];
  return Object.entries(value as Record<string, unknown>).flatMap(([key, child]) =>
    keyPaths(child, prefix ? `${prefix}.${key}` : key),
  );
}

const enKeys = new Set(keyPaths(dictionaries.en));
const roKeys = new Set(keyPaths(dictionaries.ro));
for (const key of enKeys) if (!roKeys.has(key)) fail(`lib/i18n.ts: key "${key}" missing in RO`);
for (const key of roKeys) if (!enKeys.has(key)) fail(`lib/i18n.ts: key "${key}" missing in EN`);

function walkStrings(value: unknown, where: string) {
  if (typeof value === "string") {
    checkRomanian(value, where);
  } else if (value && typeof value === "object") {
    for (const [key, child] of Object.entries(value)) walkStrings(child, `${where}.${key}`);
  }
}
walkStrings(dictionaries.ro, "lib/i18n.ts ro");

/* ------------------------------------------------------------------ */

if (errors.length > 0) {
  console.error(`\n✖ check:cv — ${errors.length} problem(s):\n`);
  for (const error of errors) console.error(`  • ${error}`);
  console.error("");
  process.exit(1);
}

console.log(
  `✔ check:cv — ${experience.length} roles match docs/CV_SOURCE_OF_TRUTH.md; no banned claims; EN/RO parity OK.`,
);
