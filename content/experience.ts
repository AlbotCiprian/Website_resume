import type { L10n, YearMonth } from "@/content/l10n";

/**
 * Work experience — mirrors `docs/CV_SOURCE_OF_TRUTH.md` 1:1, in the same
 * (reverse-chronological) order. Role, company and dates are checked against
 * that file by `npm run check:cv`; edit both together.
 */
export type ExperienceEntry = {
  id: string;
  role: L10n;
  /** Legal / brand name — identical in both languages. */
  company: string;
  start: YearMonth;
  end: YearMonth | "present";
  /** Short context line under the period (only facts stated in the CV). */
  note: L10n;
  /** Domain badge on the right of the timeline row. */
  domain: L10n;
  bullets: L10n[];
  /** "Client projects delivered through …" / "Selected platforms". */
  projects?: { name: L10n; summary: L10n }[];
  tags: string[];
};

/** Shape the timeline components render (already localized). */
export type ExperienceItem = {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  type: string;
  bullets: string[];
  tags: string[];
};

const same = (text: string): L10n => ({ en: text, ro: text });

export const experience: ExperienceEntry[] = [
  {
    id: "xelak-cofounder-lead-developer",
    role: { en: "Co-founder & Lead Developer", ro: "Co-fondator & Lead Developer" },
    company: "Xelak Technology SRL",
    start: "2025-09",
    end: "2026-12",
    note: { en: "Team of 5 developers", ro: "Echipă de 5 developeri" },
    domain: { en: "Leadership · Delivery", ro: "Leadership · Livrare" },
    bullets: [
      {
        en: "Led a team of 5 developers: architecture decisions, code review practices, clean-code standards and the release process.",
        ro: "Am condus o echipă de 5 developeri: decizii de arhitectură, practici de code review, standarde de clean code și procesul de release.",
      },
      {
        en: "Standardized deployment and monitoring across company projects: CI/CD on GitHub Actions and GitLab CI (Docker → VPS → Nginx), Grafana dashboards with Prometheus metrics and Loki logs, Healthchecks.io for scheduled jobs, live alerts and staging environments mirroring production — fewer incidents and faster deployments.",
        ro: "Am standardizat deployment-ul și monitorizarea în proiectele companiei: CI/CD pe GitHub Actions și GitLab CI (Docker → VPS → Nginx), dashboard-uri Grafana cu metrici Prometheus și loguri Loki, Healthchecks.io pentru job-urile programate, alerte live și medii de staging identice cu producția — mai puține incidente și deploy-uri mai rapide.",
      },
      {
        en: "Built the company website (React, TailwindCSS, NestJS, Nodemailer).",
        ro: "Am construit site-ul companiei (React, TailwindCSS, NestJS, Nodemailer).",
      },
    ],
    projects: [
      {
        name: {
          en: "Ministry of Agriculture – Registrul Fermierului",
          ro: "Ministerul Agriculturii – Registrul Fermierului",
        },
        summary: {
          en: "3-month subcontract as Java developer — support and workflow tasks, API versioning and clean-code standardization on the farmers' registry API, integrations with state APIs; ongoing maintenance under a public contract.",
          ro: "subcontract de 3 luni ca Java developer — task-uri de suport și de flux, versionarea API-ului și standardizare clean code pe API-ul registrului fermierilor, integrări cu API-uri de stat; mentenanță continuă în baza unui contract public.",
        },
      },
      {
        name: same("Sky With Class"),
        summary: {
          en: "analysed and automated CRM, accounting and internal workflows; contributed to the backend API (.NET / C#) of the company's internal ERP.",
          ro: "am analizat și automatizat fluxurile de CRM, contabilitate și procesele interne; am contribuit la API-ul backend (.NET / C#) al ERP-ului intern al companiei.",
        },
      },
      {
        name: {
          en: "Tineret360 for the National Youth Agency",
          ro: "Tineret360 pentru Agenția Națională pentru Tineret",
        },
        summary: {
          en: "survey, scoring engine and map of Moldovan localities with an admin CMS.",
          ro: "chestionar, motor de scoring și hartă a localităților din Moldova, cu CMS de administrare.",
        },
      },
      {
        name: same("Den Van Logistic"),
        summary: {
          en: "website for a logistics company serving clients in Poland.",
          ro: "site pentru o companie de logistică ce deservește clienți din Polonia.",
        },
      },
      {
        name: same("Smart Group"),
        summary: {
          en: "websites and APIs for the agency's marketing clients.",
          ro: "site-uri și API-uri pentru clienții de marketing ai agenției.",
        },
      },
    ],
    tags: ["Team leadership", "CI/CD", "Docker", "Nginx", "Grafana", "Prometheus", "Loki"],
  },
  {
    id: "corporate-man-senior-backend",
    role: { en: "Senior Backend Developer (Full Stack)", ro: "Senior Backend Developer (Full Stack)" },
    company: "Corporate Man SRL – Corporate Man CRM",
    start: "2026-02",
    end: "2026-12",
    note: { en: "CRM for the Romanian market", ro: "CRM pentru piața din România" },
    domain: same("Full Stack · .NET"),
    bullets: [
      {
        en: "Developed Corporate Man CRM, a custom CRM for the Romanian market (construction and utilities companies) with many interconnected business flows and custom APIs, integrated with Romanian accounting through SmartBill.",
        ro: "Am dezvoltat Corporate Man CRM, un CRM custom pentru piața din România (firme de construcții și utilități), cu multe fluxuri de business interconectate și API-uri custom, integrat cu contabilitatea românească prin SmartBill.",
      },
      {
        en: "Co-designed the system architecture together with a second senior engineer.",
        ro: "Am co-proiectat arhitectura sistemului împreună cu un al doilea inginer senior.",
      },
      {
        en: "Worked across the full stack: REST API in .NET (C#), React front end and front-end tests, database design.",
        ro: "Am lucrat pe tot stack-ul: REST API în .NET (C#), front-end React și teste de front-end, design de bază de date.",
      },
      {
        en: "Migrated the database from MySQL to PostgreSQL in the first months; implemented multi-tenancy, RBAC, audit trail and encrypted attachments.",
        ro: "Am migrat baza de date din MySQL în PostgreSQL în primele luni; am implementat multi-tenancy, RBAC, audit trail și atașamente criptate.",
      },
      {
        en: "Dockerized the services, built CI/CD pipelines and set up rolling deployments across a fleet of VPS servers, one server at a time.",
        ro: "Am containerizat serviciile cu Docker, am construit pipeline-uri CI/CD și am configurat rolling deployments pe o flotă de servere VPS, câte un server odată.",
      },
      {
        en: "Integrated Redis and Nginx; set up Grafana with Prometheus server metrics (RPS, read/write throughput), Loki logs, uptime and monitoring bots and alerts.",
        ro: "Am integrat Redis și Nginx; am configurat Grafana cu metrici de server Prometheus (RPS, throughput de citire/scriere), loguri Loki, boți de uptime și monitorizare și alerte.",
      },
      {
        en: "Configured disaster recovery with Nginx-based failover and port switching.",
        ro: "Am configurat disaster recovery cu failover pe Nginx și comutare de porturi.",
      },
    ],
    tags: [".NET (C#)", "React", "PostgreSQL", "Redis", "Nginx", "Docker", "SmartBill", "Grafana"],
  },
  {
    id: "xel-ai-core-architect",
    role: { en: "Product Architect & Backend Developer", ro: "Product Architect & Backend Developer" },
    company: "SaaS Project AI Core XEL",
    start: "2025-12",
    end: "2026-12",
    note: { en: "Multi-tenant AI platform", ro: "Platformă AI multi-tenant" },
    domain: { en: "AI Platform", ro: "Platformă AI" },
    bullets: [
      {
        en: "Designed the architecture of Xel, a multi-tenant AI business-agent platform: LLM APIs, tool-calling agents, RAG / semantic search.",
        ro: "Am proiectat arhitectura Xel, o platformă multi-tenant de agenți AI pentru business: API-uri LLM, agenți cu tool-calling, RAG / căutare semantică.",
      },
      {
        en: "Implemented backend logic and database modeling (Node.js, TypeScript, PostgreSQL) in a modular, service-based structure.",
        ro: "Am implementat logica de backend și modelarea bazei de date (Node.js, TypeScript, PostgreSQL) într-o structură modulară, pe servicii.",
      },
      {
        en: "Integrated the pilot client, Instastore.md, to automate its Instagram sales process.",
        ro: "Am integrat clientul pilot, Instastore.md, pentru a-i automatiza procesul de vânzări pe Instagram.",
      },
      {
        en: "Deployed on servers in a Moldovan data centre with a cloud-ready deployment model.",
        ro: "Am făcut deploy pe servere dintr-un data centre din Moldova, cu un model de deployment pregătit pentru cloud.",
      },
    ],
    tags: ["Node.js", "TypeScript", "PostgreSQL", "LLM APIs", "RAG", "AI agents"],
  },
  {
    id: "instastore-lead-developer",
    role: { en: "Lead Developer (subcontractor)", ro: "Lead Developer (subcontractor)" },
    company: 'Movio Solution SRL "Instastore.md"',
    start: "2025-11",
    end: "2026-08",
    note: { en: "Client project · subcontract", ro: "Proiect de client · subcontract" },
    domain: same("Marketplace"),
    bullets: [
      {
        en: "Designed the full system architecture of the multi-vendor marketplace (Next.js, Node.js, PostgreSQL).",
        ro: "Am proiectat arhitectura completă a marketplace-ului multi-vendor (Next.js, Node.js, PostgreSQL).",
      },
      {
        en: "Implemented marketplace logic (sellers, orders, products, roles), payment flows and authentication.",
        ro: "Am implementat logica marketplace-ului (vânzători, comenzi, produse, roluri), fluxurile de plată și autentificarea.",
      },
      {
        en: "Managed infrastructure (Vercel + Neon + VPS); built SEO landing architecture (25+ programmatic pages).",
        ro: "Am administrat infrastructura (Vercel + Neon + VPS); am construit arhitectura de landing-uri SEO (25+ pagini programatice).",
      },
      {
        en: "Automated the client's internal processes.",
        ro: "Am automatizat procesele interne ale clientului.",
      },
    ],
    tags: ["Next.js", "Node.js", "PostgreSQL", "Vercel", "Neon"],
  },
  {
    id: "maib-data-analyst",
    role: { en: "Data Analyst", ro: "Data Analyst" },
    company: "maib",
    start: "2025-02",
    end: "2026-02",
    note: same("Chișinău"),
    domain: { en: "Banking Data", ro: "Date bancare" },
    bullets: [
      {
        en: "Led a team of data analysts; built automated data workflows (Python + SQL) for banking product analytics.",
        ro: "Am condus o echipă de analiști de date; am construit fluxuri automate de date (Python + SQL) pentru analiza produselor bancare.",
      },
      {
        en: "Built an insurance and loans aggregator on SQL Server (CTEs, KPI modeling) with data ingestion for CPI, RCA and Green Card.",
        ro: "Am construit un agregator de asigurări și credite pe SQL Server (CTE-uri, modelare KPI), cu ingestie de date pentru CPI, RCA și Carte Verde.",
      },
      {
        en: "Designed the Amplitude event taxonomy (dev / staging / production) for product and funnel analytics; delivered Power BI reporting.",
        ro: "Am proiectat taxonomia de evenimente Amplitude (dev / staging / producție) pentru analiza de produs și de funnel; am livrat raportare în Power BI.",
      },
      {
        en: "Implemented validation and reconciliation checks; resolved data inconsistencies at database level with IT teams.",
        ro: "Am implementat verificări de validare și reconciliere; am rezolvat inconsistențe de date la nivel de bază de date împreună cu echipele IT.",
      },
      {
        en: "Optimized SQL queries and reporting datasets for faster delivery of insights.",
        ro: "Am optimizat interogările SQL și seturile de date pentru raportare, ca analizele să ajungă mai repede la business.",
      },
    ],
    tags: ["Python", "SQL Server", "Power BI", "Amplitude", "ETL"],
  },
  {
    id: "eximbank-middle-software-dev",
    role: { en: "Middle Software Developer", ro: "Middle Software Developer" },
    company: "EXIMBANK – Bank of Intesa Sanpaolo",
    start: "2024-04",
    end: "2025-02",
    note: same("Chișinău"),
    domain: { en: "Banking Backend", ro: "Backend bancar" },
    bullets: [
      {
        en: "Developed and optimized backend services/APIs for mobile and web banking.",
        ro: "Am dezvoltat și optimizat servicii backend / API-uri pentru mobile și web banking.",
      },
      {
        en: "Participated in MIA payment integration ensuring secure transaction flows.",
        ro: "Am participat la integrarea plăților MIA, asigurând fluxuri de tranzacții securizate.",
      },
      {
        en: "Built the intranet with an eLearning module (courses, assessments, progress tracking) and worked on the disaster-recovery architecture (Node.js, PostgreSQL, Docker, Linux).",
        ro: "Am construit intranetul cu modul de eLearning (cursuri, evaluări, urmărirea progresului) și am lucrat la arhitectura de disaster recovery (Node.js, PostgreSQL, Docker, Linux).",
      },
      {
        en: "Built analytics extracts using Python/SQL and automated QA checks (Appium/Selenium).",
        ro: "Am construit extrageri analitice cu Python/SQL și verificări QA automatizate (Appium/Selenium).",
      },
      {
        en: "Collaborated with vendors and internal teams on integrations and production releases.",
        ro: "Am colaborat cu furnizorii și cu echipele interne la integrări și release-uri în producție.",
      },
    ],
    tags: ["Node.js", "PostgreSQL", "Docker", "MIA", "Appium", "Selenium"],
  },
  {
    id: "fujikura-it-manager",
    role: { en: "IT Manager", ro: "IT Manager" },
    company: "Fujikura Automotive Europe",
    start: "2024-02",
    end: "2024-04",
    note: same("Moldova"),
    domain: { en: "Infrastructure", ro: "Infrastructură" },
    bullets: [
      {
        en: "Implemented disaster recovery processes for production-critical IT systems.",
        ro: "Am implementat procese de disaster recovery pentru sistemele IT critice pentru producție.",
      },
      {
        en: "Managed local servers and IT infrastructure, ensuring operational continuity.",
        ro: "Am administrat serverele locale și infrastructura IT, asigurând continuitatea operațională.",
      },
    ],
    tags: ["Disaster Recovery", "Infrastructure"],
  },
  {
    id: "unifun-data-analytics-manager",
    role: { en: "Data Analytics Manager", ro: "Data Analytics Manager" },
    company: "Unifun International",
    start: "2023-03",
    end: "2023-12",
    note: same("Chișinău"),
    domain: { en: "Analytics Platform", ro: "Platformă de analiză" },
    bullets: [
      {
        en: "Administered the main analytics server and optimized ETL processes for real-time data aggregation.",
        ro: "Am administrat serverul principal de analiză și am optimizat procesele ETL pentru agregarea datelor în timp real.",
      },
      {
        en: "Designed Tableau dashboards and managed the Tableau server for business-critical insights.",
        ro: "Am proiectat dashboard-uri Tableau și am administrat serverul Tableau pentru analizele critice ale business-ului.",
      },
      {
        en: "Created Python scripts for data synchronization and aggregation across servers.",
        ro: "Am creat scripturi Python pentru sincronizarea și agregarea datelor între servere.",
      },
      {
        en: "Configured and maintained Grafana for real-time system monitoring; coordinated the analytics team.",
        ro: "Am configurat și întreținut Grafana pentru monitorizarea sistemelor în timp real; am coordonat echipa de analiză.",
      },
    ],
    tags: ["Tableau", "Grafana", "Python", "ETL"],
  },
  {
    id: "freelance-architect",
    role: {
      en: "Freelance Software & Data Solutions Architect",
      ro: "Freelance Software & Data Solutions Architect",
    },
    company: "Independent / Subcontractor",
    start: "2020-09",
    end: "present",
    note: { en: "Remote", ro: "Remote" },
    domain: same("Backend · Data · Infra"),
    bullets: [
      {
        en: "Designed and implemented backend systems and database-driven applications using Microsoft SQL Server and ASP.NET.",
        ro: "Am proiectat și implementat sisteme backend și aplicații bazate pe baze de date, cu Microsoft SQL Server și ASP.NET.",
      },
      {
        en: "Architected RESTful APIs and integrated data workflows across multiple client environments.",
        ro: "Am proiectat API-uri RESTful și am integrat fluxuri de date în mediile mai multor clienți.",
      },
      {
        en: "Developed ETL pipelines, automation scripts and end-to-end reporting solutions (Python, BI tools).",
        ro: "Am dezvoltat pipeline-uri ETL, scripturi de automatizare și soluții de raportare end-to-end (Python, instrumente BI).",
      },
      {
        en: "Payment integrations across projects: maib e-commerce and Pay Link, Mastercard e-commerce, Apple Pay (direct), Stripe; courier integrations with Poșta Moldovei, Nova Poshta and DHL.",
        ro: "Integrări de plăți în proiecte: maib e-commerce și Pay Link, Mastercard e-commerce, Apple Pay (direct), Stripe; integrări cu curierii Poșta Moldovei, Nova Poshta și DHL.",
      },
      {
        en: "Infrastructure & production support: traced a CentOS 7 Postfix mail outage to a broken NS delegation at the .md registry, automated off-site SQL Server backups to Hetzner Object Storage, deployed self-hosted Bitrix24 on Oracle Linux 9, maintained 6 Dell PowerEdge R740 servers for a commercial bank, ran a hybrid Microsoft 365 / Entra ID setup.",
        ro: "Infrastructură și suport de producție: am urmărit o cădere de mail pe un server Postfix CentOS 7 până la o delegare NS greșită la registrul .md, am automatizat backup-uri SQL Server off-site în Hetzner Object Storage, am instalat Bitrix24 self-hosted pe Oracle Linux 9, am întreținut 6 servere Dell PowerEdge R740 pentru o bancă comercială și am administrat un mediu hibrid Microsoft 365 / Entra ID.",
      },
    ],
    projects: [
      {
        name: same("Claroche"),
        summary: {
          en: "custom marketplace built from scratch on Node.js, Prisma and PostgreSQL, integrated with the bank's payment API and postal delivery.",
          ro: "marketplace custom construit de la zero pe Node.js, Prisma și PostgreSQL, integrat cu API-ul de plăți al băncii și cu livrarea poștală.",
        },
      },
      {
        name: same("MegHome"),
        summary: {
          en: "custom home & living e-commerce (Next.js, PostgreSQL) — large catalog, filters, promotions, admin panel, bank payment integration and Poșta Moldovei delivery.",
          ro: "e-commerce custom pentru casă și decor (Next.js, PostgreSQL) — catalog mare, filtre, promoții, panou de administrare, plată bancară integrată și livrare prin Poșta Moldovei.",
        },
      },
      {
        name: same("Telegram Learning & CRM Automation"),
        summary: {
          en: "(Node.js) onboarding bot, lesson delivery, conversion funnels, async processing, CRM lead synchronization.",
          ro: "(Node.js) bot de onboarding, livrarea lecțiilor, funnel-uri de conversie, procesare asincronă, sincronizarea lead-urilor în CRM.",
        },
      },
      {
        name: same("CrisRent"),
        summary: {
          en: "photo/video equipment rental platform with availability-based booking and admin panel.",
          ro: "platformă de închiriere de echipamente foto/video, cu rezervări în funcție de disponibilitate și panou de administrare.",
        },
      },
      {
        name: same("JBI Smile Design"),
        summary: {
          en: "dental clinic booking and admin system (PostgreSQL).",
          ro: "sistem de programări și administrare pentru o clinică stomatologică (PostgreSQL).",
        },
      },
      {
        name: same("MasivCorp"),
        summary: {
          en: "multilingual industrial platform with a custom steel calculator (Next.js).",
          ro: "platformă industrială multilingvă cu un calculator custom pentru oțel (Next.js).",
        },
      },
    ],
    tags: ["SQL Server", "ASP.NET", "Node.js", "Next.js", "PostgreSQL", "ETL"],
  },
];
