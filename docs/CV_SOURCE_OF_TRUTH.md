# CV Source of Truth — Albot Ciprian (Dec 2026)

This file is the ONLY source of facts for the website. Every role, date, project, metric and technology on the site must match this file and the attached CV PDF (`Albot_Ciprian_CV_Software_Developer.pdf`). If the site says something that is not here, it must be removed or flagged — never invented.

## Identity
- Name: Albot Ciprian
- Headline: Senior Backend & Full Stack Engineer | Node.js · TypeScript · .NET | PostgreSQL | Docker · Nginx · CI/CD | Monitoring
- Location: Chișinău, Moldova
- Phone: +373 68968633 · Email: albotciprian05@gmail.com
- Links: https://www.ciprian-albot.dev/ · https://github.com/AlbotCiprian/ · LinkedIn: Albot Ciprian
- Languages: Romanian (native), English C1 (advanced), Russian C1 (fluent)
- Experience: 6+ years (since Sep 2020)

## Profile (canonical text)
Software engineer with over 6 years of progressive experience across data analytics, database engineering and backend and full stack development in banking, enterprise, public-sector and e-commerce environments.

I started with data teams (analytics, SQL optimization, ETL automation) and moved into backend development in banking at Eximbank – Intesa Sanpaolo and maib, working on production APIs, the MIA instant payments integration and insurance data integrations.

Today I build and run production systems end to end: Node.js / TypeScript and .NET (C#) APIs, React front ends, PostgreSQL schemas and migrations, integrations with payment providers, couriers, accounting and state systems, and deployments on Linux with Docker, Nginx and CI/CD. I standardized deployment, monitoring and log analysis (GitHub Actions, GitLab CI, Grafana, Prometheus, Loki, Healthchecks.io) across several products, which reduced incidents and made releases faster.

As co-founder and Lead Developer at Xelak Technology I lead a team of 5 developers and delivered projects for the Ministry of Agriculture, the National Youth Agency and private clients. I use AI coding agents daily for code analysis, debugging and test automation, and I review and test everything they produce.

## Work experience (reverse chronological, exact dates)

### Co-founder & Lead Developer — Xelak Technology SRL — Sep 2025 – Dec 2026
- Led a team of 5 developers: architecture decisions, code review practices, clean-code standards and the release process.
- Standardized deployment and monitoring across company projects: CI/CD on GitHub Actions and GitLab CI (Docker → VPS → Nginx), Grafana dashboards with Prometheus metrics and Loki logs, Healthchecks.io for scheduled jobs, live alerts and staging environments mirroring production — fewer incidents and faster deployments.
- Built the company website (React, TailwindCSS, NestJS, Nodemailer).
- Client projects delivered through Xelak:
  - Ministry of Agriculture – Registrul Fermierului (registrulfermierilor.gov.md): 3-month subcontract as Java developer — support and workflow tasks, API versioning and clean-code standardization on the farmers' registry API, integrations with state APIs; ongoing maintenance under a public contract.
  - Sky With Class: analysed and automated CRM, accounting and internal workflows; contributed to the backend API (.NET / C#) of the company's internal ERP.
  - Tineret360 for the National Youth Agency: survey, scoring engine and map of Moldovan localities with an admin CMS.
  - Den Van Logistic: website for a logistics company serving clients in Poland.
  - Smart Group: websites and APIs for the agency's marketing clients.

### Senior Backend Developer (Full Stack) — Corporate Man SRL – Corporate Man CRM — Feb 2026 – Dec 2026
- Developed Corporate Man CRM, a custom CRM for the Romanian market (construction and utilities companies) with many interconnected business flows and custom APIs, integrated with Romanian accounting through SmartBill.
- Co-designed the system architecture together with a second senior engineer.
- Full stack: REST API in .NET (C#), React front end and front-end tests, database design.
- Migrated the database from MySQL to PostgreSQL in the first months; multi-tenancy, RBAC, audit trail and encrypted attachments.
- Dockerized the services, built CI/CD pipelines and rolling deployments across a fleet of VPS servers, one server at a time.
- Integrated Redis and Nginx; Grafana with Prometheus server metrics (RPS, read/write throughput), Loki logs, uptime and monitoring bots and alerts.
- Disaster recovery with Nginx-based failover and port switching.

### Product Architect & Backend Developer — SaaS Project AI Core XEL — Dec 2025 – Dec 2026
- Architecture of Xel, a multi-tenant AI business-agent platform: LLM APIs, tool-calling agents, RAG / semantic search.
- Backend logic and database modeling (Node.js, TypeScript, PostgreSQL), modular service-based structure.
- Pilot client Instastore.md: automation of its Instagram sales process.
- Deployed on servers in a Moldovan data centre, cloud-ready deployment model.

### Lead Developer (subcontractor) — Movio Solution SRL "Instastore.md" — Nov 2025 – Aug 2026
- Full system architecture of the multi-vendor marketplace (Next.js, Node.js, PostgreSQL).
- Marketplace logic (sellers, orders, products, roles), payment flows and authentication.
- Infrastructure Vercel + Neon + VPS; SEO landing architecture (25+ programmatic pages).
- Automated the client's internal processes.
- NOTE: Instastore is a CLIENT. Ciprian is NOT its founder/owner. Never call it "my own platform" or "independent marketplace I own".

### Data Analyst — maib — Feb 2025 – Feb 2026
- Led a team of data analysts; automated data workflows (Python + SQL) for banking product analytics.
- Insurance and loans aggregator on SQL Server (CTEs, KPI modeling), data ingestion for CPI, RCA and Green Card.
- Amplitude event taxonomy (dev / staging / production), product and funnel analytics; Power BI reporting.
- Validation and reconciliation checks; resolved data inconsistencies at database level with IT teams.
- Optimized SQL queries and reporting datasets.

### Middle Software Developer — EXIMBANK – Bank of Intesa Sanpaolo — Apr 2024 – Feb 2025
- Backend services/APIs for mobile and web banking.
- MIA payment integration, secure transaction flows.
- Intranet with eLearning module (courses, assessments, progress tracking); disaster-recovery architecture (Node.js, PostgreSQL, Docker, Linux).
- Analytics extracts (Python/SQL); automated QA (Appium/Selenium).
- Integrations and production releases with vendors and internal teams.

### IT Manager — Fujikura Automotive Europe — Feb 2024 – Apr 2024
- Disaster recovery processes for production-critical IT systems; local servers and IT infrastructure.

### Data Analytics Manager — Unifun International — Mar 2023 – Dec 2023
- Analytics server administration, ETL optimization for real-time aggregation.
- Tableau dashboards and Tableau server; Python sync scripts; Grafana monitoring; coordinated the analytics team.

### Freelance Software & Data Solutions Architect — Independent / Subcontractor — Sep 2020 – Present (Remote)
- Backend systems and database-driven apps (SQL Server, ASP.NET); REST APIs; ETL pipelines and reporting (Python, BI).
- Selected e-commerce & web platforms:
  - Claroche: custom marketplace built from scratch on Node.js, Prisma and PostgreSQL, integrated with the bank's payment API and postal delivery.
  - MegHome: custom home & living e-commerce (Next.js, PostgreSQL) — large catalog, filters, promotions, admin panel, bank payment integration and Poșta Moldovei delivery.
  - Telegram Learning & CRM Automation (Node.js): onboarding bot, lesson delivery, conversion funnels, async processing, CRM lead sync.
  - CrisRent: photo/video equipment rental platform with availability-based booking and admin panel.
  - JBI Smile Design: dental clinic booking and admin system (PostgreSQL).
  - MasivCorp: multilingual industrial platform with a custom steel calculator (Next.js).
  - Payment integrations: maib e-commerce and Pay Link, Mastercard e-commerce, Apple Pay (direct, Apple Developer), Stripe. Couriers: Poșta Moldovei, Nova Poshta, DHL.
- Selected infrastructure & production support:
  - Mail outage on CentOS 7 Postfix traced to a broken NS delegation at the .md registry; migrated three domains from Postfix/Dovecot to Zoho Mail.
  - Daily SQL Server backups to Hetzner Object Storage (rclone + scheduled jobs), 14-day lifecycle policy via AWS CLI.
  - Self-hosted Bitrix24 on Oracle Linux 9 (BitrixEnv, Nginx, SSL, Cloudflare DNS).
  - Maintenance and remediation on 6 Dell PowerEdge R740 servers for a commercial bank; monthly SLA reporting for a government information system.
  - Hybrid Microsoft 365 / Entra ID: AD sync, group-based licensing, MFA, on/offboarding.
  - Homelab on Proxmox VE (8 → 9) with LXC: Caddy, Uptime Kuma, Tailscale, AdGuard Home.

## Skills (canonical groups)
- Backend: Node.js, TypeScript, NestJS, Prisma ORM, .NET (C#) – ASP.NET Core Web API, Java (enterprise API support), REST API design & versioning, external & state API integrations, modular architecture / microservices, RBAC, audit trails, error handling & structured logging
- Frontend: React, Next.js, TailwindCSS, admin panels / CRM & ERP interfaces, front-end testing (React)
- Databases: PostgreSQL (Neon, self-hosted), schema design & migrations, MySQL → PostgreSQL migration, indexing & query optimization, Redis, SQL Server (T-SQL), Oracle (PL/SQL), MySQL, MongoDB
- Infrastructure & DevOps: Linux (CentOS, Oracle Linux, AlmaLinux), Docker, Nginx (reverse proxy, SSL, failover), GitHub Actions, GitLab CI, rolling deployments on a VPS fleet, staging mirroring production, release & rollback, disaster recovery, DigitalOcean, Hetzner, Vercel, Neon, Cloudflare DNS, Proxmox VE / LXC
- Monitoring: Grafana, Prometheus, Loki, Healthchecks.io, Uptime Kuma, monitoring bots, log & error analysis, incident response
- Payments & integrations: maib e-commerce, maib Pay Link, Mastercard, Visa, Apple Pay (direct), Google Pay, Stripe, MIA, Poșta Moldovei, Nova Poshta, DHL, SmartBill, state APIs, Telegram Bot API, Instagram, CRM / Bitrix24
- AI engineering: LLM APIs (OpenAI, Claude), RAG / semantic search, tool-calling agents, Claude Code, AI-assisted debugging & testing, review of AI output
- Data: Python (Pandas, SQLAlchemy), ETL, data reconciliation, Power BI, Tableau, Amplitude, Excel reporting
- Testing: Selenium, Appium, Postman, API testing
- Systems admin: Postfix/Dovecot, Zoho Mail, DNS, Microsoft 365 / Entra ID, Dell PowerEdge
- Collaboration: Git (GitHub, GitLab), Agile/Scrum, team leadership (5 developers), technical documentation

## NOT true / not to be claimed anywhere
- BullMQ / DLQ / queue workers in production (not confirmed) — remove from diagrams or mark the diagram as an illustrative reference architecture.
- Unsourced metrics: "1.2K RPS", "8 replicas", "99.97% uptime", "12+ systems delivered", "API Gateway v2.4", "VERIFIED 2026" badge, "ID OP-0419". Remove, or keep only if Ciprian confirms them.
- "Self-Employed" at Xelak (he is co-founder & Lead Developer).
- "Xelack" spelling — always "Xelak Technology".
- Instastore as his own platform.
- 1C experience (none).

## Education
- CEITI (Centre of Excellence in Informatics and IT), Chișinău — 2019–2023 — professional development in Database Administration
- USM (Moldova State University), Chișinău — part-time, 4th year, Applied Information Science
