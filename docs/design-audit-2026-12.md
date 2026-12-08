# Audit design / UI / UX — ciprian-albot.dev (Dec 2026)

> Trei audituri **read-only** rulate în paralel: (1) UX, arhitectura informației și conversie, (2) design system și consistență vizuală, (3) accesibilitate (WCAG 2.2 AA) și performanță.
> Constatările cu impact mare au fost **re-verificate de lead** pe codul curent (`a011948`) și pe producție — marcate ✔.
> Regulă: identitatea **ALBOT-OS rămâne**. Propunem rafinări în interiorul ei, nu redesign.

---

## 1. Diagnostic în 5 rânduri

1. **Hero-ul e ascuns de propria animație.** H1-ul, textul și butoanele apar abia după secvența de boot (~4 s). HTML-ul de producție are **0 `<h1>`** și **79 de elemente cu `opacity:0`** ✔. De aici vine LCP-ul de laborator de ~10 s (91–95% e „render delay”, nu încărcare) și un CLS de 0.065.
2. **Bootul rulează de două ori.** Loading screen-ul (~2.9 s) e urmat de BootSequence (~4 s), cu replici aproape identice. Loading screen-ul apare și pe link-urile directe (`/projects/x`, `/blog/x`).
3. **Pagina de articol e ilizibilă pe un sistem cu temă luminoasă** ✔ (verificat vizual pe producție). Blogul, MDX-ul și feed-ul GitHub au rămas pe paleta veche (slate/cyan), cu clase `dark:` pe care Tailwind v4 le leagă de tema sistemului, nu de `<html class="dark">`.
4. **Dovezile și contactul sunt îngropate.** Pe Home, experiența completă (~4.000 px) vine înaintea proiectelor; formularul de contact e la ~92% din pagină. Statusul „AVAILABLE” e un singur cuvânt, fără detalii.
5. **Semnale false sau moarte:** LIVE, ONLINE și AVAILABLE ×2 apar în primul ecran; tastele F1–F4 nu au handler; secțiunea GitHub e goală („No recent public GitHub events”); a doua diagramă repetă hero-ul, pe paleta veche albastră.

## 2. Ce merge bine (de păstrat)

Identitatea ALBOT-OS e distinctivă și coerentă: amber pe grafit, ferestre-terminal, mono + grotesk. Conținutul e acum 1:1 cu CV-ul și verificat automat (`check:cv`). SEO 100 și Best Practices 100 local. CLS mic, TBT mic (~45 ms). Video-urile au deja `faststart`, iar cu `preload="metadata"` Home nu mai descarcă MB inutil.

---

## 3. Constatări prioritizate (consolidate din cele 3 audituri)

| # | Prioritate | Problemă | Dovadă | Reparație | Efort |
|---|---|---|---|---|---|
| 1 | 🔴 | Hero randat doar după boot: 0 H1 în HTML, LCP ~10 s în laborator, CLS | `HeroSection.tsx:40,85-176`, `lib/motion.ts:33` (fadeUp pornește de la opacity 0), Lighthouse LCP breakdown ✔ | H1, text și CTA randate pe server, mereu. Bootul rămâne decor `aria-hidden` deasupra. Fără opacity 0 pe conținutul din primul ecran. `fetchPriority="high"` pe portret | M |
| 2 | 🔴 | Blog + MDX + GitHub feed pe paleta veche; ilizibile pe un OS cu temă luminoasă | `app/blog/[slug]/page.tsx:85-150`, `mdx-components.tsx`, `GithubFeed.tsx`; `globals.css` fără `@custom-variant dark` ✔ captură | Imediat: `@custom-variant dark (&:where(.dark, .dark *));`. Apoi rescriere pe token-urile ALBOT | S → M |
| 3 | 🔴 | Boot dublu; loading screen pe orice prima pagină, inclusiv link-uri directe | `layout.tsx:84`, `LoadingScreen.tsx`, `BootSequence.tsx:26-33` | Un singur moment de boot: loading screen doar pe `/`, ≤1.2 s, sărit la reduced-motion; în hero, o singură linie `booted [OK]` | S |
| 4 | 🟠 | reCAPTCHA încărcat la montare: 361 KB transfer / 861 KB JS + cookie de terță parte (Best Practices 75 în producție) | `ContactForm.tsx:140-158` ✔ | Încărcare la primul focus în formular sau când `#contact` intră în viewport | S |
| 5 | 🟠 | Contrast insuficient: `--ink-faint #807559` = 3.8–4.3:1 la 8.5–11 px (17 noduri axe) | `globals.css:29` ✔ | `#93886a` (~5.6:1 pe canvas); `--ink-ghost` separat pentru glife pur decorative | S |
| 6 | 🟠 | Lista de principii: `role=listbox`, dar fără tastatură; promptul promite „arrows to navigate”; 4 din 5 principii ascunse | `AboutTerminalSection.tsx:103-153` ✔ | Toate 5 vizibile (disclosure simplu) sau pattern de tabs real; texte EN/RO | S |
| 7 | 🟠 | Home: experiența completă înaintea proiectelor; contactul la ~92%; nu există buton CV în nav; „Resume” din hero duce la `#experience`, cel din nav la `/resume` | `HomeSections.tsx:64-229`, `Navbar.tsx:90-128`, `HeroSection.tsx:150` | Ordinea: hero → proiecte → experiență condensată (1–2 bullets + „full log → /resume”) → stack → contact. `[ CV ↓ ]` în nav. Hero „Resume” → `/resume` | S–M |
| 8 | 🟠 | Semnale false/moarte: LIVE, ONLINE, AVAILABLE ×2; F1–F4 fără handler (F1/F3 sunt ale browserului); `v2026.05` / `build 2026.05` vechi | `Navbar.tsx:95-114`, `HeroSection.tsx:76,172,237` | Un singur flag de disponibilitate onest (vezi idee A); scoate hint-urile F; versiunea derivată din `profile.updatedAt` | S |
| 9 | 🟠 | A doua diagramă (About) repetă hero-ul, pe paleta veche albastră, cu parallax 3D (încalcă REDESIGN §2.5) | `ArchitectureDiagram.tsx:45-49,108,168` | Ștergere; panoul liber se umple cu idee B | S |
| 10 | 🟡 | Marquee: pauză doar la hover; copia duplicată citită de screen reader; 8 tab-stops în bandă mobilă | `CompanyLogosMarquee.tsx:121`, `globals.css:402` | Buton `[ ‖ pause ]`, pauză la `:focus-within`, copia 2 `aria-hidden` + `inert` | S |
| 11 | 🟡 | Meniul mobil: focusul nu intră și nu revine; fundalul nu e `inert` | `Navbar.tsx:269-343` | `inert` pe main/footer, focus pe primul link, revenire pe toggle | S |
| 12 | 🟡 | `TypewriterText`: intervalul nu e șters la unmount (leak); screen reader-ul citește text parțial | `TypewriterText.tsx:64-80` ✔ | `clearInterval` în cleanup; text complet `sr-only` + copia animată `aria-hidden` | S |
| 13 | 🟡 | Secțiunea GitHub goală, cu stil vechi; erorile apar ca text brut; datele relative doar în EN | `GithubFeed.tsx:43,105,131`; `/api/github` → `[]` | Nu randa secțiunea când e goală, sau înlocuiește-o cu „selected repos” curatoriate din `content/` | S |
| 14 | 🟡 | Studiul de caz se termină „în gol”: fără CTA, fără „next case”; coperțile SVG folosesc fonturi de sistem și text EN pe pagina RO | `app/projects/[slug]/page.tsx:172-200`, `public/images/projects/case-*.svg` | Panou final: „Discută un sistem similar → contact” · CV · „Următorul caz →”. Coperțile → idee B | S |
| 15 | 🟡 | Design system fragmentat: Button implicit cyan (suprascris de 9×), panou copiat de 15× în 12 fișiere, 10 valori de letter-spacing, 7 dimensiuni mono < 12 px, 34 de glow-uri rgba hardcodate, easing copiat de 11× | `components/ui/button.tsx`, `MonoLabel.tsx` (nefolosit), `lib/motion.ts` | `system/Panel`, `Button` cu variante ALBOT, 3 utilitare mono (`mono-label`, `mono-meta`, `mono-micro`), token-uri `--glow-*` / `--shadow-panel`, `ease` și `transitions` exportate din `lib/motion.ts`. Înlocuire mecanică | M |
| 16 | 🟡 | Formular contact: erori doar ca toast, mesajele serverului doar EN; email-ul nu apare ca text; locația din footer are link `#`; ceasul e în UTC | `ContactForm.tsx`, `route.ts:250-309`, `HomeSections.tsx:209-219`, `Footer.tsx:52` | Erori inline (`aria-invalid` / `aria-describedby`), EN/RO; email + buton copy; „Chișinău HH:MM (UTC+2)” | S–M |
| 17 | ⚪ | Video-uri de 47–102 s (8–23 MB) pentru un preview pe card; nume cu spații; poster PNG 148 KB | `public/images/*.mp4`, `ProjectCard.tsx` | Re-encodare 8–12 s / 720p / ~1 MB (webm + mp4), `preload="none"`, nume fără spații | S |
| 18 | ⚪ | `three` / `@react-three/*` instalate, dar neimportate nicăieri | `package.json` | Eliminare din dependențe | S |

---

## 4. Idei noi (senior, fără gimmick-uri)

| # | Idee | De ce contează | Ce construim (fișiere) | Efort | Ai nevoie de tine? |
|---|---|---|---|---|---|
| **A** | **`availability.cfg`** — un singur bloc onest de disponibilitate | Răspunde în ~5 s la întrebările recrutorului: ce tip de rol, angajare sau contract, de când, fus orar, remote/relocare. Înlocuiește LIVE/ONLINE/AVAILABLE ×2 | `profile.availability` (EN/RO) în `content/profile.ts`; bloc mono key/value în hero, `/resume` și contact; un singur `StatusDot`; copy-email; ora Chișinăului | S | **Da** — textul îl scrii tu |
| **B** | **Hartă de sistem + jurnal de decizii per studiu de caz** | Seniorii sunt judecați pe *de ce*, nu pe *ce*. Înlocuiește coperțile generice cu vizuale reale, din date | Câmp opțional `diagram` și `decisions: {decision, why, tradeoff}[]` în `content/projects.ts`; `ArchitectureCanvas` primește nodurile prin props (static); afișat pe `/projects/[slug]` și ca thumbnail | M–L | **Da** — un interviu de 5 întrebări per caz (ex. de ce MySQL→PostgreSQL, cum e izolat multi-tenancy, cum merg rolling deploy și failover). Nimic inventat |
| **C** | **Hartă de carieră + etichete de angajament** | 5 roluri se suprapun în 2025–26; un recrutor grăbit poate citi asta ca „job hopping”. Un Gantt mono clarifică povestea | Câmp `engagement` (angajat / co-fondator / subcontract / freelance) în `content/experience.ts`; `CareerMap.tsx` (Gantt ASCII 2020→2026) pe `/resume`; pe Home, log condensat cu `<details>` | M | **Da** — confirmi tipul fiecărui rol |
| **D** | **⌘K command palette** în stil prompt ALBOT-OS | Funcție de tastatură reală, care se potrivește temei și înlocuiește F1–F4. Salt la orice studiu de caz sau articol, copy email, download CV, schimbare EN/RO | `components/system/CommandPalette.tsx` (lazy, dialog + combobox accesibil), chip `⌘K` în nav, texte EN/RO | M | Nu |
| **E** | **Măsurarea funnel-ului** (Vercel Web Analytics, fără cookie-uri) | Azi nu există **nicio** analiză: nu știi dacă recrutorii descarcă CV-ul sau dacă clienții deschid studiile de caz | `@vercel/analytics` în `layout.tsx` + evenimente `cv_download`, `case_study_open`, `contact_submit_ok`, `email_copy`, `lang_switch` | S | **Da** — confirmi planul și costul Vercel pentru evenimente custom (neverificat) |
| **F** | **Contact după intenție** | Recrutorul și clientul au nevoie de întrebări diferite; tu primești mesaje gata de triat | Control `[ angajare ] [ proiect ] [ altceva ]` care schimbă textul de ajutor și subiectul email-ului; enum validat în `app/api/contact/route.ts`; texte EN/RO; o linie cu timpul de răspuns | S–M | Da — timpul de răspuns |
| **G** | **Mod de lectură pentru articole** + 2 articole reale | Blogul e cea mai slabă suprafață: 4 articole de 104–156 cuvinte. Scrisul arată nivelul | Rescriere `app/blog/[slug]` + `mdx-components.tsx` pe token-uri: TOC mono sticky, ancore pe titluri, code blocks cu nume de fișier. Până atunci, preview-ul de blog scos de pe Home. Subiecte din CV: migrarea MySQL→PostgreSQL la Corporate Man; incidentul Postfix → delegare NS la `.md` | M + scris | **Da** — conținutul articolelor |

### Respinse, cu motiv

| Idee | De ce nu |
|---|---|
| CLI interactiv (`help`, `cat cv`) | Ascunde conținutul în spatele descoperirii, exact opusul a ce face un recrutor în 60 s. Slab pe mobil și pentru screen readere |
| Heatmap GitHub sau ticker „live” | Activitatea publică e verificabil goală (munca e în repo-uri private) și ar reintroduce semnale „live” false |
| Testimoniale | CV-ul nu are. Acceptabile doar recomandări LinkedIn reale, cu permisiune, citate exact |
| Cablarea reală a F1–F4 | Se bat cap în cap cu browserul (F1 help, F3 find, F5 reload) și cu tehnologiile asistive. ⌘K e alternativa |
| Efecte CRT mai puternice (distorsiune, glitch) | Overlay-ul CRT deja reduce contrastul; mai mult costă lizibilitate și poate da rău de mișcare |
| Temă luminoasă | Dublează suprafața de QA; datoria `dark:` (#2) arată costul. Rămânem dark-only |
| `ssr:false` sau UA-sniffing ca să „păcălim” Lighthouse | Scoate conținut din HTML (SEO mai prost); UA-sniffing e cloaking |

---

## 5. Plan propus (valuri)

| Val | Conținut | Impact estimat | Depinde de tine? |
|---|---|---|---|
| **Val 1 — Reparații** (fără funcții noi) | #1, #2, #3, #4, #5, #6, #8 (fără A), #9, #10, #11, #12, #13, #14 (doar CTA final), #18 | Estimări, de confirmat cu 3 rulări Lighthouse pe preview: LCP lab ~10 s → ~3 s; CLS → ~0; Performance 66 → ~80–90; Accessibility 85 → ~100; Best Practices producție 75 → ~100; H1 prezent în HTML | Nu |
| **Val 2 — Conversie** | #7 (reordonare Home + nav CV), A, E, F, #16 | Mai multe CV-uri descărcate și contacte; măsurabil prin E | Da: textul de disponibilitate, planul Vercel, timpul de răspuns |
| **Val 3 — Diferențiatori senior** | B, C, D, G, #15 (consolidarea design system, ca fundație), #17 | Semnal de seniorat pentru recrutori tehnici și clienți | Da: interviu de 5 întrebări per caz, tipul de angajament per rol, articolele |

**Execuție:** Val 1 pe un branch, un singur push → preview → aprobarea ta → merge. #15 (înlocuirea mecanică) poate merge pe Sonnet, cu review Opus. Textele EN/RO le scriu eu, din faptele pe care mi le dai.

## 6. Ce nu s-a putut verifica

- Fără screen reader real (NVDA/VoiceOver) și fără Lighthouse desktop.
- Timpii bootului (~2.9 s + ~4 s) sunt calculați din cod, nu cronometrați; LCP-ul și filmstrip-ul sunt din Lighthouse.
- Costul vizual al overlay-ului CRT (blend mode pe tot viewport-ul) nu a fost profilat.
- Dacă evenimentele custom Vercel Analytics cer plan plătit — neverificat.
- Stabilitatea View Transitions în Next 16 (idee respinsă din lista finală) — neverificată.
