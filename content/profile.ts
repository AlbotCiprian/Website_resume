import type { L10n, YearMonth } from "@/content/l10n";

/**
 * Identity, profile text, languages and education — taken from
 * `docs/CV_SOURCE_OF_TRUTH.md` (Dec 2026). The profile paragraphs are the
 * canonical CV text; edit the CV source and this file together.
 */
export type SocialLink = {
  label: "GitHub" | "LinkedIn" | "Email";
  href: string;
};

export type PrincipleEntry = {
  id: string;
  title: L10n;
  description: L10n;
  outcome: L10n;
};

export type LanguageEntry = {
  name: L10n;
  level: L10n;
};

export type EducationEntry = {
  school: string;
  detail: L10n;
  period?: string;
};

export const profile = {
  name: "Albot Ciprian",
  /** Short headline used in the hero, page titles and JSON-LD `jobTitle`. */
  headline: "Senior Backend & Full Stack Engineer",
  /** Full CV headline, used in SEO descriptions and llms.txt. */
  headlineFull:
    "Senior Backend & Full Stack Engineer | Node.js · TypeScript · .NET | PostgreSQL | Docker · Nginx · CI/CD | Monitoring",
  stackLine: "Node.js · TypeScript · .NET",
  location: { en: "Chișinău, Moldova", ro: "Chișinău, Moldova" } satisfies L10n,
  city: "Chișinău",
  countryCode: "MD",
  email: "albotciprian05@gmail.com",
  phone: "+373 68968633",
  phoneHref: "tel:+37368968633",
  website: "https://www.ciprian-albot.dev",
  /** Last content sync with the CV (sitemap lastModified, ProfilePage dateModified). */
  updatedAt: "2026-12-08",
  careerStart: "2020-09" as YearMonth,
  yearsOfExperience: "6+",
  /** Hero status chips (mono, uppercase — terminal tokens, same in EN/RO). */
  heroStatus: {
    mode: "BACKEND · FULL STACK",
    region: "MD · REMOTE",
  },
  heroIntro: {
    en: "I build and run production systems end to end: Node.js / TypeScript and .NET (C#) APIs, React front ends, PostgreSQL schemas, and integrations with payment providers, couriers, accounting and state systems.",
    ro: "Construiesc și operez sisteme de producție cap-coadă: API-uri în Node.js / TypeScript și .NET (C#), front-end-uri React, scheme PostgreSQL și integrări cu procesatori de plăți, curieri, sisteme de contabilitate și de stat.",
  } satisfies L10n,
  /** CV profile — paragraph 1. */
  shortAbout: {
    en: "Software engineer with over 6 years of progressive experience across data analytics, database engineering and backend and full stack development in banking, enterprise, public-sector and e-commerce environments.",
    ro: "Inginer software cu peste 6 ani de experiență progresivă în analiză de date, ingineria bazelor de date și dezvoltare backend și full stack, în medii bancare, enterprise, din sectorul public și e-commerce.",
  } satisfies L10n,
  /** CV profile — paragraphs 2–4. */
  about: [
    {
      en: "I started with data teams (analytics, SQL optimization, ETL automation) and moved into backend development in banking at Eximbank – Intesa Sanpaolo and maib, working on production APIs, the MIA instant payments integration and insurance data integrations.",
      ro: "Am început în echipe de date (analiză, optimizare SQL, automatizare ETL) și am trecut apoi la dezvoltare backend în bănci, la Eximbank – Intesa Sanpaolo și maib, lucrând la API-uri de producție, la integrarea plăților instant MIA și la integrări de date pentru asigurări.",
    },
    {
      en: "Today I build and run production systems end to end: Node.js / TypeScript and .NET (C#) APIs, React front ends, PostgreSQL schemas and migrations, integrations with payment providers, couriers, accounting and state systems, and deployments on Linux with Docker, Nginx and CI/CD. I standardized deployment, monitoring and log analysis (GitHub Actions, GitLab CI, Grafana, Prometheus, Loki, Healthchecks.io) across several products, which reduced incidents and made releases faster.",
      ro: "Astăzi construiesc și operez sisteme de producție cap-coadă: API-uri în Node.js / TypeScript și .NET (C#), front-end-uri React, scheme și migrări PostgreSQL, integrări cu procesatori de plăți, curieri, sisteme de contabilitate și de stat, plus deployment pe Linux cu Docker, Nginx și CI/CD. Am standardizat deployment-ul, monitorizarea și analiza logurilor (GitHub Actions, GitLab CI, Grafana, Prometheus, Loki, Healthchecks.io) în mai multe produse, ceea ce a redus incidentele și a accelerat release-urile.",
    },
    {
      en: "As co-founder and Lead Developer at Xelak Technology I lead a team of 5 developers and delivered projects for the Ministry of Agriculture, the National Youth Agency and private clients. I use AI coding agents daily for code analysis, debugging and test automation, and I review and test everything they produce.",
      ro: "Ca co-fondator și Lead Developer la Xelak Technology conduc o echipă de 5 developeri și am livrat proiecte pentru Ministerul Agriculturii, Agenția Națională pentru Tineret și clienți privați. Folosesc zilnic agenți AI de programare pentru analiza codului, debugging și automatizarea testelor, iar tot ce produc verific și testez.",
    },
  ] satisfies L10n[],
  socials: [
    { label: "GitHub", href: "https://github.com/AlbotCiprian" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/albot-ciprian-a04024208/" },
    { label: "Email", href: "mailto:albotciprian05@gmail.com" },
  ] satisfies SocialLink[],
  /** "Why work with me" — every statement is backed by the CV. */
  principles: [
    {
      id: "correctness",
      title: { en: "Correctness first", ro: "Corectitudinea pe primul loc" },
      description: {
        en: "Banking and data work taught me to validate inputs, reconcile data and keep an audit trail for every critical change.",
        ro: "Munca în bănci și cu date m-a învățat să validez input-urile, să reconciliez datele și să păstrez un audit trail pentru fiecare modificare critică.",
      },
      outcome: {
        en: "Validation, reconciliation and audit trails built in from the first version.",
        ro: "Validare, reconciliere și audit trail incluse încă din prima versiune.",
      },
    },
    {
      id: "fullstack",
      title: { en: "From schema to screen", ro: "De la schemă la ecran" },
      description: {
        en: "I design the PostgreSQL schema, the API and the React interface together, so data models, endpoints and screens fit each other.",
        ro: "Proiectez împreună schema PostgreSQL, API-ul și interfața React, ca modelele de date, endpoint-urile și ecranele să se potrivească.",
      },
      outcome: {
        en: "One engineer accountable for the whole feature, from migration to UI.",
        ro: "Un singur inginer responsabil de toată funcționalitatea, de la migrare la UI.",
      },
    },
    {
      id: "integrations",
      title: { en: "Integrations that hold up", ro: "Integrări care rezistă" },
      description: {
        en: "Payment providers, couriers, accounting and state systems: I build integrations with explicit error handling and structured logging.",
        ro: "Procesatori de plăți, curieri, contabilitate și sisteme de stat: construiesc integrări cu tratare explicită a erorilor și logging structurat.",
      },
      outcome: {
        en: "Shipped with maib, Stripe, Apple Pay, Poșta Moldovei, Nova Poshta, DHL, SmartBill and state APIs.",
        ro: "Livrate cu maib, Stripe, Apple Pay, Poșta Moldovei, Nova Poshta, DHL, SmartBill și API-uri de stat.",
      },
    },
    {
      id: "ownership",
      title: { en: "Production ownership", ro: "Responsabilitate pentru producție" },
      description: {
        en: "Docker, Nginx, CI/CD, staging that mirrors production, Grafana, Prometheus and Loki — deployment and monitoring are part of the job, not an afterthought.",
        ro: "Docker, Nginx, CI/CD, staging identic cu producția, Grafana, Prometheus și Loki — deployment-ul și monitorizarea fac parte din muncă, nu vin la final.",
      },
      outcome: {
        en: "Standardized across several products: fewer incidents and faster releases.",
        ro: "Standardizate în mai multe produse: mai puține incidente și release-uri mai rapide.",
      },
    },
    {
      id: "ai",
      title: { en: "AI-assisted, human-verified", ro: "Asistat de AI, verificat de om" },
      description: {
        en: "I use AI coding agents daily for code analysis, debugging and test automation — and I review and test everything they produce.",
        ro: "Folosesc zilnic agenți AI de programare pentru analiza codului, debugging și automatizarea testelor — și verific și testez tot ce produc.",
      },
      outcome: {
        en: "Faster iteration, with no unreviewed code in production.",
        ro: "Iterații mai rapide, fără cod neverificat în producție.",
      },
    },
  ] satisfies PrincipleEntry[],
  languages: [
    { name: { en: "Romanian", ro: "Română" }, level: { en: "Native", ro: "nativ" } },
    { name: { en: "English", ro: "Engleză" }, level: { en: "C1 (Advanced)", ro: "C1 (avansat)" } },
    { name: { en: "Russian", ro: "Rusă" }, level: { en: "C1 (Fluent)", ro: "C1 (fluent)" } },
  ] satisfies LanguageEntry[],
  education: [
    {
      school: "CEITI, Chișinău",
      detail: {
        en: "Centre of Excellence in Informatics and IT — professional development in Database Administration",
        ro: "Centrul de Excelență în Informatică și Tehnologii Informaționale — formare profesională în administrarea bazelor de date",
      },
      period: "2019 – 2023",
    },
    {
      school: "USM (Moldova State University), Chișinău",
      detail: {
        en: "Applied Information Science — part-time, 4th year",
        ro: "Informatică aplicată — frecvență redusă, anul 4",
      },
    },
  ] satisfies EducationEntry[],
  /** Bump `v` whenever the PDF changes so external caches refetch it. */
  resumePath: "/resume/Albot-Ciprian-CV.pdf?v=2026-12",
  resumeFileName: "Albot-Ciprian-CV.pdf",
  avatar: "/images/ciprian.png",
};

export type Profile = typeof profile;
