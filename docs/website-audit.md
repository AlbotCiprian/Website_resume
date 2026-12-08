# Audit conținut — ciprian-albot.dev vs. CV (Dec 2026)

> **Faza 0–1, fără modificări de cod.** Sursa de adevăr: [`docs/CV_SOURCE_OF_TRUTH.md`](CV_SOURCE_OF_TRUTH.md) + `Albot_Ciprian_CV_Software_Developer.pdf`.
> Data auditului: 08.12.2026 · commit auditat: `6012ae5` (identic cu deploy-ul de producție Vercel).
> Verificat pe cod (file:line) **și** pe site-ul live (`curl` pe `www.ciprian-albot.dev`).

**Severitate:** 🔴 CRITIC = afirmație falsă / interzisă în CV · 🟠 MARE = fapt greșit (titlu, firmă, dată, tehnologie) · 🟡 MEDIU = lipsă sau exagerare față de CV · ⚪ MIC = stil, consistență, cod mort.

---

## 0. Harta conținutului (unde stă fiecare text)

| Fișier | Ce conține | Folosit de |
|---|---|---|
| `content/profile.ts` | nume, titlu, locație, intro hero, about (3 paragrafe), skills (5 grupuri), „why choose me”, limbi, cale CV, avatar | Home (hero, about, tech stack), Resume, Footer |
| `content/experience.ts` | 9 roluri: rol, firmă, perioadă, bullets, tags | Home `#experience`, Resume |
| `content/projects.ts` | 13 proiecte (cards), SEO per proiect, link-uri demo/github | Home `#featured-projects`, `/projects`, JSON-LD ItemList |
| `content/clients.ts` | 9 logouri clienți (bandă „worked with”) | Home |
| `content/tech-partners.ts` | 23 logouri tehnologii/plăți/„certificări” | Home |
| `content/blog/*.mdx` | 4 articole | `/blog`, `/blog/[slug]`, Home |
| `lib/i18n.ts` | dicționar EN/RO pentru UI (titluri secțiuni, butoane, formulare) | tot site-ul |
| `lib/seo.ts` | `siteConfig` (title, description, ogImage), `personJsonLd`, `websiteJsonLd`, `articleJsonLd`, `projectsJsonLd` | layout, Home, Projects, Blog |
| `app/layout.tsx` | metadata globală (keywords, OG, Twitter) | tot site-ul |
| `app/page.tsx`, `app/resume/page.tsx`, `app/projects/page.tsx` | metadata per pagină; **Resume are educația hardcodată în EN** | — |
| `app/sitemap.ts`, `app/robots.ts` | sitemap (4 pagini statice + blog), robots `Allow: /` | — |
| **Hardcodat în componente** (încalcă regula „conținut doar în `content/`”) | | |
| `components/system/ReliabilityMetrics.tsx` | banda de KPI (4+, 12+, 99.97%, 4 limbi) | Home hero |
| `components/hero/HeroSection.tsx` | rol, regiune, ID operator, chips STATUS/MODE/REGION, „build 2026.05” | Home hero |
| `components/system/OperatorProfileCard.tsx` | ștampila „Verified · 2026”, ID implicit „OP-0419” | Home hero |
| `components/system/ArchitectureCanvas.tsx` | diagrama hero cu metrici (1.2k rps, BullMQ, 8 replicas…) | Home hero |
| `components/ArchitectureDiagram.tsx` | diagrama secundară (`system.blueprint.svg`) | Home `#about` |
| `components/TechStack.tsx` | descrierile grupelor de skills (EN only) | Home, Resume |
| `components/Footer.tsx` | URL GitHub/LinkedIn/telefon duplicate (nu vin din `profile.ts`) | tot site-ul |
| `public/resume/Albot-Ciprian-CV.pdf` | CV-ul descărcabil | buton „Download CV” |
| `public/og-image.png` (necomis) | imaginea de preview social | — |
| **Nu există:** `llms.txt`, `middleware.ts`, rute `/about` și `/contact` (sunt ancore `#about`, `#contact` pe Home), pagini de studiu de caz `/projects/[slug]` | | |

---

## 1. Experiență (`content/experience.ts`)

| # | Pagină / file:line | Text actual (scurt) | Problemă | Valoare din sursa de adevăr | Sev. |
|---|---|---|---|---|---|
| 1.1 | `experience.ts:29-31` | `id: "xelack-lead-developer"`, `company: "Xelack Technology"` | Typo interzis „Xelack” (apare și live) | **Xelak Technology SRL** | 🔴 |
| 1.2 | `experience.ts:30` | `role: "Lead Developer"` | Lipsește „Co-founder” | **Co-founder & Lead Developer** | 🟠 |
| 1.3 | `experience.ts:33` | `location: "Self-employed / Contract"` | Afirmație interzisă („Self-Employed”) | rol de co-fondator; fără „self-employed” | 🔴 |
| 1.4 | `experience.ts:32` | `Sep 2025 - Present` | Dată greșită | **Sep 2025 – Dec 2026** | 🟠 |
| 1.5 | `experience.ts:35-40` | bullets generice („Architect scalable backend systems…”) | Lipsesc: echipă de 5 dev, CI/CD GitHub Actions + GitLab CI, Grafana/Prometheus/Loki, Healthchecks.io, staging, site-ul firmei, 5 proiecte client | vezi CV § Xelak | 🟡 |
| 1.6 | `experience.ts:15-16` | `Senior Backend Developer` · `Corporate Man SRL` | Titlu și firmă incomplete | **Senior Backend Developer (Full Stack)** · **Corporate Man SRL – Corporate Man CRM** | 🟠 |
| 1.7 | `experience.ts:17` | `Feb 2026 - Present` | Dată greșită | **Feb 2026 – Dec 2026** | 🟠 |
| 1.8 | `experience.ts:26` | tags `["Node.js", "REST API", "PostgreSQL", …]` | **Tehnologie greșită**: Corporate Man e .NET (C#) + React | .NET (C#), React, PostgreSQL, Redis, Nginx, Docker, Grafana… | 🟠 |
| 1.9 | `experience.ts:20-25` | bullets generice | Lipsesc: CRM pentru piața RO, SmartBill, co-arhitectură, migrare MySQL→PostgreSQL, multi-tenancy, RBAC, audit trail, atașamente criptate, rolling deploy pe flotă VPS, Redis/Nginx, Grafana+Prometheus+Loki, DR cu failover Nginx | vezi CV § Corporate Man | 🟡 |
| 1.10 | `experience.ts:61` | `SaaS Project (Confidential)` | Numele real e public în CV | **SaaS Project AI Core XEL** | 🟠 |
| 1.11 | `experience.ts:62` | `Dec 2025 - Present` | Dată greșită | **Dec 2025 – Dec 2026** | 🟠 |
| 1.12 | `experience.ts:65-69` | „multi-tenant readiness”, „cloud-ready” | Lipsesc: platformă de agenți AI, LLM APIs, tool-calling, RAG, Node/TS/PostgreSQL, client pilot Instastore.md, data centre din Moldova | vezi CV § Xel | 🟡 |
| 1.13 | `experience.ts:45` | `role: "Lead Developer"` | Lipsește statutul | **Lead Developer (subcontractor)** | 🟠 |
| 1.14 | `experience.ts:47` | `Nov 2025 - Present` | Dată greșită (colaborarea s-a încheiat) | **Nov 2025 – Aug 2026** | 🟠 |
| 1.15 | `experience.ts:51` | „Built and **manage** an end-to-end marketplace platform” | Timp prezent + formulare de proprietar | „Designed full system architecture of the multi-vendor marketplace…” (client, nu proprietar) | 🟠 |
| 1.16 | `experience.ts:79-84` | 4 bullets maib | Lipsesc: a condus echipa de analiști, agregatorul asigurări/credite (SQL Server, CTE, KPI), CPI/RCA/Green Card, taxonomia Amplitude, Power BI | vezi CV § maib | 🟡 |
| 1.17 | `experience.ts:90` | `EXIMBANK - Intesa Sanpaolo` | Nume incomplet | **EXIMBANK – Bank of Intesa Sanpaolo** | ⚪ |
| 1.18 | `experience.ts:98` | „Containerized services with Docker and supported deployment stability improvements” | Nu e în CV în forma asta; lipsesc intranetul cu eLearning, arhitectura DR, colaborarea cu vendori la release-uri | vezi CV § Eximbank | 🟡 |
| 1.19 | `experience.ts:133` | `company: "Independent"` | Incomplet | **Independent / Subcontractor** | ⚪ |
| 1.20 | `experience.ts:140` | „Optimized relational databases for high-volume processing” | „high-volume” nu apare în CV | SQL Server + ASP.NET, REST APIs, ETL (Python, BI) | 🟡 |
| 1.21 | `experience.ts:137-142` | 4 bullets freelance | Lipsesc toate proiectele (Claroche, MegHome, Telegram, CrisRent, JBI, MasivCorp), plățile/curierii și infrastructura (Postfix/DNS, backup Hetzner, Bitrix24, Dell R740, M365/Entra ID, homelab Proxmox) | vezi CV § Freelance | 🟡 |
| 1.22 | `experience.ts:12-145` | ordinea: Corporate Man, Xelak, Instastore, SaaS… | Ordinea diferă de CV | Xelak → Corporate Man → Xel → Instastore → maib → Eximbank → Fujikura → Unifun → Freelance | ⚪ |
| 1.23 | `experience.ts` (toate) | separator `-`, `Chisinau` | Liniuța din CV e „–”; diacritice lipsă | `–`, `Chișinău` | ⚪ |

## 2. Ani de experiență

| # | Pagină / file:line | Text actual | Problemă | Sursa de adevăr | Sev. |
|---|---|---|---|---|---|
| 2.1 | `profile.ts:34` (Resume, live) | „Software engineer with **4+ years**… in banking and enterprise environments” | Contrazice CV-ul; lipsesc public-sector și e-commerce | „over **6 years**… banking, enterprise, public-sector and e-commerce” | 🔴 |
| 2.2 | `ReliabilityMetrics.tsx:18` (Home, live) | `4+` · „Years in production” | Idem | **6+** (din Sep 2020) | 🔴 |

## 3. Metrici și afirmații neverificabile

| # | Pagină / file:line | Text actual | Problemă | Propunere | Sev. |
|---|---|---|---|---|---|
| 3.1 | `ReliabilityMetrics.tsx:20` (live) | `99.97%` · „Uptime maintained · Critical banking workloads” | Interzis în CV | **Elimin.** Înlocuitor din CV: `5` · „Developers led” · „Xelak Technology” | 🔴 |
| 3.2 | `ReliabilityMetrics.tsx:19` (live) | `12+` · „Systems shipped” | Interzis | **Elimin.** Înlocuitor: `9` · „Roles since 2020” sau `25+` · „Programmatic SEO pages” (Instastore) — vezi întrebarea Q5 | 🔴 |
| 3.3 | `ReliabilityMetrics.tsx:21` (live) | `4` · „Languages spoken · RO · EN · RU · FR” | Franceza nu e în CV | `3` · „RO · EN C1 · RU C1” (dacă scoatem FR — Q2) | 🟠 |
| 3.4 | `ArchitectureCanvas.tsx:36` (live) | „API Gateway · v2.4 · 1.2k rps” | Interzis („v2.4”, „1.2K RPS”) | Etichetă fără cifre: „Nginx · reverse proxy, SSL” | 🔴 |
| 3.5 | `ArchitectureCanvas.tsx:39` (live) | „Queue · BullMQ · DLQ” | Interzis (BullMQ/DLQ neconfirmat) | Înlocuit cu nod real din CV: „Redis · cache, sessions” | 🔴 |
| 3.6 | `ArchitectureCanvas.tsx:40` (live) | „Workers · 8 replicas” | Interzis | „Docker · VPS fleet, rolling deploy” | 🔴 |
| 3.7 | `ArchitectureCanvas.tsx:41` | „PostgreSQL Cluster · primary + 2 replicas” | Cifră neconfirmată | „PostgreSQL · schema & migrations” | 🟠 |
| 3.8 | `ArchitectureCanvas.tsx:37-38` | „Auth · OAuth · JWT”, „Billing · idempotent” | OAuth/JWT/idempotency nu apar în CV | „Auth · RBAC, audit trail”, „Integrations · payments, couriers, SmartBill” | 🟡 |
| 3.9 | `ArchitectureCanvas.tsx:256-265` + `HeroSection.tsx:192` | „arch.live”, „v2026.05 · build a4f9c2”, titlu `system_architecture.svg` | Sugerează un sistem live real | Re-etichetare: „Reference architecture I design for” / „reference.arch” (fără „live”) + un nod „Monitoring · Grafana, Prometheus, Loki” | 🟠 |
| 3.10 | `ArchitectureCanvas.tsx:145` | `aria-label` menționează „queue, workers… PostgreSQL cluster” | Trebuie actualizat odată cu nodurile | — | ⚪ |
| 3.11 | `OperatorProfileCard.tsx:103` (live, randat „VERIFIED · 2026”) | ștampila „Verified · 2026” | Interzis | **Elimin** ștampila (sau Q6) | 🔴 |
| 3.12 | `HeroSection.tsx:187` + `OperatorProfileCard.tsx:41` (live) | `ID OP-0419` | Interzis | **Elimin** câmpul ID sau îl înlocuiesc cu ceva adevărat, ex. `EXP · 6+ YRS` (Q6) | 🔴 |
| 3.13 | `StatusPanel.tsx:27-28` | „99.97% UPTIME”, „38ms P50” | Cod mort (nefolosit), dar conține afirmațiile interzise | **Șterg componenta** | ⚪ |
| 3.14 | `ArchitectureDiagram.tsx:14-21` (Home `#about`) | noduri Queue / Workers / Billing / PostgreSQL Cluster | Aceeași arhitectură inventată, fără etichetă „referință” | Aceleași noduri ca 3.4–3.8 + titlu „reference architecture” | 🟡 |
| 3.15 | `HeroSection.tsx:170-171,186` | „MODE BACKEND · ARCHITECTURE”, „REGION EU · MD”, „Chișinău · EU” | Moldova nu e în UE; modul nu reflectă full stack | „MODE BACKEND · FULL STACK”, „REGION MD · REMOTE” (Q7) | 🟡 |
| 3.16 | „9 companies” (din prompt) | — | **Nu apare** nicăieri în cod sau live. Banda de clienți are 9 logouri, fără text numeric | Nimic de făcut | — |

## 4. Proiecte (`content/projects.ts`) — inexacte, lipsă sau duplicate

### 4a. Afirmații greșite sau exagerate în proiectele existente

| # | file:line | Text actual | Problemă | Sursa de adevăr | Sev. |
|---|---|---|---|---|---|
| 4.1 | `projects.ts:187`, `:210` | „**Independent** full-stack marketplace platform” | Interzis: Instastore e client, nu platforma lui Ciprian | „Multi-vendor marketplace for Movio Solution SRL (client), built as Lead Developer (subcontractor)” | 🔴 |
| 4.2 | `projects.ts:184-217` + `:447-483` | două card-uri Instastore (`instastore-marketplace` + `instastore-full-custom-ecommerce-architecture`) | Duplicat; al doilea spune „Full control over business logic” și „Lower operating costs vs SaaS” (neverificabil) | Un singur card Instastore, cu faptele din CV (Next.js, Node.js, PostgreSQL, Vercel + Neon + VPS, 25+ pagini SEO programatice, plăți, auth) | 🟠 |
| 4.3 | `projects.ts:70` | keyword SEO `"BullMQ"` (Telegram) | Interzis | elimin | 🔴 |
| 4.4 | `projects.ts:46-47` | „Queue and background job processing…”, „Operational monitoring bot with status, health, queue, jobs, and log commands” | CV spune doar „async processing”; botul de monitorizare nu apare la acest proiect | „onboarding bot, lesson delivery, conversion funnels, async processing, CRM lead sync” | 🟡 |
| 4.5 | `projects.ts:296-304` (Eximbank) | „Infrastructure migration… zero data loss”, „Database replication”, „RTO and RPO… validated”, „Linux hardening, monitoring, centralized logging”, „document storage with role-aware access” | Mult peste CV, care spune: intranet cu eLearning + „worked on the disaster-recovery architecture (Node.js, PostgreSQL, Docker, Linux)” | restrâns la CV (Q8) | 🟠 |
| 4.6 | `projects.ts:259`, `:264` (MegHome) | „thousands of SKUs”, „MAIB card payments and **cash-on-delivery**, plus **returns workflow**” | „thousands”, ramburs și retururi nu apar în CV; lipsește Poșta Moldovei | „large catalog, filters, promotions, admin panel, bank payment integration and Poșta Moldovei delivery” | 🟡 |
| 4.7 | `projects.ts:415`, `:425`, `:422` (Amplitude) | „MAIBank app”, „Data anonymization and PII filtering”, „credit funnel, insurance activation, payment flows” | Nu apar în CV | „Amplitude event taxonomy (dev / staging / production), product and funnel analytics” | 🟡 |
| 4.8 | `projects.ts:369-409` (Insurance pipeline) | „Cohort analysis”, „statistical aggregation” | Nu apar în CV; se suprapune cu agregatorul (4.9) | Contopit cu agregatorul: „data ingestion for CPI, RCA and Green Card” | 🟡 |
| 4.9 | `projects.ts:343-346` (Agregator) | „first policy detection per contract”, „Cancellation month index” | Detalii plauzibile, dar absente din CV | păstrez doar dacă le confirmi (Q8) | ⚪ |
| 4.10 | `projects.ts:485-516` | „Enterprise Workflow & Status Engine (In Progress)” | **Nu există în CV** | elimin sau îl mapez la Corporate Man CRM (Q9) | 🟠 |
| 4.11 | `projects.ts:168`, `:175` (site Xelak) | tags „GSAP”, „Framer Motion”; titlu „Xelak **Tech**” | GSAP/Framer nu apar în CV; numele firmei e Xelak Technology | „React, TailwindCSS, NestJS, Nodemailer” | ⚪ |
| 4.12 | `projects.ts:125-126`, `:142` (JBI) | „RO, EN, and RU”, „deployment on Vercel”, keyword „Next.js” | Nu apar în CV | „dental clinic booking and admin system (PostgreSQL)” | ⚪ |
| 4.13 | `projects.ts:228-230` (MasivCorp) | — | Lipsește elementul distinctiv din CV | „custom steel calculator” | ⚪ |
| 4.14 | `projects.ts:329`, `:365`, `:407`, `:443` | link „demo” spre `eximbank.md`, `maib.md/ro/asigurari`, `maibank.maib.md` | Proiectele sunt interne; link-ul „Visit website” sugerează că sistemul e vizibil acolo | elimin `demo` la proiectele interne (Q10) | 🟡 |
| 4.15 | `projects.ts:179`, `:215`, `:249` | `github: "https://github.com/AlbotCiprian"` | Link generic de profil prezentat ca repo al proiectului | elimin | ⚪ |
| 4.16 | rezumatele de impact (`impact[]`, toate proiectele) | „Improved conversion readiness”, „Lower latency”, „Faster rollout”… | Rezultate neverificabile (fără cifre, dar nici în CV) | rescriu ca fapte („What I built”), fără promisiuni de impact | ⚪ |

### 4b. Proiecte din CV care lipsesc de pe site

| # | Proiect (CV) | Ce trebuie să conțină (doar din CV) | Sev. |
|---|---|---|---|
| 4.17 | **Corporate Man CRM** | CRM pentru construcții/utilități din RO; .NET (C#) REST API, React + teste front-end; MySQL→PostgreSQL; multi-tenancy, RBAC, audit trail, atașamente criptate; SmartBill; Docker, CI/CD, rolling deploy pe flotă VPS; Redis, Nginx; Grafana + Prometheus (RPS, throughput) + Loki, boți de monitorizare; DR cu failover Nginx | 🟠 |
| 4.18 | **Xel — AI Core** | platformă multi-tenant de agenți AI; LLM APIs, tool-calling, RAG; Node.js/TS/PostgreSQL; pilot Instastore.md (vânzări pe Instagram); data centre din Moldova | 🟠 |
| 4.19 | **Registrul Fermierului** (Ministerul Agriculturii) | subcontract de 3 luni ca Java developer; API versioning, clean-code, integrări cu API-uri de stat; mentenanță sub contract public | 🟠 |
| 4.20 | **Sky With Class** | automatizare CRM, contabilitate, fluxuri interne; contribuție la API-ul backend (.NET / C#) al ERP-ului intern | 🟡 |
| 4.21 | **Tineret360** (Agenția Națională pentru Tineret) | chestionar, motor de scoring, hartă a localităților din Moldova, CMS de admin | 🟡 |
| 4.22 | **Den Van Logistic** | site pentru o firmă de logistică cu clienți în Polonia | ⚪ |
| 4.23 | **Smart Group** | site-uri și API-uri pentru clienții de marketing ai agenției | ⚪ |
| 4.24 | **Claroche** | marketplace construit de la zero: Node.js, Prisma, PostgreSQL; API de plată al băncii + livrare poștală | 🟡 |
| 4.25 | **Infrastructură & suport producție** (un card „Infra”) | incident mail Postfix → delegare NS greșită la registrul .md, migrare 3 domenii la Zoho; backup SQL Server → Hetzner Object Storage (rclone, 14 zile, AWS CLI); Bitrix24 self-hosted pe Oracle Linux 9; 6× Dell PowerEdge R740 pentru o bancă comercială; M365 / Entra ID hibrid; homelab Proxmox | 🟡 |

## 5. Skills și logouri tehnologii

| # | file:line | Constatare | Sursa de adevăr | Sev. |
|---|---|---|---|---|
| 5.1 | `profile.ts:54-111` | Doar 5 grupuri (Backend, Databases, Data & Automation, Infrastructure, Testing). Lipsesc grupurile **Frontend, Monitoring, Payments & Integrations, AI Engineering, Systems admin, Collaboration** | 11 grupuri canonice din CV | 🟠 |
| 5.2 | `profile.ts:58-64` | Backend fără .NET (C#)/ASP.NET Core, Java, NestJS, Prisma, TypeScript, REST versioning, RBAC, audit trails | CV § Skills/Backend | 🟠 |
| 5.3 | `profile.ts:96-98` | „CI/CD **Concepts**”, „Monitoring **Basics**” | Subevaluează: CV are GitHub Actions, GitLab CI, rolling deploy, Grafana/Prometheus/Loki | 🟡 |
| 5.4 | `profile.ts:70-76` | Databases fără Redis, MySQL, Neon, migrarea MySQL→PostgreSQL | CV § Databases | 🟡 |
| 5.5 | `TechStack.tsx:24-50` | `GROUP_META` are doar cele 5 grupuri; grupurile noi ar cădea pe `FALLBACK` („mod_misc.so”) | trebuie adăugate meta pentru grupurile noi (doar date, același design) | ⚪ |
| 5.6 | `tech-partners.ts:35` | „Amex SafeKey · 3-D secure” | Nu apare în CV → elimin | 🟠 |
| 5.7 | `tech-partners.ts:44` | „Certified Partner · certification” | Nu apare în CV → elimin | 🟠 |
| 5.8 | `tech-partners.ts:43` + `i18n.ts:62-63,267-268` | „Apple Developer · certification”; titlu bandă „…& certifications” | CV nu are certificări; Apple Developer e contul pentru Apple Pay direct | tag „payments” și titlu „stack & integrations” | 🟡 |
| 5.9 | `tech-partners.ts` | **Lipsesc logouri:** .NET/C#, Java, NestJS, Nginx, GitHub Actions, Grafana, Prometheus, Loki, Healthchecks.io, Stripe, maib (e-commerce), Nova Poshta, DHL, Poșta Moldovei, SmartBill, Linux, Hetzner, Neon, Python, Power BI, Tableau | CV § Skills | 🟡 |
| 5.10 | `clients.ts:37-40`, `:47-51` | Claroche tag „retail”, Sky With Class tag „aviation” | CV: Claroche = marketplace; domeniul Sky With Class nu e specificat (CV: CRM/contabilitate/ERP) | Q3 | ⚪ |
| 5.11 | `clients.ts` | Lipsesc din bandă: Eximbank, Corporate Man, Instastore, Agenția Națională pentru Tineret, MasivCorp, Xelak | doar cu acordul tău pentru logouri (Q3) | 🟡 |

## 6. Limbi

| # | file:line | Text actual | Problemă | Sursa de adevăr | Sev. |
|---|---|---|---|---|---|
| 6.1 | `profile.ts:147` + `ReliabilityMetrics.tsx:21` | „French (B1)” / „RO · EN · RU · FR” | Franceza nu e în CV — **semnalez, nu decid** (Q2) | RO nativ, EN C1 (Advanced), RU C1 (Fluent) | 🟡 |
| 6.2 | `profile.ts:145-146` | „English (C1)”, „Russian (C1)” | Lipsesc calificativele din CV | „English C1 (Advanced)”, „Russian C1 (Fluent)” | ⚪ |

## 7. Paritate i18n EN / RO

| # | file:line | Constatare | Sev. |
|---|---|---|---|
| 7.1 | `lib/i18n.ts:217-420` | **Tot dicționarul RO e fără diacritice**: „Acasa”, „Descarca CV”, „Romana”, „Experienta”, „sisteme backend de nivel bancar si platforme”… (~120 de șiruri) | 🟠 |
| 7.2 | `content/experience.ts`, `content/projects.ts`, `content/profile.ts` (about, skills, whyChooseMe, limbi) | **Există doar în EN.** Un vizitator pe RO vede titluri RO, dar toată experiența, proiectele și „about” în engleză | 🟠 |
| 7.3 | `app/resume/page.tsx:99-100` | Educația e hardcodată în EN în componentă („Database Administration focus”, „part-time”) — nu e nici în `content/`, nici în i18n | 🟡 |
| 7.4 | `components/TechStack.tsx:28-55` | Descrierile grupelor („Service contracts, secure flows…”) — doar EN, hardcodate | 🟡 |
| 7.5 | `HeroSection.tsx:169-171,185-186`, `OperatorProfileCard.tsx`, `ReliabilityMetrics.tsx:18-21` | Etichete hero și KPI — doar EN, hardcodate | 🟡 |
| 7.6 | `i18n.ts:40,188` / `:245,393` | `hero.eyebrow` și `resumePage.title` = titlul vechi în ambele limbi | 🟠 (vezi 9.1) |
| 7.7 | Metadata (`app/*/page.tsx`, `lib/seo.ts`) | Doar EN; `<html lang>` vine din cookie, dar nu există hreflang și nici URL-uri per limbă (planificat în `SEO-AI-DISCOVERABILITY-PLAN.md` § Faza 5) | ⚪ |
| 7.8 | Texte decorative de terminal (BootSequence, LoadingScreen, `$ cat about.md`, `system online`) | EN în ambele limbi — **acceptabil ca element de stil** (comenzi de terminal), recomand să rămână așa | — |

## 8. Download CV

| # | file:line | Constatare | Sev. |
|---|---|---|---|
| 8.1 | `public/resume/Albot-Ciprian-CV.pdf` | **CV-ul vechi** (13.05.2026, MD5 `ee50927b…`, identic cu cel live). CV-ul nou nu e în repo | 🔴 |
| 8.2 | `HeroSection.tsx:135`, `app/resume/page.tsx:47` | `target="_blank"` fără atribut `download`; Vercel servește `Content-Disposition: inline` → se deschide în tab, nu se descarcă | ⚪ |
| 8.3 | cache | Vercel trimite `Cache-Control: public, max-age=0, must-revalidate`, deci înlocuirea fișierului la aceeași cale e preluată imediat. Un `?v=2026-12` în `profile.resumePath` e totuși util pentru cache-urile externe (LinkedIn, crawlere) | ⚪ |
| 8.4 | denumire | `Albot-Ciprian-CV.pdf` e o denumire bună și neutră. Recomand **să rămână aceeași cale** (link-urile vechi deja distribuite continuă să funcționeze) | — |

## 9. SEO și metadata

| # | file:line | Text actual | Problemă | Sursa de adevăr / propunere | Sev. |
|---|---|---|---|---|---|
| 9.1 | `lib/seo.ts:9,66`, `app/page.tsx:7`, `i18n.ts:40,188,245,393`, `HeroSection.tsx:185` | „Senior Backend Engineer & Systems Architect” | Titlul din CV e altul | **Senior Backend & Full Stack Engineer** (+ „Node.js · TypeScript · .NET” acolo unde e loc) | 🟠 |
| 9.2 | `lib/seo.ts:15` (necomis) vs. live | live: `og:image = /images/projects/saas-core.svg` | SVG nu se randează pe LinkedIn/X/Facebook. Reparația (`og-image.png`) e doar locală | se comite în sprint | 🟠 |
| 9.3 | `public/og-image.png` (necomis) | imaginea scrie „Senior Backend Engineer & Systems Architect”, „banking-grade systems” | Titlu vechi pe imaginea care ar urma să intre live | regenerez din `docs/og-template.html` cu titlul nou | 🟠 |
| 9.4 | `lib/seo.ts:11`, `app/page.tsx:9`, `app/layout.tsx:36-42` | description „Premium backend engineering portfolio… banking-grade systems”; keywords fără .NET/Full Stack | Nealiniat cu CV | description din primul paragraf al profilului din CV; keywords din headline | 🟡 |
| 9.5 | `lib/seo.ts:61-81` (live) | JSON-LD `Person`: `jobTitle` vechi; fără `worksFor`, `address`, `knowsLanguage`, `alumniOf`; `knowsAbout` doar 5 itemi | Incomplet | `jobTitle` nou; `worksFor` = Xelak Technology SRL; `address` Chișinău, MD; `knowsLanguage` ro/en/ru; `alumniOf` CEITI, USM; `knowsAbout` din skills. **Generat din `content/`**, nu hardcodat | 🟡 |
| 9.6 | `app/resume/page.tsx` | Fără JSON-LD | Pagina cea mai importantă pentru recrutori e invizibilă semantic | `ProfilePage` + `Person` | 🟡 |
| 9.7 | `/llms.txt` | 404 live | Lipsește | generat din `content/` (comun cu planul SEO § Faza 2) | 🟡 |
| 9.8 | `app/robots.ts` | `Allow: /` | Funcțional. Taxonomia de boți e acoperită de `SEO-AI-DISCOVERABILITY-PLAN.md` — **în afara acestui sprint** | — | — |
| 9.9 | `app/sitemap.ts:13…` | `lastModified: new Date()` la fiecare build | Dată falsă de modificare (minor); paginile noi de studiu de caz trebuie adăugate | — | ⚪ |
| 9.10 | `app/projects/page.tsx:12` | OG image `eximbank-enterprise.webp` | Imagine a unui proiect intern al băncii ca preview al paginii Projects | folosesc `og-image.png` | ⚪ |
| 9.11 | `lib/seo.ts:144` | `url: /projects#slug` în ItemList | Ancorele există (`ProjectCard.tsx:82` `id={project.slug}`), dar nu sunt pagini indexabile | URL-uri reale `/projects/[slug]` după sprint | ⚪ |

## 10. Blog

| # | Articol | Constatare | Sev. |
|---|---|---|---|
| 10.1 | `building-banking-grade-node-apis.mdx` | Checklist generic (validare, idempotency, loguri). **Nu contrazice CV-ul**; nu afirmă metrici | — |
| 10.2 | `designing-modular-service-boundaries.mdx` | Generic, fără afirmații despre sine | — |
| 10.3 | `shipping-from-vps-to-cloud-ready-architecture.mdx` | Generic; **coerent** cu CV (VPS, monitoring, staging) | — |
| 10.4 | `sql-performance-playbook-real-systems.mdx` | Generic | — |
| 10.5 | toate | Copertele sunt SVG (`/images/projects/*.svg`) → `og:image` pentru articole e SVG (aceeași problemă ca 9.2) | ⚪ |

**Concluzie blog:** niciun articol nu contrazice CV-ul. Nu trebuie rescris nimic, doar imaginile OG.

## 11. Calitatea codului (observat în timpul auditului)

| # | Unde | Constatare | Sev. |
|---|---|---|---|
| 11.1 | `components/system/StatusPanel.tsx` | Nefolosit; conține „99.97% UPTIME”, „38ms P50” | ⚪ |
| 11.2 | `components/Background3D.tsx`, `ThemeToggle.tsx`, `AnimatedText.tsx`, `hero/HeroPortrait.tsx` | Nefolosite (CLAUDE.md încă descrie fundalul Three.js ca activ) | ⚪ |
| 11.3 | `profile.ts:26-32` `heroKeywords`, `:151` `architectureCard`, `i18n.ts` `hero.keywords`, `footer.newsletter*`, `common.scrollToExplore`, `common.allPages` | Date nefolosite | ⚪ |
| 11.4 | `profile.ts:112-142` vs `i18n.ts:111-136` | Textele „why choose me” sunt duplicate (profile + i18n EN) | ⚪ |
| 11.5 | `Footer.tsx:40-41,91-96`, `lib/seo.ts:69-72` | URL-urile GitHub/LinkedIn și telefonul sunt hardcodate în 3 locuri, în loc să vină din `profile.socials` / `profile.phone` | ⚪ |
| 11.6 | `public/images/InstaStore _ Marketplace Curated - 13 May 2026.mp4` (15.8 MB) | Nefolosit (se folosește varianta „(1)”) | ⚪ |
| 11.7 | `public/images/avatar.svg`, `logo_portret.jpeg`, `xelak_logo.png`, `projects/freelance-suite.svg`, `instastore*.svg/webp` (3), `public/{file,globe,next,vercel,window}.svg` | Imagini nefolosite | ⚪ |
| 11.8 | `public/images/Crisrent_video.mp4` (23.5 MB), `Bot_video.mp4` (8.4 MB) | Grele; `preload="metadata"` limitează impactul, dar fișierele merită comprimate (în afara sprintului de conținut) | ⚪ |
| 11.9 | nume de fișiere cu spații în `public/images/` | `InstaStore _ Marketplace … (1).mp4` — fragil în URL-uri | ⚪ |
| 11.10 | `content/clients.ts:1`, `tech-partners.ts:1` | Datele importă un tip dintr-o componentă (`@/components/system/CompanyLogosMarquee`) — dependență inversă content → UI | ⚪ |
| 11.11 | Accesibilitate | `OperatorProfileCard` alt = „Albot Ciprian portrait” (OK); `ArchitectureCanvas` aria-label descrie noduri inventate (3.10); logourile au `alt={name}` (OK) | ⚪ |
| 11.12 | Consola browserului, contrastul | **Neverificate în această fază** (fazele 0–2 sunt read-only, fără server de dev). Intră în QA (sprint T12) | — |

---

## 12. Rezumat

| Severitate | Număr | Exemple |
|---|---|---|
| 🔴 CRITIC | 14 | Xelack, Self-employed, 4+ ani (×2), 99.97%, 12+, 1.2k rps / v2.4, BullMQ (×2), 8 replicas, VERIFIED, OP-0419, Instastore „independent”, CV vechi |
| 🟠 MARE | 29 | titluri/date greșite (Corporate Man, Xelak, Xel, Instastore), Corporate Man pe „Node.js” în loc de .NET, headline vechi, RO fără diacritice, conținut doar EN, proiecte lipsă (Corporate Man CRM, Xel, Registrul Fermierului) |
| 🟡 MEDIU | 32 | bullets incomplete, exagerări la Eximbank/MegHome/Amplitude, logouri lipsă, JSON-LD incomplet, llms.txt lipsă |
| ⚪ MIC | 30+ | cod mort, duplicate, separatori, imagini nefolosite |

**Pe scurt:** site-ul spune „4+ ani, Senior Backend Engineer & Systems Architect, Node.js”. CV-ul spune „6+ ani, Senior Backend & Full Stack Engineer, Node.js · TypeScript · **.NET**”, cu co-fondarea Xelak, Corporate Man CRM și proiecte pentru sectorul public. Cele mai vizibile neconcordanțe sunt pe Home, deasupra fold-ului: KPI, diagrama, cardul de profil.

---

## 13. Întrebări pentru tine (sursa de adevăr nu acoperă aceste puncte)

| # | Întrebare | Recomandarea mea |
|---|---|---|
| Q1 | Ce titlu apare în hero (spațiul e mic)? | Hero: „Senior Backend & Full Stack Engineer”. SEO title: „Albot Ciprian — Senior Backend & Full Stack Engineer (Node.js · TypeScript · .NET)” |
| Q2 | Franceza (B1): o păstrez sau o scot? | O scot, ca site-ul să corespundă 1:1 cu CV-ul |
| Q3 | Ce nume și logouri de clienți am voie să arăt public? În special: Ministerul Agriculturii (stemă de stat), Eximbank, Corporate Man, Instastore/Movio, Agenția Națională pentru Tineret, Sky With Class (și ce domeniu are — „aviation” e corect?) | Doar cele confirmate de tine. Pentru instituțiile de stat, nume fără stemă oficială |
| Q4 | Pentru rolurile încheiate în Dec 2026 afișez exact „Dec 2026” sau „Present”? | Exact ca în CV („Sep 2025 – Dec 2026”) — promptul tău cere potrivire exactă |
| Q5 | Banda KPI (4 celule): ce cifre din CV pun? | `6+` ani · `5` dezvoltatori conduși · `9` roluri (2020–2026) · `3` limbi. Toate verificabile din CV |
| Q6 | Ștampila „VERIFIED” și ID-ul „OP-0419” sunt decor. Le scot complet sau pun ceva adevărat în loc? | Scot ștampila; în câmpul ID pun `EXP · 6+ YRS` (designul rămâne identic) |
| Q7 | Eticheta de regiune: „EU · MD” e inexactă (Moldova nu e în UE). Ce vrei? | „MD · REMOTE” |
| Q8 | Detaliile din proiecte care nu sunt în CV (Eximbank: replicare, RTO/RPO, Linux hardening; MegHome: ramburs, retururi, „mii de SKU”; Amplitude: „MAIBank app”, filtrare PII; agregator: „first policy detection”; JBI: RO/EN/RU; Telegram: botul de monitorizare). Le confirmi sau le scot? | Le scot pe toate pe care nu le confirmi explicit |
| Q9 | „Enterprise Workflow & Status Engine (In Progress)” — ce este? Face parte din Corporate Man CRM? | Îl elimin și îl acopăr prin studiul de caz Corporate Man CRM |
| Q10 | Link-urile „Visit website” spre maib.md / eximbank.md / maibank pentru proiecte interne: le păstrez? | Le scot (sistemele interne nu sunt vizibile acolo) |
| Q11 | Ce proiecte apar primele (featured pe Home)? | 1. Corporate Man CRM · 2. Xel AI Core · 3. Instastore (client) · 4. Registrul Fermierului · 5. MegHome · 6. Claroche. Restul doar în `/projects` |
| Q12 | Creez pagini separate de studiu de caz (`/projects/[slug]`)? Acum există doar card-uri | Da: refolosesc componentele existente (`Section`, `TerminalWindow`) și adaug pagini indexabile pentru SEO |
| Q13 | Link-ul public spre botul Telegram (`t.me/allengual_english_bot`) și spre `registrulfermierilor.gov.md` — am voie să le afișez? | Da pentru site-ul public al statului; botul doar dacă clientul e de acord |
| Q14 | CV-ul include adresa (Str. Mihail Lomonosov 38). O pun pe site? | **Nu** — pe site rămâne doar „Chișinău, Moldova” (confidențialitate) |
