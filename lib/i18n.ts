export const locales = ["en", "ro"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export function isLocale(value: string | undefined | null): value is Locale {
  return value === "en" || value === "ro";
}

/**
 * UI strings only. Facts (roles, projects, skills, profile text) live in
 * `content/` — see `content/l10n.ts`. Keep EN and RO keys identical and RO
 * text with diacritics (ă â î ș ț); `npm run check:cv` enforces both.
 */
export const dictionaries = {
  en: {
    common: {
      home: "Home",
      projects: "Projects",
      resume: "Resume",
      blog: "Blog",
      about: "About",
      contact: "Contact",
      viewProjects: "View Projects",
      downloadCv: "Download CV",
      viewAllProjects: "View all projects",
      viewAllPosts: "View all posts",
      directChannels: "Direct channels",
      visitWebsite: "Visit website",
      github: "GitHub",
      linkedin: "LinkedIn",
      email: "Email",
      caseStudy: "Case Study",
      open: "Open",
      more: "more",
      moreInCaseStudy: "more in the case study",
      previousPost: "Previous post",
      nextPost: "Next post",
      noPreviousPost: "No previous post",
      noNextPost: "No newer post",
      navPrimary: "Main navigation",
      menuOpen: "Open menu",
      menuClose: "Close menu",
      escToClose: "ESC to close",
      marqueePause: "Pause logo band",
      marqueePlay: "Play logo band",
    },
    loading: {
      system: "ALBOT-OS · boot sequence",
      subtitle: "backend & full stack systems · initializing",
      skip: "click or press any key to skip",
    },
    home: {
      clients: {
        eyebrow: "// worked with",
        title: "Companies & products I've built for",
      },
      integrations: {
        eyebrow: "// stack & integrations",
        title: "Technologies and integrations I work with",
      },
      why: {
        eyebrow: "Why work with me",
        title: "Product thinking with production discipline.",
        description:
          "I build the API, the data model and the interface together — and I stay accountable once it runs in production.",
        entries: "entries",
        principlesLabel: "Engineering principles",
        pipelinePrompt: "how I ship to production",
      },
      blueprintTitle: "How I ship to production",
      blueprintDescription:
        "The release flow I standardized across Xelak Technology projects, with rolling deploys and Nginx failover on Corporate Man CRM.",
      experience: {
        eyebrow: "Experience",
        title: "From data teams to full stack product delivery.",
        description:
          "Hands-on work across banking, enterprise, public-sector and e-commerce environments, with ownership of what runs in production.",
      },
      featured: {
        eyebrow: "Featured projects",
        title: "Selected systems and product builds",
        description:
          "CRMs, AI platforms, marketplaces and public-sector systems — APIs, data models, interfaces and integrations.",
      },
      tech: {
        eyebrow: "Tech stack",
        title: "Backend, frontend, data and infrastructure toolkit",
        description: "The skill groups from my CV, organised the way I build systems in production.",
      },
      github: {
        eyebrow: "GitHub activity",
        title: "Recent engineering activity",
        description: "Latest public events fetched through an API route with caching and normalized event output.",
      },
      blog: {
        eyebrow: "Blog",
        title: "Latest writing",
        description: "Notes on architecture decisions, backend reliability, SQL performance and deployment strategy.",
      },
      contact: {
        eyebrow: "Contact",
        title: "Let's build your next backend or full stack product.",
        description:
          "Share your project scope, current technical constraints, or hiring context and I will respond with concrete next steps.",
      },
    },
    filters: {
      All: "All",
      Product: "Product",
      "E-commerce": "E-commerce",
      "Public sector": "Public sector",
      Banking: "Banking",
      Data: "Data",
      Infra: "Infra",
    },
    github: {
      loading: "Loading recent GitHub events...",
      failed: "GitHub activity is temporarily unavailable.",
      noEvents: "No recent public GitHub events found.",
      timeout: "Request timed out after 5 seconds.",
    },
    blogExplorer: {
      searchPlaceholder: "Search by title, description or tag",
      noResults: "No posts matched your search.",
    },
    contactForm: {
      namePlaceholder: "Your name",
      emailPlaceholder: "Your email",
      messagePlaceholder: "Tell me about your project or role",
      send: "Send message",
      sending: "Sending...",
      success: "Message sent successfully.",
      failed: "Could not send your message.",
      disableAdblock: "Please disable AdBlock/privacy extensions to send your message.",
      recaptchaLoading: "Security check is loading. Please try again in a moment.",
    },
    footer: {
      eyebrow: "Backend & Full Stack",
      title: "Designing reliable systems for product growth.",
      description: "Open for backend architecture, full stack product work and production-critical API engineering.",
      pages: "Pages",
      social: "Social",
      contact: "Contact",
      copyright: "All rights reserved.",
      builtWith: "Built with Next.js, TypeScript, Tailwind and Framer Motion.",
    },
    projectsPage: {
      eyebrow: "Project archive",
      title: "All projects",
      description:
        "Filter by domain: product builds, e-commerce, public sector, banking, data and infrastructure work.",
    },
    caseStudyPage: {
      eyebrow: "Case study",
      context: "Context",
      built: "What I built",
      stack: "Stack",
      integrations: "Integrations",
      role: "My role",
      verification: "How I verified it",
      gallery: "Screens",
      back: "Back to projects",
      closingTitle: "Building something similar?",
      closingText: "I can walk you through the architecture, the trade-offs and how it runs in production.",
      discuss: "Discuss a similar system",
      next: "Next case",
    },
    resumePage: {
      eyebrow: "Resume",
      title: "Senior Backend & Full Stack Engineer",
      description: "From data teams to backend and full stack ownership of production systems.",
      downloadPdf: "Download CV (PDF)",
      viewProjects: "View Projects",
      careerEyebrow: "Career timeline",
      careerTitle: "Experience",
      careerDescription: "Roles across banking, enterprise, public sector, e-commerce and freelance work.",
      strengthsEyebrow: "Technical strengths",
      strengthsTitle: "Core capabilities",
      strengthsDescription: "The skill groups from my CV, used in production delivery.",
      eduEyebrow: "Education & languages",
      eduTitle: "Academic path",
      eduDescription: "CEITI (Database Administration) and Applied Information Science at USM, part-time.",
      education: "Education",
      languages: "Languages",
    },
    blogPage: {
      eyebrow: "Engineering notes",
      title: "Blog",
      description: "Search by keyword and filter by tags to find architecture, backend, data and infrastructure content.",
      backToBlog: "Back to blog",
    },
    notFound: {
      title: "Page not found",
      description: "The page you requested does not exist or was moved.",
      cta: "Go back home",
    },
  },
  ro: {
    common: {
      home: "Acasă",
      projects: "Proiecte",
      resume: "CV",
      blog: "Blog",
      about: "Despre",
      contact: "Contact",
      viewProjects: "Vezi proiectele",
      downloadCv: "Descarcă CV",
      viewAllProjects: "Vezi toate proiectele",
      viewAllPosts: "Vezi toate articolele",
      directChannels: "Canale directe",
      visitWebsite: "Vizitează site-ul",
      github: "GitHub",
      linkedin: "LinkedIn",
      email: "Email",
      caseStudy: "Studiu de caz",
      open: "Deschide",
      more: "în plus",
      moreInCaseStudy: "în studiul de caz",
      previousPost: "Articolul anterior",
      nextPost: "Articolul următor",
      noPreviousPost: "Nu există articol anterior",
      noNextPost: "Nu există articol mai nou",
      navPrimary: "Navigare principală",
      menuOpen: "Deschide meniul",
      menuClose: "Închide meniul",
      escToClose: "ESC pentru închidere",
      marqueePause: "Oprește banda de logouri",
      marqueePlay: "Pornește banda de logouri",
    },
    loading: {
      system: "ALBOT-OS · secvență de boot",
      subtitle: "sisteme backend & full stack · inițializare",
      skip: "click sau orice tastă pentru a sări",
    },
    home: {
      clients: {
        eyebrow: "// am lucrat cu",
        title: "Companii și produse pentru care am construit",
      },
      integrations: {
        eyebrow: "// stack & integrări",
        title: "Tehnologii și integrări cu care lucrez",
      },
      why: {
        eyebrow: "De ce să lucrezi cu mine",
        title: "Gândire de produs, cu disciplină de producție.",
        description:
          "Construiesc împreună API-ul, modelul de date și interfața — și rămân responsabil și după ce totul rulează în producție.",
        entries: "intrări",
        principlesLabel: "Principii de inginerie",
        pipelinePrompt: "cum livrez în producție",
      },
      blueprintTitle: "Cum livrez în producție",
      blueprintDescription:
        "Fluxul de release pe care l-am standardizat în proiectele Xelak Technology, cu rolling deploy și failover pe Nginx la Corporate Man CRM.",
      experience: {
        eyebrow: "Experiență",
        title: "De la echipele de date la livrarea de produse full stack.",
        description:
          "Muncă practică în bănci, enterprise, sectorul public și e-commerce, cu responsabilitate pentru ce rulează în producție.",
      },
      featured: {
        eyebrow: "Proiecte selectate",
        title: "Sisteme și produse reprezentative",
        description:
          "CRM-uri, platforme AI, marketplace-uri și sisteme pentru sectorul public — API-uri, modele de date, interfețe și integrări.",
      },
      tech: {
        eyebrow: "Stack tehnic",
        title: "Backend, frontend, date și infrastructură",
        description: "Grupurile de competențe din CV, organizate după felul în care construiesc sisteme în producție.",
      },
      github: {
        eyebrow: "Activitate GitHub",
        title: "Activitate tehnică recentă",
        description: "Evenimente publice recente, obținute printr-un API route cu cache și normalizate pentru interfață.",
      },
      blog: {
        eyebrow: "Blog",
        title: "Articole recente",
        description: "Note despre decizii de arhitectură, fiabilitatea backend-ului, performanța SQL și strategia de deployment.",
      },
      contact: {
        eyebrow: "Contact",
        title: "Hai să construim următorul tău produs backend sau full stack.",
        description:
          "Trimite-mi contextul proiectului, constrângerile tehnice sau rolul disponibil și revin cu pași concreți.",
      },
    },
    filters: {
      All: "Toate",
      Product: "Produs",
      "E-commerce": "E-commerce",
      "Public sector": "Sector public",
      Banking: "Bănci",
      Data: "Date",
      Infra: "Infra",
    },
    github: {
      loading: "Se încarcă evenimentele GitHub...",
      failed: "Activitatea GitHub este momentan indisponibilă.",
      noEvents: "Nu există evenimente publice recente.",
      timeout: "Cererea a expirat după 5 secunde.",
    },
    blogExplorer: {
      searchPlaceholder: "Caută după titlu, descriere sau tag",
      noResults: "Niciun articol nu corespunde căutării.",
    },
    contactForm: {
      namePlaceholder: "Numele tău",
      emailPlaceholder: "Emailul tău",
      messagePlaceholder: "Spune-mi despre proiectul sau rolul tău",
      send: "Trimite mesajul",
      sending: "Se trimite...",
      success: "Mesajul a fost trimis.",
      failed: "Mesajul nu a putut fi trimis.",
      disableAdblock: "Te rog dezactivează AdBlock sau extensiile de confidențialitate ca să poți trimite mesajul.",
      recaptchaLoading: "Verificarea de securitate se încarcă. Încearcă din nou peste câteva secunde.",
    },
    footer: {
      eyebrow: "Backend & Full Stack",
      title: "Proiectez sisteme fiabile pentru produse care cresc.",
      description: "Disponibil pentru arhitectură backend, dezvoltare de produs full stack și API-uri critice pentru producție.",
      pages: "Pagini",
      social: "Social",
      contact: "Contact",
      copyright: "Toate drepturile rezervate.",
      builtWith: "Construit cu Next.js, TypeScript, Tailwind și Framer Motion.",
    },
    projectsPage: {
      eyebrow: "Arhivă proiecte",
      title: "Toate proiectele",
      description:
        "Filtrează după domeniu: produse, e-commerce, sector public, bănci, date și infrastructură.",
    },
    caseStudyPage: {
      eyebrow: "Studiu de caz",
      context: "Context",
      built: "Ce am construit",
      stack: "Stack",
      integrations: "Integrări",
      role: "Rolul meu",
      verification: "Cum am verificat",
      gallery: "Capturi",
      back: "Înapoi la proiecte",
      closingTitle: "Construiești ceva similar?",
      closingText: "Îți pot explica arhitectura, compromisurile și cum rulează în producție.",
      discuss: "Hai să discutăm un sistem similar",
      next: "Următorul caz",
    },
    resumePage: {
      eyebrow: "CV",
      title: "Senior Backend & Full Stack Engineer",
      description: "De la echipele de date la responsabilitate backend și full stack pentru sisteme de producție.",
      downloadPdf: "Descarcă CV (PDF)",
      viewProjects: "Vezi proiectele",
      careerEyebrow: "Parcurs profesional",
      careerTitle: "Experiență",
      careerDescription: "Roluri în bănci, enterprise, sectorul public, e-commerce și proiecte freelance.",
      strengthsEyebrow: "Puncte forte tehnice",
      strengthsTitle: "Competențe de bază",
      strengthsDescription: "Grupurile de competențe din CV, folosite în livrarea de producție.",
      eduEyebrow: "Educație și limbi",
      eduTitle: "Parcurs academic",
      eduDescription: "CEITI (administrarea bazelor de date) și Informatică aplicată la USM, cu frecvență redusă.",
      education: "Educație",
      languages: "Limbi",
    },
    blogPage: {
      eyebrow: "Note de inginerie",
      title: "Blog",
      description: "Caută după cuvinte cheie și filtrează după tag-uri: arhitectură, backend, date și infrastructură.",
      backToBlog: "Înapoi la blog",
    },
    notFound: {
      title: "Pagina nu a fost găsită",
      description: "Pagina căutată nu există sau a fost mutată.",
      cta: "Înapoi acasă",
    },
  },
} as const;

export type Dictionary = (typeof dictionaries)[Locale];

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries[defaultLocale];
}
