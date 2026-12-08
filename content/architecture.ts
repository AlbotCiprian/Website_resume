import type { L10n, Text } from "@/content/l10n";

/**
 * The hero / about diagrams are an ILLUSTRATIVE reference architecture —
 * the shape of system Ciprian designs for — not a live system and not a
 * client's production topology. Only technologies from the CV appear here,
 * and no throughput, replica or version figures.
 */
export type ArchitectureNodeId = "edge" | "api" | "auth" | "integrations" | "cache" | "monitoring" | "db";

export type ArchitectureNodeEntry = {
  label: Text;
  meta: Text;
};

export const architectureNodes: Record<ArchitectureNodeId, ArchitectureNodeEntry> = {
  edge: { label: "Nginx", meta: "reverse proxy · SSL" },
  api: { label: "REST API", meta: "Node.js · .NET" },
  auth: { label: "Auth · RBAC", meta: "audit trail" },
  integrations: {
    label: { en: "Integrations", ro: "Integrări" },
    meta: { en: "payments · SmartBill", ro: "plăți · SmartBill" },
  },
  cache: { label: "Redis", meta: { en: "cache · sessions", ro: "cache · sesiuni" } },
  monitoring: {
    label: { en: "Monitoring", ro: "Monitorizare" },
    meta: "Grafana · Loki",
  },
  db: { label: "PostgreSQL", meta: { en: "schema · migrations", ro: "schemă · migrări" } },
};

export const architectureCopy = {
  /** Mono badge in the canvas corner. */
  badge: { en: "reference.arch", ro: "arhitectură.ref" } satisfies L10n,
  /** Prompt line under the hero diagram window. */
  caption: {
    en: "> reference architecture i design for",
    ro: "> arhitectura de referință pe care o proiectez",
  } satisfies L10n,
  aria: {
    en: "Illustrative reference architecture: Nginx in front of a REST API with auth and RBAC, payment and accounting integrations, Redis cache, monitoring with Grafana and Loki, and PostgreSQL.",
    ro: "Arhitectură de referință ilustrativă: Nginx în fața unui REST API cu autentificare și RBAC, integrări de plăți și contabilitate, cache Redis, monitorizare cu Grafana și Loki și PostgreSQL.",
  } satisfies L10n,
};
