# Sprint — sincronizare site ↔ CV (Dec 2026)

> **Faza 2: plan, fără cod.** Se bazează pe [`website-audit.md`](website-audit.md) (numerele `#x.y` trimit la constatările de acolo).
> Branch: `content/cv-sync-2026-12` · **niciun commit pe `main`** (main = producție).
> Regulă de bază: se schimbă **date și texte**, nu designul. Componentele, fonturile, culorile și animațiile rămân aceleași.

---

## 1. Arhitectura conținutului — o singură sursă tipizată

### 1.1 Decizie: rămânem în `content/`, nu creăm `src/data/`

Promptul sugera `src/data/*.ts`. Repo-ul are deja `content/` ca sursă de adevăr (CLAUDE.md, README, toate importurile `@/content/*`). Un al doilea folder ar însemna exact drift-ul pe care vrem să-l eliminăm. **Extindem `content/`**, nu îl dublăm.

```text
content/
  l10n.ts          NOU   tipul L10n = { en: string; ro: string } + helper pick(l, locale)
  profile.ts       MOD   identitate, headline, about (EN/RO), limbi, educație, contact, socials
  experience.ts    MOD   9 roluri exact ca în CV, cu date structurate + texte EN/RO
  projects.ts      MOD   proiecte + câmpuri de studiu de caz (EN/RO)
  skills.ts        NOU   cele 11 grupuri canonice din CV (mutate din profile.ts)
  metrics.ts       NOU   banda KPI din hero — doar cifre derivate din CV
  architecture.ts  NOU   nodurile diagramei de referință (doar tehnologii din CV)
  clients.ts       MOD   logouri aprobate (Q3)
  tech-partners.ts MOD   logouri din CV, fără „certificări”
  types.ts         NOU   MarqueeLogo mutat aici (elimină importul content → components, #11.10)
```

### 1.2 Forma datelor

```ts
// content/l10n.ts
export type L10n = { en: string; ro: string };
export const pick = (v: L10n, locale: Locale) => v[locale];

// content/experience.ts
type YearMonth = `${number}-${"01"|"02"|…|"12"}`;           // "2025-09"
export type ExperienceItem = {
  id: string;
  role: L10n;                 // „Co-founder & Lead Developer” / „Co-fondator & Lead Developer”
  company: string;            // nume propriu, identic în ambele limbi: „Xelak Technology SRL”
  start: YearMonth;           // "2025-09"
  end: YearMonth | "present"; // "2026-12"
  location?: L10n;
  type: L10n;
  bullets: L10n[];
  tags: string[];
  projects?: { name: string; summary: L10n }[];   // „Client projects delivered through Xelak”
};
```

- **Datele se formatează determinist** (tabel fix de luni EN/RO, fără `Intl`/fus orar), ca serverul și clientul să afișeze același text (fără hydration mismatch) și ca scriptul de verificare să compare exact cu CV-ul: EN `Sep 2025 – Dec 2026`, RO `sep. 2025 – dec. 2026`.
- **Componentele nu se schimbă la nivel de formă.** Un adaptor `localizeExperience(items, locale)` produce exact forma de azi (`role`, `company`, `period`, `bullets: string[]`…), deci `Timeline`/`TimelineItem`/`ProjectCard`/`TechStack` primesc aceleași props. Home (client) folosește `useI18n().locale`; Resume/Projects (server) folosesc `getServerLocale()`.
- **JSON-LD, `llms.txt`, metadata și scriptul de verificare citesc aceleași fișiere** — un singur loc de editat.

### 1.3 Ce consumă ce

| Consumator | Citește |
|---|---|
| Home — hero (titlu, intro, KPI, card profil, diagramă) | `profile`, `metrics`, `architecture` |
| Home — about / experience / projects / skills / logouri | `profile.principles`, `experience`, `projects` (featured), `skills`, `clients`, `techPartners` |
| `/resume` | `profile` (about, educație, limbi, CV), `experience`, `skills` |
| `/projects`, `/projects/[slug]` | `projects` |
| `lib/seo.ts` (Person, ProfilePage, ItemList), `app/llms.txt/route.ts`, `app/sitemap.ts` | `profile`, `experience`, `skills`, `projects` |
| `scripts/check-cv-sync.ts` | toate de mai sus + `docs/CV_SOURCE_OF_TRUTH.md` |

---

## 2. Task-uri (ordonate, mici, verificabile independent)

Fiecare task = **un commit** pe branch. Gate local după fiecare: `npm run lint && npm run typecheck && npm run check:cv` (scriptul apare în T1). `npm run build` rulează la T2, T4, T8 și la final.

| # | Task | Fișiere atinse | Criterii de acceptare | Risc |
|---|---|---|---|---|
| **T0** | Pregătire + **baseline** | branch nou; `docs/CV_SOURCE_OF_TRUTH.md` (deja copiat); Lighthouse pe producție salvat în `docs/qa/lighthouse-before.json` | Branch creat din `main@6012ae5`; scorurile „before” salvate (Perf/SEO/A11y/BP) | Mic |
| **T1** | **Stratul de date + verificatorul** | `content/l10n.ts`, `content/types.ts`, `content/skills.ts`, `content/metrics.ts`, `content/architecture.ts` (noi); `content/profile.ts`, `content/experience.ts` (rescrise din CV, EN+RO); `scripts/check-cv-sync.ts`; `package.json` (+`typecheck`, +`check:cv`) | Cele 9 roluri au exact titlul/firma/datele din CV (#1.1–1.23); 6+ ani (#2.1); limbi conform Q2; `check:cv` trece; **site-ul arată la fel** (adaptoarele păstrează forma veche) | Mediu — schimbă tipuri folosite în 6 componente; atenuat prin adaptor |
| **T2** | **Pagina Resume** | `app/resume/page.tsx` (educația → `profile.education`, about/limbi localizate, buton CV), `lib/i18n.ts` (doar cheile noi) | Experiența în ordinea din CV; educația vine din `content/` în EN/RO (#7.3); about = profilul canonic din CV; build verde | Mic |
| **T3** | **Home — hero, KPI, diagramă** | `components/system/ReliabilityMetrics.tsx` (citește `metrics`), `components/hero/HeroSection.tsx` (rol, chips, regiune din `profile`), `components/system/OperatorProfileCard.tsx` (fără ștampilă/ID inventat — Q6), `components/system/ArchitectureCanvas.tsx` + `components/ArchitectureDiagram.tsx` (noduri din `architecture.ts`, titlu „reference architecture”, aria-label nou); **șters** `components/system/StatusPanel.tsx` | Niciunul din: `99.97`, `12+`, `4+`, `1.2k`, `v2.4`, `BullMQ`, `DLQ`, `8 replicas`, `Verified`, `OP-0419`, `arch.live`; layout/animații identice (verificat vizual 1440 px și 375 px) | Mediu — singurul task care atinge componente vizuale; se schimbă doar stringurile din noduri |
| **T4** | **Proiecte — date** | `content/projects.ts` | Instastore = client, un singur card (#4.1, 4.2); `BullMQ` eliminat (#4.3); exagerări scoase conform Q8 (#4.4–4.9, 4.12); workflow engine conform Q9; link-uri conform Q10/#4.15; **proiecte noi**: Corporate Man CRM, Xel AI Core, Registrul Fermierului, Sky With Class, Tineret360, Den Van Logistic, Smart Group, Claroche, „Infrastructure & production support” (#4.17–4.25); featured conform Q11; categorii actualizate (ex. `Banking · Product · E-commerce · Public sector · Data · Infra`) | Mediu — imagini: proiectele noi nu au capturi → refolosesc un placeholder existent în stil ALBOT-OS sau capturi primite de la tine |
| **T5** | **Pagini de studiu de caz** `/projects/[slug]` (Q12) | `app/projects/[slug]/page.tsx` (nou, `generateStaticParams` + `generateMetadata`), `components/ProjectCard.tsx` (link „Case Study” → pagina internă) | Structură: **Context → What I built → Stack → Integrations → My role → How I verified it**; doar componente existente (`Section`, `TerminalWindow`, `Badge`); secțiunea „How I verified it” apare **doar** dacă CV-ul are fapte de verificare (nu se inventează); 404 pentru slug necunoscut; în sitemap | Mic-mediu — rută nouă, dar fără design nou |
| **T6** | **Skills + logouri** | `content/skills.ts` (11 grupuri), `components/TechStack.tsx` (`GROUP_META` pentru grupurile noi, localizat), `content/tech-partners.ts`, `content/clients.ts`, `public/images/tech/*` (logouri noi) | Grupurile și itemii = CV § Skills (#5.1–5.4); eliminate Amex SafeKey și Certified Partner (#5.6, 5.7); titlul benzii fără „certifications” (#5.8); adăugate logourile lipsă (#5.9); clienți conform Q3 | Mediu — **logourile sunt mărci**: folosesc doar logourile oficiale din kit-urile de brand ale fiecărui produs, normalizate ca cele existente |
| **T7** | **About / Contact / Footer** | `lib/i18n.ts` (texte about/contact/footer aliniate la CV), `content/profile.ts` (`principles` — scoate dublura din `whyChooseMe` #11.4), `components/Footer.tsx` (URL-uri și telefon din `profile` #11.5) | Textele „why choose me” au doar afirmații susținute de CV (ex. „reduced incidents” = CV § Profile); niciun URL hardcodat în Footer | Mic |
| **T8** | **SEO / metadata / llms.txt** | `lib/seo.ts` (siteConfig, Person/ProfilePage generate din `content/`), `app/layout.tsx`, `app/page.tsx`, `app/resume/page.tsx` (+JSON-LD), `app/projects/page.tsx`, `app/sitemap.ts`, `app/llms.txt/route.ts` (nou), `public/og-image.png` (regenerat din `docs/og-template.html` cu headline-ul nou), `docs/og-template.html`, copertele OG pentru blog → PNG | Titlu/description = headline + profil din CV (#9.1, 9.4); `og:image` PNG 1200×630 pe toate paginile (#9.2, 9.3, 9.10, 10.5); Person cu `jobTitle`, `worksFor`, `knowsAbout`, `knowsLanguage`, `alumniOf`, `sameAs` (#9.5); `/llms.txt` 200 (#9.7); JSON-LD valid (validator schema.org) | Mic. Taxonomia de boți din robots și middleware rămân în `SEO-AI-DISCOVERABILITY-PLAN.md` (alt sprint) |
| **T9** | **Download CV** | `public/resume/Albot-Ciprian-CV.pdf` (înlocuit cu CV-ul nou), `content/profile.ts` (`resumePath` + `?v=2026-12`), `HeroSection.tsx`, `app/resume/page.tsx` (atribut `download`) | MD5-ul fișierului servit = cel al PDF-ului nou; aceeași cale (link-urile vechi merg în continuare); butonul descarcă fișierul | Mic |
| **T10** | **Trecere i18n completă** | `lib/i18n.ts` (diacritice în tot RO: ă â î ș ț), traducerile RO din `content/*` | Nicio cheie EN fără RO și invers; niciun RO fără diacritice (verificat automat: listă de cuvinte-capcană `Acasa`, `Descarca`, `Experienta`, `si `, `in `…); RO natural, nu traducere literală | Mediu — volum mare de text; îl revizuiești tu |
| **T11** | **Curățenie cod mort** (opțional, commit separat) | șterge `Background3D`, `ThemeToggle`, `AnimatedText`, `HeroPortrait`, imaginile/video-urile nefolosite (#11.2, 11.3, 11.6, 11.7); actualizează `CLAUDE.md` (fundalul Three.js nu mai e folosit) | Build verde; nimic vizibil schimbat; ~16 MB mai puțin în repo | Mic — îl pot amâna dacă vrei diff minim |
| **T12** | **QA + preview** | `docs/qa/` (rapoarte) | Vezi § 4. Un singur push → Vercel Preview → îți trimit URL-ul. **Fără merge în `main`** până nu aprobi preview-ul | — |

**De ce verificatorul vine în T1 și nu la final:** fiecare task următor e validat automat împotriva CV-ului. O greșeală de dată sau un „Xelack” rămas pică pe loc, nu la QA.

---

## 3. Scriptul `scripts/check-cv-sync.ts`

- Rulează cu Node 24 (type-stripping nativ, **fără dependențe noi**): `node scripts/check-cv-sync.ts` → `npm run check:cv`.
- **Citește `docs/CV_SOURCE_OF_TRUTH.md`** (titlurile `### Rol — Firmă — Lună An – Lună An`) și le compară 1:1 cu `content/experience.ts` (rol, firmă, start, end, ordine). Valorile așteptate nu se copiază în script, deci nu pot deriva.
- Verifică `profile`: headline, „6+”, limbile și educația.
- **Scanează textul vizibil** (`content/`, `components/`, `app/` inclusiv ruta `llms.txt`, `lib/`) după afirmațiile interzise: `Xelack`, `Self-Employed`/`Self-employed`, `BullMQ`, `DLQ`, `99.97`, `1.2k`/`1.2K`, `12+`, `4+ years`, `v2.4`, `8 replicas`, `OP-0419`, `Verified · 2026`, `Independent full-stack marketplace`, și `1C` ca experiență (regex cu limite de cuvânt, doar în `content/` și `lib/i18n.ts`, ca să nu prindă culori hex).
- Verifică paritatea i18n: fiecare `L10n` are `en` și `ro` nevide; dicționarele EN/RO au aceleași chei.
- Iese cu cod ≠ 0 și listă `file:line` la orice abatere.

---

## 4. QA (T12) — condiții pentru „gata”

| Verificare | Unde rulează | Prag |
|---|---|---|
| `npm run lint`, `npm run typecheck`, `npm run build`, `npm run check:cv` | local | 0 erori |
| grep afirmații interzise (lista din § 3) în conținutul vizibil | local | 0 rezultate |
| Server de dev: Home, Projects, fiecare studiu de caz, Resume, Blog, 404 — **EN și RO** | local (browser) | 0 erori în consolă |
| Lățime 375 px pe toate paginile de mai sus | local | fără overflow orizontal |
| Lighthouse pe Home: before (T0) vs after | local `next start` vs. producție | fără regresii la Perf / SEO / A11y |
| JSON-LD valid (Person, ProfilePage, ItemList, Article) | validator schema.org | 0 erori |
| OG: `og:image` PNG, titlu și descriere noi | `curl` pe preview | corect pe toate paginile |
| MD5 CV servit = PDF nou | `curl` pe preview | egal |
| **Vercel Preview** | un singur push al branch-ului | URL trimis ție; **merge doar după aprobarea ta** |

**Cost CI:** nu există GitHub Actions în repo. Singurul cost e build-ul Vercel Preview (1 build la push). Planul e **un singur push**, după ce toate verificările locale trec.

---

## 5. Studii de caz noi — structură și fapte (doar din CV)

Structură comună: **Context → What I built → Stack → Integrations → My role → How I verified it.** Câmpurile fără fapte în CV rămân goale și nu se afișează.

| Slug | Context | What I built | Stack | Integrations | My role | How I verified it (doar din CV) |
|---|---|---|---|---|---|---|
| `corporate-man-crm` | CRM custom pentru firme de construcții și utilități din România; multe fluxuri de business interconectate | REST API, front-end React + teste, design DB; migrare MySQL→PostgreSQL; multi-tenancy, RBAC, audit trail, atașamente criptate; Docker, CI/CD, rolling deploy pe flota de VPS (câte un server odată); DR cu failover Nginx și comutare de porturi | .NET (C#), React, PostgreSQL, Redis, Nginx, Docker | SmartBill (contabilitate RO), API-uri custom | Senior Backend Developer (Full Stack); arhitectură co-proiectată cu un al doilea senior | Teste front-end; Grafana + Prometheus (RPS, throughput read/write), loguri Loki, boți de uptime/monitorizare și alerte |
| `xel-ai-core` | Platformă SaaS multi-tenant de agenți AI pentru afaceri | Arhitectura; logica backend și modelarea DB într-o structură modulară, pe servicii | Node.js, TypeScript, PostgreSQL | LLM APIs, agenți cu tool-calling, RAG / căutare semantică, Instagram (pilot) | Product Architect & Backend Developer | Client pilot în producție: Instastore.md (automatizarea vânzărilor pe Instagram); deploy într-un data centre din Moldova |
| `instastore-marketplace` (rescris) | Marketplace multi-vendor pentru **clientul** Movio Solution SRL | Arhitectura completă; logica marketplace (vânzători, comenzi, produse, roluri); fluxuri de plată, autentificare; automatizarea proceselor interne | Next.js, Node.js, PostgreSQL | Vercel + Neon + VPS; 25+ pagini SEO programatice | Lead Developer (subcontractor), nov. 2025 – aug. 2026 | — |
| `registrul-fermierului` | Registrul fermierilor, Ministerul Agriculturii (registrulfermierilor.gov.md) | Task-uri de suport și flux; versionare API; standardizare clean-code pe API-ul registrului | Java | API-uri de stat | Java developer, subcontract de 3 luni prin Xelak; mentenanță continuă sub contract public | — |
| `sky-with-class` | Firmă cu CRM, contabilitate și fluxuri interne | Analiza și automatizarea fluxurilor; contribuții la API-ul backend al ERP-ului intern | .NET (C#) | CRM, contabilitate | Prin Xelak | — |
| `tineret360` | Agenția Națională pentru Tineret | Chestionar, motor de scoring, hartă a localităților din Moldova, CMS de admin | — (CV-ul nu specifică; întrebare deschisă) | — | Prin Xelak | — |
| `claroche-marketplace` | Marketplace construit de la zero | Platforma completă | Node.js, Prisma, PostgreSQL | API-ul de plăți al băncii, livrare poștală | Freelance | — |
| `infrastructure-production-support` | Lucrări de infrastructură pentru mai mulți clienți | Diagnostic mail Postfix → delegare NS greșită la registrul .md, livrare restabilită, 3 domenii migrate la Zoho Mail; backup-uri SQL Server zilnice → Hetzner Object Storage (rclone, retenție 14 zile prin AWS CLI); Bitrix24 self-hosted pe Oracle Linux 9; mentenanță 6× Dell PowerEdge R740 pentru o bancă comercială; rapoarte SLA lunare pentru un sistem informațional de stat; M365 / Entra ID hibrid; homelab Proxmox | CentOS 7, Postfix/Dovecot, Oracle Linux 9, Nginx, Cloudflare DNS, rclone, AWS CLI, Proxmox VE/LXC | Zoho Mail, Hetzner, Bitrix24, Entra ID | Freelance / subcontractor | Rapoarte SLA lunare |

Den Van Logistic și Smart Group au prea puține fapte în CV pentru o pagină. Rămân **card-uri simple**, fără pagină de studiu de caz. Proiectele existente (MegHome, CrisRent, JBI, MasivCorp, Telegram, Eximbank, maib) primesc aceeași structură, cu textul restrâns la CV.

**Ton:** profesionist, uman, orientat spre dezvoltatori. Arată produse (API-uri, interfețe, modele de date, integrări), nu doar infrastructură. Fără înșiruiri de buzzword-uri, fără cifre inventate. RO scris natural, cu diacritice.

---

## 6. Ce **nu** intră în acest sprint

- Taxonomia de boți din robots.txt, middleware-ul edge și pagina `/hire` → `SEO-AI-DISCOVERABILITY-PLAN.md`.
- URL-uri per limbă (`/en`, `/ro`) și hreflang → același plan, Faza 5.
- Compresia video-urilor (#11.8), redesign-uri, schimbări de culori/fonturi/animații.
- Rescrierea articolelor de blog (niciunul nu contrazice CV-ul).

## 7. Execuție

- Task-urile ating aceleași fișiere din `content/`, deci rulează **secvențial**, nu în paralel (regula: niciodată doi agenți pe aceleași fișiere).
- Textele EN/RO (T1, T4, T7, T10) le scriu eu pe Opus: e copywriting factual. Partea mecanică (T6 normalizare logouri, T11 curățenie) poate merge pe Sonnet, cu review.
- La final: raport pe pagini (ce s-a schimbat, ce s-a eliminat și de ce, întrebări rămase) + URL-ul de preview.
