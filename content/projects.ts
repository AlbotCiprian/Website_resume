import type { L10n, Text } from "@/content/l10n";

/**
 * Portfolio projects — every statement comes from `docs/CV_SOURCE_OF_TRUTH.md`.
 * Case-study pages (`/projects/[slug]`) render: Context → What I built →
 * Stack → Integrations → My role → How I verified it. A section with no
 * facts in the CV is left empty and is not rendered — nothing is invented.
 */
export const projectCategories = ["All", "Product", "E-commerce", "Public sector", "Banking", "Data", "Infra"] as const;

export type ProjectCategory = (typeof projectCategories)[number];

export type ProjectSeo = {
  title: string;
  description: string;
  keywords: string[];
};

export type ProjectEntry = {
  slug: string;
  title: Text;
  subtitle: L10n;
  description: L10n;
  context: L10n;
  built: L10n[];
  stack: string[];
  integrations: Text[];
  role: L10n;
  verification: L10n[];
  /** Card chips. Defaults to `stack` when omitted. */
  tags?: Text[];
  category: Exclude<ProjectCategory, "All">;
  image: string;
  video?: string;
  screenshots?: string[];
  featured: boolean;
  /** Whether the project gets its own `/projects/[slug]` page. */
  caseStudy: boolean;
  /** Public site of the product (client-owned sites included). */
  demo?: string;
  seo: ProjectSeo;
};

/** Shape the project components render (already localized). */
export type ProjectItem = {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  context: string;
  implementation: string[];
  stack: string[];
  integrations: string[];
  role: string;
  verification: string[];
  category: Exclude<ProjectCategory, "All">;
  tags: string[];
  image: string;
  video?: string;
  screenshots?: string[];
  featured: boolean;
  caseStudy: boolean;
  seo: ProjectSeo;
  links: {
    github?: string;
    demo?: string;
    caseStudy?: string;
  };
};

const t = (en: string, ro: string): L10n => ({ en, ro });

const FREELANCE_ROLE = t("Built as a freelance project.", "Construit ca proiect freelance.");
const XELAK_ROLE = t(
  "Delivered with the Xelak Technology team, which I lead.",
  "Livrat cu echipa Xelak Technology, pe care o conduc.",
);

export const projects: ProjectEntry[] = [
  {
    slug: "corporate-man-crm",
    title: "Corporate Man CRM",
    subtitle: t(
      "Custom CRM for construction & utilities companies in Romania",
      "CRM custom pentru firme de construcții și utilități din România",
    ),
    description: t(
      "A CRM for the Romanian market with many interconnected business flows, custom APIs and Romanian accounting through SmartBill — designed, built and run across the full stack.",
      "Un CRM pentru piața din România, cu multe fluxuri de business interconectate, API-uri custom și contabilitate românească prin SmartBill — proiectat, construit și operat pe tot stack-ul.",
    ),
    context: t(
      "Corporate Man needed a custom CRM for construction and utilities companies in Romania: many interconnected business flows, custom APIs, and accounting that has to end up in SmartBill.",
      "Corporate Man avea nevoie de un CRM custom pentru firme de construcții și utilități din România: multe fluxuri de business interconectate, API-uri custom și o contabilitate care trebuie să ajungă în SmartBill.",
    ),
    built: [
      t(
        "REST API in .NET (C#), React front end with front-end tests, and the database design.",
        "REST API în .NET (C#), front-end React cu teste de front-end și designul bazei de date.",
      ),
      t(
        "Database migration from MySQL to PostgreSQL in the first months.",
        "Migrarea bazei de date din MySQL în PostgreSQL în primele luni.",
      ),
      t("Multi-tenancy, RBAC, audit trail and encrypted attachments.", "Multi-tenancy, RBAC, audit trail și atașamente criptate."),
      t(
        "Dockerized services, CI/CD pipelines and rolling deployments across a fleet of VPS servers, one server at a time.",
        "Servicii containerizate cu Docker, pipeline-uri CI/CD și rolling deployments pe o flotă de servere VPS, câte un server odată.",
      ),
      t(
        "Redis and Nginx; disaster recovery with Nginx-based failover and port switching.",
        "Redis și Nginx; disaster recovery cu failover pe Nginx și comutare de porturi.",
      ),
    ],
    stack: [".NET (C#)", "React", "PostgreSQL", "Redis", "Nginx", "Docker", "Grafana", "Prometheus", "Loki"],
    integrations: [t("SmartBill (Romanian accounting)", "SmartBill (contabilitate RO)"), t("Custom business APIs", "API-uri de business custom")],
    role: t(
      "Senior Backend Developer (Full Stack), Feb 2026 – Dec 2026. I co-designed the architecture with a second senior engineer.",
      "Senior Backend Developer (Full Stack), feb. 2026 – dec. 2026. Am co-proiectat arhitectura împreună cu un al doilea inginer senior.",
    ),
    verification: [
      t("Front-end tests for the React application.", "Teste de front-end pentru aplicația React."),
      t(
        "Grafana dashboards with Prometheus server metrics (RPS, read/write throughput) and Loki logs.",
        "Dashboard-uri Grafana cu metrici de server Prometheus (RPS, throughput de citire/scriere) și loguri Loki.",
      ),
      t("Uptime and monitoring bots with alerts.", "Boți de uptime și monitorizare, cu alerte."),
      t(
        "Rolling deployments one server at a time, with Nginx-based failover.",
        "Rolling deployments câte un server odată, cu failover pe Nginx.",
      ),
    ],
    category: "Product",
    image: "/images/projects/case-corporate-man-crm.svg",
    featured: true,
    caseStudy: true,
    demo: "https://optgroup.corporate-man.com/",
    seo: {
      title: "Corporate Man CRM | .NET, React & PostgreSQL CRM for Romania",
      description:
        "Custom CRM for construction and utilities companies in Romania: .NET (C#) REST API, React, PostgreSQL, SmartBill integration, rolling deployments and Grafana monitoring.",
      keywords: [".NET", "C#", "React", "PostgreSQL", "CRM", "SmartBill", "Grafana"],
    },
  },
  {
    slug: "xel-ai-core",
    title: "Xel — AI Core",
    subtitle: t("Multi-tenant AI business-agent platform", "Platformă multi-tenant de agenți AI pentru business"),
    description: t(
      "SaaS platform for AI business agents: LLM APIs, tool-calling agents and RAG / semantic search on a modular Node.js and PostgreSQL backend, with Instastore.md as pilot client.",
      "Platformă SaaS pentru agenți AI de business: API-uri LLM, agenți cu tool-calling și RAG / căutare semantică pe un backend modular Node.js și PostgreSQL, cu Instastore.md drept client pilot.",
    ),
    context: t(
      "Xel is a SaaS project for AI agents that work inside a business. The first use case was automating the Instagram sales process of a marketplace.",
      "Xel este un proiect SaaS pentru agenți AI care lucrează în interiorul unei afaceri. Primul caz de utilizare a fost automatizarea vânzărilor pe Instagram ale unui marketplace.",
    ),
    built: [
      t(
        "The architecture of a multi-tenant AI business-agent platform: LLM APIs, tool-calling agents, RAG / semantic search.",
        "Arhitectura unei platforme multi-tenant de agenți AI pentru business: API-uri LLM, agenți cu tool-calling, RAG / căutare semantică.",
      ),
      t(
        "Backend logic and database modeling in Node.js, TypeScript and PostgreSQL, in a modular, service-based structure.",
        "Logica de backend și modelarea bazei de date în Node.js, TypeScript și PostgreSQL, într-o structură modulară, pe servicii.",
      ),
      t(
        "Integration of the pilot client, Instastore.md, to automate its Instagram sales process.",
        "Integrarea clientului pilot, Instastore.md, pentru automatizarea procesului de vânzări pe Instagram.",
      ),
      t(
        "Deployment on servers in a Moldovan data centre, with a cloud-ready deployment model.",
        "Deployment pe servere dintr-un data centre din Moldova, cu un model de deployment pregătit pentru cloud.",
      ),
    ],
    stack: ["Node.js", "TypeScript", "PostgreSQL"],
    integrations: [t("LLM APIs", "API-uri LLM"), t("RAG / semantic search", "RAG / căutare semantică"), "Instagram"],
    role: t(
      "Product Architect & Backend Developer, Dec 2025 – Dec 2026.",
      "Product Architect & Backend Developer, dec. 2025 – dec. 2026.",
    ),
    verification: [
      t(
        "Piloted with a real client: Instastore.md (Instagram sales automation).",
        "Pilot cu un client real: Instastore.md (automatizarea vânzărilor pe Instagram).",
      ),
    ],
    tags: ["Node.js", "TypeScript", "PostgreSQL", t("LLM APIs", "API-uri LLM"), "RAG", t("AI agents", "Agenți AI")],
    category: "Product",
    image: "/images/projects/case-xel-ai-core.svg",
    featured: true,
    caseStudy: true,
    demo: "https://xelai.xelaktech.com/",
    seo: {
      title: "Xel AI Core | Multi-tenant AI Business-Agent Platform",
      description:
        "Architecture and backend of Xel, a multi-tenant AI business-agent platform with LLM APIs, tool-calling agents and RAG on Node.js, TypeScript and PostgreSQL.",
      keywords: ["AI agents", "LLM", "RAG", "Node.js", "TypeScript", "PostgreSQL", "Multi-tenant"],
    },
  },
  {
    slug: "instastore-marketplace",
    title: "Instastore.md Marketplace",
    subtitle: t(
      "Multi-vendor marketplace for a client — Movio Solution SRL",
      "Marketplace multi-vendor pentru un client — Movio Solution SRL",
    ),
    description: t(
      "Client project: I designed the full system architecture of a multi-vendor marketplace and implemented sellers, orders, products, roles, payments and authentication as Lead Developer (subcontractor).",
      "Proiect de client: am proiectat arhitectura completă a unui marketplace multi-vendor și am implementat vânzătorii, comenzile, produsele, rolurile, plățile și autentificarea, ca Lead Developer (subcontractor).",
    ),
    context: t(
      "Movio Solution SRL runs Instastore.md, a multi-vendor marketplace. I worked on it as a subcontracted Lead Developer from Nov 2025 to Aug 2026; the platform belongs to the client.",
      "Movio Solution SRL operează Instastore.md, un marketplace multi-vendor. Am lucrat la el ca Lead Developer subcontractat din nov. 2025 până în aug. 2026; platforma aparține clientului.",
    ),
    built: [
      t(
        "Full system architecture of the marketplace (Next.js, Node.js, PostgreSQL).",
        "Arhitectura completă a marketplace-ului (Next.js, Node.js, PostgreSQL).",
      ),
      t("Marketplace logic: sellers, orders, products and roles.", "Logica marketplace-ului: vânzători, comenzi, produse și roluri."),
      t("Payment flows and authentication.", "Fluxurile de plată și autentificarea."),
      t("SEO landing architecture with 25+ programmatic pages.", "Arhitectură de landing-uri SEO cu 25+ pagini programatice."),
      t("Automation of the client's internal processes.", "Automatizarea proceselor interne ale clientului."),
      t("Infrastructure on Vercel, Neon and a VPS.", "Infrastructură pe Vercel, Neon și un VPS."),
    ],
    stack: ["Next.js", "Node.js", "PostgreSQL", "Vercel", "Neon"],
    integrations: [t("Payment flows", "Fluxuri de plată")],
    role: t(
      "Lead Developer (subcontractor) for Movio Solution SRL, Nov 2025 – Aug 2026.",
      "Lead Developer (subcontractor) pentru Movio Solution SRL, nov. 2025 – aug. 2026.",
    ),
    verification: [],
    category: "E-commerce",
    image: "/images/instastore_5.png",
    video: "/images/InstaStore _ Marketplace Curated - 13 May 2026 (1).mp4",
    screenshots: ["/images/instastore_1.png", "/images/instastore_2.png", "/images/instastore_6.png"],
    featured: true,
    caseStudy: true,
    demo: "https://www.instastore.md/home",
    seo: {
      title: "Instastore.md Marketplace | Client Project — Next.js, Node.js, PostgreSQL",
      description:
        "Multi-vendor marketplace built for client Movio Solution SRL: architecture, sellers, orders, payments, authentication and 25+ programmatic SEO pages on Next.js, Node.js and PostgreSQL.",
      keywords: ["Marketplace", "Next.js", "Node.js", "PostgreSQL", "Vercel", "Neon"],
    },
  },
  {
    slug: "registrul-fermierului",
    title: "Registrul Fermierului",
    subtitle: t(
      "Farmers' registry API — Ministry of Agriculture",
      "API-ul registrului fermierilor — Ministerul Agriculturii",
    ),
    description: t(
      "Java work on the farmers' registry of the Ministry of Agriculture: support and workflow tasks, API versioning, clean-code standardization and integrations with state APIs.",
      "Lucru în Java pe registrul fermierilor al Ministerului Agriculturii: task-uri de suport și de flux, versionarea API-ului, standardizare clean code și integrări cu API-uri de stat.",
    ),
    context: t(
      "Registrul Fermierului (registrulfermierilor.gov.md) is the Ministry of Agriculture's registry of farmers. Xelak Technology took a 3-month subcontract on it, followed by ongoing maintenance under a public contract.",
      "Registrul Fermierului (registrulfermierilor.gov.md) este registrul fermierilor al Ministerului Agriculturii. Xelak Technology a preluat un subcontract de 3 luni, urmat de mentenanță continuă în baza unui contract public.",
    ),
    built: [
      t("Support and workflow tasks on the registry.", "Task-uri de suport și de flux pe registru."),
      t("API versioning on the farmers' registry API.", "Versionarea API-ului registrului fermierilor."),
      t("Clean-code standardization on the registry API.", "Standardizare clean code pe API-ul registrului."),
      t("Integrations with state APIs.", "Integrări cu API-uri de stat."),
    ],
    stack: ["Java", "REST API"],
    integrations: [t("State APIs", "API-uri de stat")],
    role: t(
      "Java developer on a 3-month subcontract through Xelak Technology; ongoing maintenance under a public contract.",
      "Java developer într-un subcontract de 3 luni prin Xelak Technology; mentenanță continuă în baza unui contract public.",
    ),
    verification: [],
    tags: ["Java", t("API versioning", "Versionare API"), t("State APIs", "API-uri de stat")],
    category: "Public sector",
    image: "/images/projects/case-registrul-fermierului.svg",
    featured: true,
    caseStudy: true,
    demo: "https://registrulfermierilor.gov.md/",
    seo: {
      title: "Registrul Fermierului | Java API Work for the Ministry of Agriculture",
      description:
        "Java subcontract on the Ministry of Agriculture's farmers' registry API: workflow tasks, API versioning, clean-code standardization and state API integrations.",
      keywords: ["Java", "Public sector", "API versioning", "State APIs", "Moldova"],
    },
  },
  {
    slug: "meghome-ecommerce-platform",
    title: "MegHome E-Commerce Platform",
    subtitle: t(
      "Home & living store with catalog, admin and payments",
      "Magazin online pentru casă și decor, cu catalog, administrare și plăți",
    ),
    description: t(
      "Custom home & living e-commerce on Next.js and PostgreSQL: large catalog, filters, promotions, admin panel, bank payment integration and Poșta Moldovei delivery.",
      "E-commerce custom pentru casă și decor pe Next.js și PostgreSQL: catalog mare, filtre, promoții, panou de administrare, plată bancară integrată și livrare prin Poșta Moldovei.",
    ),
    context: t(
      "MegHome is a home & living online store for the Moldovan market, built as a custom platform.",
      "MegHome este un magazin online de produse pentru casă și decor pentru piața din Moldova, construit ca platformă custom.",
    ),
    built: [
      t("Large product catalog with filters and promotions.", "Catalog mare de produse, cu filtre și promoții."),
      t("Admin panel for running the store.", "Panou de administrare pentru gestionarea magazinului."),
      t("Bank payment integration.", "Integrarea plății bancare."),
      t("Poșta Moldovei delivery integration.", "Integrarea livrării prin Poșta Moldovei."),
    ],
    stack: ["Next.js", "PostgreSQL"],
    integrations: [t("Bank payments", "Plăți bancare"), "Poșta Moldovei"],
    role: FREELANCE_ROLE,
    verification: [],
    tags: ["Next.js", "PostgreSQL", "E-commerce", t("Admin panel", "Panou de administrare"), "Poșta Moldovei"],
    category: "E-commerce",
    image: "/images/projects/meghome-real.webp",
    featured: true,
    caseStudy: true,
    demo: "https://www.meghome.md/home",
    seo: {
      title: "MegHome E-Commerce Platform | Next.js Home & Living Store",
      description:
        "Custom home & living e-commerce on Next.js and PostgreSQL with a large catalog, filters, promotions, admin panel, bank payments and Poșta Moldovei delivery.",
      keywords: ["Next.js", "E-commerce", "PostgreSQL", "Payments", "Poșta Moldovei"],
    },
  },
  {
    slug: "claroche-marketplace",
    title: "Claroche Marketplace",
    subtitle: t("Custom marketplace built from scratch", "Marketplace custom construit de la zero"),
    description: t(
      "A marketplace built from scratch on Node.js, Prisma and PostgreSQL, integrated with the bank's payment API and postal delivery.",
      "Un marketplace construit de la zero pe Node.js, Prisma și PostgreSQL, integrat cu API-ul de plăți al băncii și cu livrarea poștală.",
    ),
    context: t("Claroche is a custom marketplace built from scratch.", "Claroche este un marketplace custom, construit de la zero."),
    built: [
      t("The marketplace application on Node.js, Prisma and PostgreSQL.", "Aplicația de marketplace pe Node.js, Prisma și PostgreSQL."),
      t("Integration with the bank's payment API.", "Integrarea cu API-ul de plăți al băncii."),
      t("Postal delivery integration.", "Integrarea livrării poștale."),
    ],
    stack: ["Node.js", "Prisma", "PostgreSQL"],
    integrations: [t("Bank payment API", "API-ul de plăți al băncii"), t("Postal delivery", "Livrare poștală")],
    role: FREELANCE_ROLE,
    verification: [],
    category: "E-commerce",
    image: "/images/projects/case-claroche.svg",
    featured: true,
    caseStudy: true,
    seo: {
      title: "Claroche Marketplace | Node.js, Prisma & PostgreSQL",
      description:
        "Custom marketplace built from scratch on Node.js, Prisma and PostgreSQL, integrated with a bank payment API and postal delivery.",
      keywords: ["Marketplace", "Node.js", "Prisma", "PostgreSQL", "Payments"],
    },
  },
  {
    slug: "tineret360",
    title: "Tineret360",
    subtitle: t(
      "Survey, scoring and map — National Youth Agency",
      "Chestionar, scoring și hartă — Agenția Națională pentru Tineret",
    ),
    description: t(
      "Platform for the National Youth Agency: a survey, a scoring engine and a map of Moldovan localities, managed from an admin CMS.",
      "Platformă pentru Agenția Națională pentru Tineret: un chestionar, un motor de scoring și o hartă a localităților din Moldova, gestionate dintr-un CMS de administrare.",
    ),
    context: t(
      "Client project for the National Youth Agency of Moldova, delivered through Xelak Technology.",
      "Proiect pentru Agenția Națională pentru Tineret, livrat prin Xelak Technology.",
    ),
    built: [
      t("Survey.", "Chestionar."),
      t("Scoring engine.", "Motor de scoring."),
      t("Map of Moldovan localities.", "Hartă a localităților din Moldova."),
      t("Admin CMS.", "CMS de administrare."),
    ],
    stack: [],
    integrations: [],
    role: XELAK_ROLE,
    verification: [],
    tags: [t("Survey", "Chestionar"), t("Scoring engine", "Motor de scoring"), t("Map", "Hartă"), t("Admin CMS", "CMS de administrare")],
    category: "Public sector",
    image: "/images/projects/case-tineret360.svg",
    featured: false,
    caseStudy: true,
    seo: {
      title: "Tineret360 | Survey, Scoring Engine & Map for the National Youth Agency",
      description:
        "Tineret360 for Moldova's National Youth Agency: survey, scoring engine and map of Moldovan localities with an admin CMS.",
      keywords: ["Public sector", "Survey", "Scoring engine", "Map", "CMS", "Moldova"],
    },
  },
  {
    slug: "sky-with-class",
    title: "Sky With Class",
    subtitle: t("CRM, accounting & internal ERP workflows", "CRM, contabilitate și fluxuri ERP interne"),
    description: t(
      "Analysed and automated CRM, accounting and internal workflows, and contributed to the backend API (.NET / C#) of the company's internal ERP.",
      "Am analizat și automatizat fluxurile de CRM, contabilitate și procesele interne și am contribuit la API-ul backend (.NET / C#) al ERP-ului intern al companiei.",
    ),
    context: t("Client project delivered through Xelak Technology.", "Proiect de client livrat prin Xelak Technology."),
    built: [
      t(
        "Analysis and automation of CRM, accounting and internal workflows.",
        "Analiza și automatizarea fluxurilor de CRM, contabilitate și a proceselor interne.",
      ),
      t(
        "Contributions to the backend API (.NET / C#) of the company's internal ERP.",
        "Contribuții la API-ul backend (.NET / C#) al ERP-ului intern al companiei.",
      ),
    ],
    stack: [".NET (C#)"],
    integrations: ["CRM", t("Accounting", "Contabilitate")],
    role: XELAK_ROLE,
    verification: [],
    tags: [".NET (C#)", "ERP", "CRM", t("Automation", "Automatizare")],
    category: "Product",
    image: "/images/projects/case-sky-with-class.svg",
    featured: false,
    caseStudy: true,
    seo: {
      title: "Sky With Class | CRM, Accounting & ERP Workflow Automation (.NET)",
      description:
        "Analysis and automation of CRM, accounting and internal workflows, plus contributions to a .NET (C#) internal ERP backend API.",
      keywords: [".NET", "C#", "ERP", "CRM", "Automation"],
    },
  },
  {
    slug: "telegram-learning-crm-automation",
    title: "Telegram Learning & CRM Automation",
    subtitle: t("Onboarding bot, lesson delivery and CRM sync", "Bot de onboarding, livrarea lecțiilor și sincronizare CRM"),
    description: t(
      "A Node.js Telegram platform for learning: onboarding bot, lesson delivery, conversion funnels, async processing and CRM lead synchronization.",
      "O platformă Telegram în Node.js pentru învățare: bot de onboarding, livrarea lecțiilor, funnel-uri de conversie, procesare asincronă și sincronizarea lead-urilor în CRM.",
    ),
    context: t(
      "A learning business that runs its onboarding and lessons through Telegram, with leads tracked in a CRM.",
      "O afacere educațională care își face onboarding-ul și lecțiile prin Telegram, cu lead-urile urmărite într-un CRM.",
    ),
    built: [
      t("Onboarding bot.", "Bot de onboarding."),
      t("Lesson delivery.", "Livrarea lecțiilor."),
      t("Conversion funnels.", "Funnel-uri de conversie."),
      t("Async processing.", "Procesare asincronă."),
      t("CRM lead synchronization.", "Sincronizarea lead-urilor în CRM."),
    ],
    stack: ["Node.js"],
    integrations: ["Telegram Bot API", "CRM"],
    role: FREELANCE_ROLE,
    verification: [],
    tags: ["Node.js", "Telegram Bot API", "CRM", t("Automation", "Automatizare")],
    category: "Product",
    image: "/images/bot1.png",
    video: "/images/Bot_video.mp4",
    screenshots: ["/images/bot2.png", "/images/bot3.png", "/images/bot4.png"],
    featured: false,
    caseStudy: true,
    seo: {
      title: "Telegram Learning & CRM Automation | Node.js",
      description:
        "Node.js Telegram platform with onboarding bot, lesson delivery, conversion funnels, async processing and CRM lead synchronization.",
      keywords: ["Telegram Bot API", "Node.js", "CRM", "Automation"],
    },
  },
  {
    slug: "crisrent-rental-platform",
    title: "CrisRent Rental Platform",
    subtitle: t(
      "Photo/video equipment rental with booking and admin",
      "Închiriere de echipamente foto/video, cu rezervări și administrare",
    ),
    description: t(
      "Photo/video equipment rental platform with availability-based booking and an admin panel.",
      "Platformă de închiriere de echipamente foto/video, cu rezervări în funcție de disponibilitate și panou de administrare.",
    ),
    context: t("A photo/video equipment rental business.", "O afacere de închiriere de echipamente foto/video."),
    built: [
      t("Availability-based booking.", "Rezervări în funcție de disponibilitate."),
      t("Admin panel.", "Panou de administrare."),
    ],
    stack: [],
    integrations: [],
    role: FREELANCE_ROLE,
    verification: [],
    tags: [t("Booking", "Rezervări"), t("Admin panel", "Panou de administrare"), t("Rental", "Închirieri")],
    category: "Product",
    image: "/images/CrisRent_FB_Banner_Rich_Final.png",
    video: "/images/Crisrent_video.mp4",
    featured: false,
    caseStudy: false,
    demo: "https://www.crisrent.md/",
    seo: {
      title: "CrisRent Rental Platform | Booking & Admin",
      description: "Photo/video equipment rental platform with availability-based booking and an admin panel.",
      keywords: ["Rental platform", "Booking", "Admin panel"],
    },
  },
  {
    slug: "jbi-smile-design",
    title: "JBI Smile Design",
    subtitle: t("Dental clinic booking and admin system", "Sistem de programări și administrare pentru o clinică stomatologică"),
    description: t(
      "Booking and admin system for a dental clinic, built on PostgreSQL.",
      "Sistem de programări și administrare pentru o clinică stomatologică, construit pe PostgreSQL.",
    ),
    context: t("A dental clinic that takes appointments online.", "O clinică stomatologică ce primește programări online."),
    built: [t("Booking system.", "Sistem de programări."), t("Admin system.", "Sistem de administrare.")],
    stack: ["PostgreSQL"],
    integrations: [],
    role: FREELANCE_ROLE,
    verification: [],
    tags: ["PostgreSQL", t("Booking", "Programări"), t("Admin panel", "Panou de administrare")],
    category: "Product",
    image: "/images/jbi1.png",
    screenshots: ["/images/jbi2.png", "/images/jbi3.png", "/images/jbi4.png"],
    featured: false,
    caseStudy: false,
    demo: "https://jbi-smile-design.vercel.app/",
    seo: {
      title: "JBI Smile Design | Dental Clinic Booking & Admin System",
      description: "Booking and admin system for a dental clinic, built on PostgreSQL.",
      keywords: ["Booking system", "PostgreSQL", "Healthcare", "Admin"],
    },
  },
  {
    slug: "masivcorp-industrial-platform",
    title: "MasivCorp Industrial Platform",
    subtitle: t(
      "Multilingual industrial platform with a steel calculator",
      "Platformă industrială multilingvă cu calculator pentru oțel",
    ),
    description: t(
      "Multilingual industrial platform built with Next.js, including a custom steel calculator.",
      "Platformă industrială multilingvă construită cu Next.js, cu un calculator custom pentru oțel.",
    ),
    context: t("A multilingual platform for an industrial company.", "O platformă multilingvă pentru o companie industrială."),
    built: [t("Multilingual platform.", "Platformă multilingvă."), t("Custom steel calculator.", "Calculator custom pentru oțel.")],
    stack: ["Next.js"],
    integrations: [],
    role: FREELANCE_ROLE,
    verification: [],
    tags: ["Next.js", t("Multilingual", "Multilingv"), t("Steel calculator", "Calculator oțel")],
    category: "Product",
    image: "/images/projects/masivcorp-real.webp",
    featured: false,
    caseStudy: false,
    demo: "https://masivcorp.md/en/",
    seo: {
      title: "MasivCorp Industrial Platform | Next.js",
      description: "Multilingual industrial platform built with Next.js, including a custom steel calculator.",
      keywords: ["Next.js", "Multilingual", "Industrial", "Calculator"],
    },
  },
  {
    slug: "xelak-technology-website",
    title: "Xelak Technology Website",
    subtitle: t("Company website — React and NestJS", "Site-ul companiei — React și NestJS"),
    description: t(
      "The Xelak Technology company website: React and TailwindCSS on the front end, NestJS with Nodemailer on the back end.",
      "Site-ul companiei Xelak Technology: React și TailwindCSS pe front-end, NestJS cu Nodemailer pe back-end.",
    ),
    context: t("The website of Xelak Technology, the company I co-founded.", "Site-ul Xelak Technology, compania pe care am co-fondat-o."),
    built: [
      t("React and TailwindCSS front end.", "Front-end în React și TailwindCSS."),
      t("NestJS back end with Nodemailer for the contact flow.", "Back-end NestJS cu Nodemailer pentru fluxul de contact."),
    ],
    stack: ["React", "TailwindCSS", "NestJS", "Nodemailer"],
    integrations: ["Nodemailer"],
    role: t("Co-founder & Lead Developer, Xelak Technology.", "Co-fondator & Lead Developer, Xelak Technology."),
    verification: [],
    category: "Product",
    image: "/images/projects/xelaktech-real.webp",
    featured: false,
    caseStudy: false,
    demo: "https://xelaktech.com/",
    seo: {
      title: "Xelak Technology Website | React + NestJS",
      description: "Company website for Xelak Technology built with React, TailwindCSS, NestJS and Nodemailer.",
      keywords: ["React", "NestJS", "TailwindCSS", "Nodemailer"],
    },
  },
  {
    slug: "eximbank-intranet-elearning",
    title: "Banking Intranet & eLearning — EXIMBANK",
    subtitle: t(
      "Intranet with an eLearning module and disaster-recovery work",
      "Intranet cu modul de eLearning și lucru pe disaster recovery",
    ),
    description: t(
      "At EXIMBANK – Bank of Intesa Sanpaolo I built the intranet with an eLearning module (courses, assessments, progress tracking) and worked on the disaster-recovery architecture.",
      "La EXIMBANK – Bank of Intesa Sanpaolo am construit intranetul cu modul de eLearning (cursuri, evaluări, urmărirea progresului) și am lucrat la arhitectura de disaster recovery.",
    ),
    context: t(
      "Internal platform of EXIMBANK – Bank of Intesa Sanpaolo, built while I was a Middle Software Developer there.",
      "Platformă internă a EXIMBANK – Bank of Intesa Sanpaolo, construită cât am fost Middle Software Developer acolo.",
    ),
    built: [
      t("The bank's intranet.", "Intranetul băncii."),
      t(
        "eLearning module: courses, assessments and progress tracking.",
        "Modulul de eLearning: cursuri, evaluări și urmărirea progresului.",
      ),
      t("Work on the disaster-recovery architecture.", "Lucru la arhitectura de disaster recovery."),
    ],
    stack: ["Node.js", "PostgreSQL", "Docker", "Linux"],
    integrations: [],
    role: t("Middle Software Developer, Apr 2024 – Feb 2025.", "Middle Software Developer, apr. 2024 – feb. 2025."),
    verification: [],
    tags: ["Node.js", "PostgreSQL", "Docker", "Linux", "eLearning", "Disaster recovery"],
    category: "Banking",
    image: "/images/projects/case-eximbank-intranet.svg",
    featured: false,
    caseStudy: true,
    seo: {
      title: "Banking Intranet & eLearning — EXIMBANK",
      description:
        "Intranet with an eLearning module (courses, assessments, progress tracking) and disaster-recovery work on Node.js, PostgreSQL, Docker and Linux.",
      keywords: ["Banking", "Intranet", "eLearning", "Node.js", "PostgreSQL", "Disaster recovery"],
    },
  },
  {
    slug: "maib-insurance-loans-aggregator",
    title: "Insurance & Loans Aggregator — maib",
    subtitle: t(
      "SQL Server aggregation for banking product analytics",
      "Agregare pe SQL Server pentru analiza produselor bancare",
    ),
    description: t(
      "An insurance and loans aggregator on SQL Server (CTEs, KPI modeling) with data ingestion for CPI, RCA and Green Card.",
      "Un agregator de asigurări și credite pe SQL Server (CTE-uri, modelare KPI), cu ingestie de date pentru CPI, RCA și Carte Verde.",
    ),
    context: t(
      "Banking product analytics at maib, where I led a team of data analysts.",
      "Analiza produselor bancare la maib, unde am condus o echipă de analiști de date.",
    ),
    built: [
      t("Insurance and loans aggregator on SQL Server, with CTEs and KPI modeling.", "Agregator de asigurări și credite pe SQL Server, cu CTE-uri și modelare KPI."),
      t("Data ingestion for CPI, RCA and Green Card.", "Ingestie de date pentru CPI, RCA și Carte Verde."),
      t("Optimized SQL queries and reporting datasets.", "Interogări SQL și seturi de date de raportare optimizate."),
    ],
    stack: ["SQL Server"],
    integrations: [],
    role: t(
      "Data Analyst at maib, Feb 2025 – Feb 2026; led a team of data analysts.",
      "Data Analyst la maib, feb. 2025 – feb. 2026; am condus o echipă de analiști de date.",
    ),
    verification: [
      t(
        "Validation and reconciliation checks; data inconsistencies resolved at database level with IT teams.",
        "Verificări de validare și reconciliere; inconsistențele de date rezolvate la nivel de bază de date împreună cu echipele IT.",
      ),
    ],
    tags: ["SQL Server", "CTEs", t("KPI modeling", "Modelare KPI"), "CPI · RCA · Green Card"],
    category: "Data",
    image: "/images/projects/case-maib-insurance-aggregator.svg",
    featured: false,
    caseStudy: true,
    seo: {
      title: "Insurance & Loans Aggregator — maib | SQL Server Analytics",
      description:
        "Insurance and loans aggregator on SQL Server with CTEs, KPI modeling and data ingestion for CPI, RCA and Green Card.",
      keywords: ["SQL Server", "Banking analytics", "KPI", "Insurance", "Data ingestion"],
    },
  },
  {
    slug: "maib-amplitude-event-taxonomy",
    title: "Amplitude Event Taxonomy — maib",
    subtitle: t(
      "Product and funnel analytics across dev / staging / production",
      "Analiză de produs și de funnel pe dev / staging / producție",
    ),
    description: t(
      "Designed the Amplitude event taxonomy across dev, staging and production for product and funnel analytics, alongside Power BI reporting.",
      "Am proiectat taxonomia de evenimente Amplitude pe dev, staging și producție pentru analiza de produs și de funnel, alături de raportarea în Power BI.",
    ),
    context: t("Product analytics at maib.", "Analiza de produs la maib."),
    built: [
      t("Amplitude event taxonomy.", "Taxonomia de evenimente Amplitude."),
      t("Separate dev / staging / production environments.", "Medii separate de dev / staging / producție."),
      t("Product and funnel analytics; Power BI reporting.", "Analiză de produs și de funnel; raportare în Power BI."),
    ],
    stack: ["Amplitude", "Power BI"],
    integrations: [],
    role: t("Data Analyst at maib, Feb 2025 – Feb 2026.", "Data Analyst la maib, feb. 2025 – feb. 2026."),
    verification: [],
    tags: ["Amplitude", "Power BI", t("Funnel analytics", "Analiză de funnel")],
    category: "Data",
    image: "/images/projects/case-maib-amplitude.svg",
    featured: false,
    caseStudy: false,
    seo: {
      title: "Amplitude Event Taxonomy — maib",
      description: "Amplitude event taxonomy across dev, staging and production for product and funnel analytics, with Power BI reporting.",
      keywords: ["Amplitude", "Product analytics", "Funnels", "Power BI"],
    },
  },
  {
    slug: "infrastructure-production-support",
    title: "Infrastructure & Production Support",
    subtitle: t(
      "Mail, DNS, backups, servers and identity for several clients",
      "Mail, DNS, backup-uri, servere și identitate pentru mai mulți clienți",
    ),
    description: t(
      "Hands-on infrastructure work as a freelancer and subcontractor: incident diagnosis, off-site backups, a self-hosted CRM, server maintenance for a bank and Microsoft 365 identity.",
      "Lucru practic pe infrastructură, ca freelancer și subcontractor: diagnosticarea incidentelor, backup-uri off-site, un CRM self-hosted, mentenanța serverelor unei bănci și identitate Microsoft 365.",
    ),
    context: t(
      "Alongside product work I handle infrastructure and production support for clients — the part that keeps mail, data and servers running.",
      "Pe lângă munca de produs, mă ocup de infrastructură și suport de producție pentru clienți — partea care ține mailul, datele și serverele funcționale.",
    ),
    built: [
      t(
        "Diagnosed a mail outage on a CentOS 7 Postfix server down to a broken NS delegation at the .md registry and restored delivery; later migrated three domains from Postfix/Dovecot to Zoho Mail with aliases.",
        "Am diagnosticat o cădere de mail pe un server Postfix CentOS 7 până la o delegare NS greșită la registrul .md și am restabilit livrarea; ulterior am migrat trei domenii din Postfix/Dovecot în Zoho Mail, cu aliasuri.",
      ),
      t(
        "Automated off-site backups: daily SQL Server backups to Hetzner Object Storage with rclone and scheduled jobs, plus a 14-day lifecycle policy managed with AWS CLI.",
        "Am automatizat backup-urile off-site: backup-uri SQL Server zilnice în Hetzner Object Storage cu rclone și job-uri programate, plus o politică de retenție de 14 zile gestionată cu AWS CLI.",
      ),
      t(
        "Deployed self-hosted Bitrix24 on Oracle Linux 9 (BitrixEnv, Nginx, SSL, Cloudflare DNS) together with the vendor team.",
        "Am instalat Bitrix24 self-hosted pe Oracle Linux 9 (BitrixEnv, Nginx, SSL, Cloudflare DNS), împreună cu echipa furnizorului.",
      ),
      t(
        "Preventive maintenance and remediation on 6 Dell PowerEdge R740 servers for a commercial bank.",
        "Mentenanță preventivă și remediere pe 6 servere Dell PowerEdge R740 pentru o bancă comercială.",
      ),
      t(
        "Hybrid Microsoft 365 / Entra ID for a group of companies: AD sync, group-based licensing, MFA, on/offboarding.",
        "Microsoft 365 / Entra ID hibrid pentru un grup de companii: sincronizare AD, licențiere pe grupuri, MFA, onboarding și offboarding.",
      ),
      t(
        "Homelab on Proxmox VE (upgraded 8 → 9) with LXC services: Caddy, Uptime Kuma, Tailscale, AdGuard Home.",
        "Homelab pe Proxmox VE (actualizat 8 → 9) cu servicii LXC: Caddy, Uptime Kuma, Tailscale, AdGuard Home.",
      ),
    ],
    stack: ["CentOS 7", "Oracle Linux 9", "Postfix / Dovecot", "Nginx", "rclone", "AWS CLI", "Proxmox VE / LXC"],
    integrations: ["Zoho Mail", "Hetzner Object Storage", "Bitrix24", "Cloudflare DNS", "Microsoft 365 / Entra ID"],
    role: t("Freelance / subcontractor.", "Freelance / subcontractor."),
    verification: [
      t("Mail delivery restored after fixing the NS delegation.", "Livrarea mailului restabilită după corectarea delegării NS."),
      t(
        "Monthly SLA reporting for a government information system.",
        "Rapoarte SLA lunare pentru un sistem informațional de stat.",
      ),
    ],
    tags: ["Postfix", "DNS", "Hetzner", "rclone", "Bitrix24", "Entra ID", "Proxmox"],
    category: "Infra",
    image: "/images/projects/case-infrastructure.svg",
    featured: false,
    caseStudy: true,
    seo: {
      title: "Infrastructure & Production Support | Mail, DNS, Backups, Servers",
      description:
        "Postfix/DNS incident diagnosis, off-site SQL Server backups to Hetzner, self-hosted Bitrix24, Dell PowerEdge R740 maintenance for a bank and hybrid Microsoft 365 / Entra ID.",
      keywords: ["Infrastructure", "Postfix", "DNS", "Hetzner", "Bitrix24", "Entra ID", "Proxmox"],
    },
  },
  {
    slug: "den-van-logistic",
    title: "Den Van Logistic",
    subtitle: t("Website for a logistics company", "Site pentru o companie de logistică"),
    description: t(
      "Website for a logistics company serving clients in Poland, delivered through Xelak Technology.",
      "Site pentru o companie de logistică ce deservește clienți din Polonia, livrat prin Xelak Technology.",
    ),
    context: t("A logistics company serving clients in Poland.", "O companie de logistică ce deservește clienți din Polonia."),
    built: [t("Company website.", "Site-ul companiei.")],
    stack: [],
    integrations: [],
    role: XELAK_ROLE,
    verification: [],
    tags: [t("Website", "Site web"), t("Logistics", "Logistică")],
    category: "Product",
    image: "/images/projects/case-den-van-logistic.svg",
    featured: false,
    caseStudy: false,
    seo: {
      title: "Den Van Logistic | Website",
      description: "Website for a logistics company serving clients in Poland.",
      keywords: ["Website", "Logistics"],
    },
  },
  {
    slug: "smart-group",
    title: "Smart Group",
    subtitle: t("Websites and APIs for an agency's clients", "Site-uri și API-uri pentru clienții unei agenții"),
    description: t(
      "Websites and APIs for the agency's marketing clients, delivered through Xelak Technology.",
      "Site-uri și API-uri pentru clienții de marketing ai agenției, livrate prin Xelak Technology.",
    ),
    context: t("A marketing agency and its clients.", "O agenție de marketing și clienții ei."),
    built: [t("Websites and APIs for the agency's clients.", "Site-uri și API-uri pentru clienții agenției.")],
    stack: [],
    integrations: [],
    role: XELAK_ROLE,
    verification: [],
    tags: [t("Websites", "Site-uri web"), "APIs"],
    category: "Product",
    image: "/images/projects/case-smart-group.svg",
    featured: false,
    caseStudy: false,
    seo: {
      title: "Smart Group | Websites & APIs",
      description: "Websites and APIs for a marketing agency's clients.",
      keywords: ["Websites", "APIs", "Agency"],
    },
  },
];
