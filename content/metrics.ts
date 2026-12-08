import type { L10n } from "@/content/l10n";

/**
 * KPI strip under the hero ("// system diagnostics").
 * Every number must be derivable from the CV — no uptime, RPS or
 * "systems shipped" figures. `check:cv` rejects the old unsourced values.
 */
export type MetricEntry = {
  value: string;
  label: L10n;
  meta: L10n;
};

export const metrics: MetricEntry[] = [
  {
    value: "6+",
    label: { en: "Years in production", ro: "Ani în producție" },
    meta: { en: "Since Sep 2020", ro: "Din septembrie 2020" },
  },
  {
    value: "5",
    label: { en: "Developers led", ro: "Developeri coordonați" },
    meta: { en: "Xelak Technology", ro: "Xelak Technology" },
  },
  {
    value: "9",
    label: { en: "Roles since 2020", ro: "Roluri din 2020" },
    meta: { en: "Banking · Public sector · E-commerce", ro: "Bănci · Sector public · E-commerce" },
  },
  {
    value: "3",
    label: { en: "Languages spoken", ro: "Limbi vorbite" },
    meta: { en: "RO · EN C1 · RU C1", ro: "RO · EN C1 · RU C1" },
  },
];
