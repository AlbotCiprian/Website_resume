/**
 * Bilingual text primitive shared by every file in `content/`.
 *
 * Content files only use `import type` (erased at runtime) so the CV sync
 * checker (`scripts/check-cv-sync.ts`) can load them with plain Node.
 */
export type Locale = "en" | "ro";

/** A string that exists in both site languages. */
export type L10n = { en: string; ro: string };

/** Either a language-neutral string (brand, technology) or a bilingual one. */
export type Text = string | L10n;

export function pick(value: Text, locale: Locale): string {
  return typeof value === "string" ? value : value[locale];
}

export function pickAll(values: readonly Text[], locale: Locale): string[] {
  return values.map((value) => pick(value, locale));
}

/** Year-month in ISO form, e.g. "2025-09". */
export type YearMonth = `${number}-${"01" | "02" | "03" | "04" | "05" | "06" | "07" | "08" | "09" | "10" | "11" | "12"}`;

// Fixed tables instead of Intl: identical output on server and client, in
// every time zone and ICU build (no hydration mismatch, deterministic checks).
const MONTHS: Record<Locale, readonly string[]> = {
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  ro: ["ian.", "feb.", "mar.", "apr.", "mai", "iun.", "iul.", "aug.", "sept.", "oct.", "nov.", "dec."],
};

const PRESENT: L10n = { en: "Present", ro: "prezent" };

export function formatYearMonth(value: YearMonth | "present", locale: Locale): string {
  if (value === "present") return PRESENT[locale];
  const [year, month] = value.split("-");
  return `${MONTHS[locale][Number(month) - 1]} ${year}`;
}

/** "Sep 2025 – Dec 2026" (EN) / "sept. 2025 – dec. 2026" (RO). */
export function formatPeriod(start: YearMonth, end: YearMonth | "present", locale: Locale): string {
  return `${formatYearMonth(start, locale)} – ${formatYearMonth(end, locale)}`;
}
