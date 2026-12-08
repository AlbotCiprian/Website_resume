import type { L10n, Text } from "@/content/l10n";

/**
 * Technical skills — the canonical groups of the CV (Dec 2026).
 * Rendered as the `system_inventory` grid on Home and Resume and used for
 * `knowsAbout` in the Person JSON-LD.
 */
export type SkillGroupId =
  | "backend"
  | "frontend"
  | "databases"
  | "infrastructure"
  | "monitoring"
  | "payments"
  | "ai"
  | "data"
  | "testing"
  | "sysadmin"
  | "collaboration";

export type SkillGroupEntry = {
  id: SkillGroupId;
  title: L10n;
  /** One-line statement of what the group delivers. */
  summary: L10n;
  /** Mock `.so` module name shown in the card header (terminal style). */
  mod: string;
  skills: Text[];
};

/** Shape the TechStack component renders (already localized). */
export type SkillGroup = {
  id: SkillGroupId;
  group: string;
  summary: string;
  mod: string;
  skills: string[];
};

export const skills: SkillGroupEntry[] = [
  {
    id: "backend",
    title: { en: "Backend Engineering", ro: "Inginerie backend" },
    summary: {
      en: "APIs, business logic and integrations — in Node.js / TypeScript and .NET (C#).",
      ro: "API-uri, logică de business și integrări — în Node.js / TypeScript și .NET (C#).",
    },
    mod: "mod_backend.so",
    skills: [
      "Node.js",
      "TypeScript",
      "NestJS",
      "Prisma ORM",
      ".NET (C#) – ASP.NET Core Web API",
      { en: "Java (enterprise API support)", ro: "Java (suport API enterprise)" },
      { en: "REST API design & versioning", ro: "Design și versionare REST API" },
      { en: "External & state API integrations", ro: "Integrări cu API-uri externe și de stat" },
      { en: "Modular architecture / microservices", ro: "Arhitectură modulară / microservicii" },
      { en: "Authentication & authorization (RBAC)", ro: "Autentificare și autorizare (RBAC)" },
      { en: "Audit trails & secure business logic", ro: "Audit trail și logică de business securizată" },
      { en: "Error handling & structured logging", ro: "Tratarea erorilor și logging structurat" },
    ],
  },
  {
    id: "frontend",
    title: { en: "Frontend", ro: "Frontend" },
    summary: {
      en: "React and Next.js interfaces: admin panels, CRM and ERP screens.",
      ro: "Interfețe React și Next.js: panouri de administrare, ecrane CRM și ERP.",
    },
    mod: "mod_ui.so",
    skills: [
      "React",
      "Next.js",
      "TailwindCSS",
      { en: "Admin panels, CRM & ERP interfaces", ro: "Panouri de administrare, interfețe CRM și ERP" },
      { en: "Front-end testing (React)", ro: "Testare front-end (React)" },
    ],
  },
  {
    id: "databases",
    title: { en: "Database Engineering", ro: "Baze de date" },
    summary: {
      en: "Schema design, migrations, indexing and query optimization.",
      ro: "Design de schemă, migrări, indexare și optimizarea interogărilor.",
    },
    mod: "mod_data.so",
    skills: [
      "PostgreSQL (Neon, self-hosted)",
      { en: "Schema design & migrations", ro: "Design de schemă și migrări" },
      { en: "MySQL → PostgreSQL migration", ro: "Migrare MySQL → PostgreSQL" },
      { en: "Indexing & query optimization", ro: "Indexare și optimizarea interogărilor" },
      { en: "Redis (cache, sessions)", ro: "Redis (cache, sesiuni)" },
      "SQL Server (T-SQL)",
      "Oracle (PL/SQL)",
      "MySQL",
      "MongoDB",
      { en: "Data integrity & validation", ro: "Integritatea și validarea datelor" },
    ],
  },
  {
    id: "infrastructure",
    title: { en: "Infrastructure & DevOps", ro: "Infrastructură & DevOps" },
    summary: {
      en: "Docker, Nginx and CI/CD on Linux — from staging to rolling releases.",
      ro: "Docker, Nginx și CI/CD pe Linux — de la staging la rolling releases.",
    },
    mod: "mod_ops.so",
    skills: [
      "Linux (CentOS, Oracle Linux, AlmaLinux)",
      "Docker",
      "Nginx (reverse proxy, SSL, failover)",
      "GitHub Actions",
      "GitLab CI",
      { en: "Rolling deployments on a VPS fleet", ro: "Rolling deployments pe o flotă de VPS" },
      { en: "Staging mirroring production", ro: "Staging identic cu producția" },
      "Release & rollback",
      "Disaster recovery",
      "DigitalOcean · Hetzner · Vercel · Neon",
      "Cloudflare DNS",
      "Proxmox VE / LXC",
    ],
  },
  {
    id: "monitoring",
    title: { en: "Monitoring & Observability", ro: "Monitorizare & observabilitate" },
    summary: {
      en: "Metrics, centralized logs, alerts and incident response.",
      ro: "Metrici, loguri centralizate, alerte și răspuns la incidente.",
    },
    mod: "mod_observe.so",
    skills: [
      { en: "Grafana dashboards & alerts", ro: "Dashboard-uri și alerte Grafana" },
      { en: "Prometheus (server & service metrics)", ro: "Prometheus (metrici de server și servicii)" },
      { en: "Loki (centralized logs)", ro: "Loki (loguri centralizate)" },
      { en: "Healthchecks.io (cron & job monitoring)", ro: "Healthchecks.io (monitorizare cron și job-uri)" },
      "Uptime Kuma",
      { en: "Monitoring bots", ro: "Boți de monitorizare" },
      { en: "Log & error analysis, incident response", ro: "Analiză de loguri și erori, răspuns la incidente" },
    ],
  },
  {
    id: "payments",
    title: { en: "Payments & Integrations", ro: "Plăți & integrări" },
    summary: {
      en: "Card payments, couriers, accounting and state systems.",
      ro: "Plăți cu cardul, curieri, contabilitate și sisteme de stat.",
    },
    mod: "mod_integrations.so",
    skills: [
      "maib e-commerce",
      "maib Pay Link",
      "Mastercard e-commerce",
      "Visa",
      "Apple Pay (direct, Apple Developer)",
      "Google Pay",
      "Stripe",
      "MIA Instant Payments",
      "Poșta Moldovei",
      "Nova Poshta",
      "DHL",
      { en: "SmartBill (Romanian accounting)", ro: "SmartBill (contabilitate RO)" },
      { en: "State / government APIs", ro: "API-uri de stat / guvernamentale" },
      "Telegram Bot API",
      "Instagram",
      "CRM / Bitrix24",
    ],
  },
  {
    id: "ai",
    title: { en: "AI Engineering", ro: "Inginerie AI" },
    summary: {
      en: "LLM features in production, and AI-assisted work that I review and test.",
      ro: "Funcționalități LLM în producție și lucru asistat de AI, pe care îl verific și îl testez.",
    },
    mod: "mod_ai.so",
    skills: [
      { en: "LLM APIs in production (OpenAI, Claude)", ro: "API-uri LLM în producție (OpenAI, Claude)" },
      { en: "RAG / semantic search", ro: "RAG / căutare semantică" },
      { en: "Tool-calling AI agents", ro: "Agenți AI cu tool-calling" },
      { en: "Claude Code (AI coding agent)", ro: "Claude Code (agent AI de programare)" },
      { en: "AI-assisted debugging & testing", ro: "Debugging și testare asistate de AI" },
      { en: "Review & verification of AI output", ro: "Review și verificarea output-ului AI" },
    ],
  },
  {
    id: "data",
    title: { en: "Data & Automation", ro: "Date & automatizare" },
    summary: {
      en: "ETL, reconciliation and reporting.",
      ro: "ETL, reconciliere și raportare.",
    },
    mod: "mod_pipeline.so",
    skills: [
      "Python (Pandas, SQLAlchemy)",
      { en: "ETL pipelines", ro: "Pipeline-uri ETL" },
      { en: "Data reconciliation", ro: "Reconcilierea datelor" },
      { en: "API-to-database ingestion", ro: "Ingestie API → bază de date" },
      "Power BI",
      "Tableau",
      "Amplitude",
      { en: "Excel reporting", ro: "Raportare Excel" },
    ],
  },
  {
    id: "testing",
    title: { en: "Testing & Quality", ro: "Testare & calitate" },
    summary: {
      en: "Automated checks across API, UI and mobile.",
      ro: "Verificări automate pentru API, UI și mobil.",
    },
    mod: "mod_qa.so",
    skills: [
      "Selenium",
      "Appium",
      "Postman",
      { en: "API testing", ro: "Testare API" },
      { en: "Automated QA workflows", ro: "Fluxuri QA automatizate" },
    ],
  },
  {
    id: "sysadmin",
    title: { en: "Systems Administration", ro: "Administrare de sisteme" },
    summary: {
      en: "Mail, DNS, identity and server hardware.",
      ro: "Mail, DNS, identitate și servere fizice.",
    },
    mod: "mod_sysadmin.so",
    skills: [
      "Postfix / Dovecot",
      "Zoho Mail",
      { en: "DNS (delegation, records)", ro: "DNS (delegare, înregistrări)" },
      "Microsoft 365 / Entra ID",
      { en: "Dell PowerEdge servers", ro: "Servere Dell PowerEdge" },
    ],
  },
  {
    id: "collaboration",
    title: { en: "Tools & Collaboration", ro: "Unelte & colaborare" },
    summary: {
      en: "Git workflows, Agile delivery and team leadership.",
      ro: "Fluxuri Git, livrare Agile și conducerea echipei.",
    },
    mod: "mod_team.so",
    skills: [
      "Git (GitHub, GitLab)",
      "Agile / Scrum",
      { en: "Team leadership (5 developers)", ro: "Leadership de echipă (5 developeri)" },
      { en: "Technical documentation", ro: "Documentație tehnică" },
    ],
  },
];
