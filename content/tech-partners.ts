import type { MarqueeLogo } from "@/content/types";

/**
 * Tech stack & integrations — rendered in the second logo band
 * ("// stack & integrations") lower on the home page (light chips).
 *
 * SINGLE SOURCE OF TRUTH. Edit here, never hardcode in components.
 * Every entry is in the CV's skills. Items without a `logo` render as a
 * wordmark chip (name + mono tag), so no third-party brand asset is needed.
 * Assets live in /public/images/tech/ (normalised, no-space filenames).
 * Order flows stack → data → infra → monitoring → vcs/ci → payments →
 * couriers & accounting → AI.
 */
export const techPartners: MarqueeLogo[] = [
  // ---- Core stack ------------------------------------------------------
  { name: "Node.js", tag: "runtime", logo: "/images/tech/nodejs.png" },
  { name: "TypeScript", tag: "language", logo: "/images/tech/typescript.webp" },
  { name: ".NET (C#)", tag: "backend" },
  { name: "Java", tag: "enterprise api" },
  { name: "NestJS", tag: "framework" },
  { name: "React", tag: "ui", logo: "/images/tech/react.png" },
  { name: "Next.js", tag: "framework", logo: "/images/tech/nextjs.png" },

  // ---- Data -----------------------------------------------------------
  { name: "PostgreSQL", tag: "database", logo: "/images/tech/postgresql.jpeg" },
  { name: "Prisma", tag: "orm", logo: "/images/tech/prisma.png" },
  { name: "Redis", tag: "cache", logo: "/images/tech/redis.jpg" },
  { name: "Python", tag: "data" },
  { name: "Power BI", tag: "reporting" },
  { name: "Tableau", tag: "reporting" },

  // ---- Infrastructure & delivery --------------------------------------
  { name: "Linux", tag: "os" },
  { name: "Docker", tag: "containers", logo: "/images/tech/docker.png" },
  { name: "Nginx", tag: "reverse proxy" },
  { name: "Cloudflare", tag: "dns", logo: "/images/tech/cloudflare.webp" },
  { name: "DigitalOcean", tag: "cloud", logo: "/images/tech/digitalocean.png" },
  { name: "Hetzner", tag: "cloud" },
  { name: "Vercel", tag: "hosting", logo: "/images/tech/vercel.png" },
  { name: "Neon", tag: "postgres" },

  // ---- Monitoring -----------------------------------------------------
  { name: "Grafana", tag: "dashboards" },
  { name: "Prometheus", tag: "metrics" },
  { name: "Loki", tag: "logs" },
  { name: "Healthchecks.io", tag: "cron monitoring" },

  // ---- VCS & CI/CD ----------------------------------------------------
  { name: "GitHub", tag: "vcs", logo: "/images/tech/github.png" },
  { name: "GitHub Actions", tag: "ci/cd" },
  { name: "GitLab", tag: "ci/cd", logo: "/images/tech/gitlab.svg" },

  // ---- Payment integrations -------------------------------------------
  { name: "maib e-commerce", tag: "payments" },
  { name: "Visa", tag: "payments", logo: "/images/tech/visa.jpg" },
  { name: "Mastercard", tag: "payments", logo: "/images/tech/mastercard.svg" },
  { name: "Apple Pay", tag: "payments", logo: "/images/tech/apple-pay.svg" },
  { name: "Apple Developer", tag: "apple pay (direct)", logo: "/images/tech/apple-developer.png" },
  { name: "Google Pay", tag: "payments", logo: "/images/tech/google-pay.svg" },
  { name: "Stripe", tag: "payments" },
  { name: "MIA", tag: "instant payments", logo: "/images/tech/mia.webp" },

  // ---- Couriers & accounting ------------------------------------------
  { name: "Poșta Moldovei", tag: "courier" },
  { name: "Nova Poshta", tag: "courier" },
  { name: "DHL", tag: "courier" },
  { name: "SmartBill", tag: "accounting" },

  // ---- AI ---------------------------------------------------------------
  { name: "Claude", tag: "ai", logo: "/images/tech/claude.png" },
  { name: "OpenAI", tag: "ai", logo: "/images/tech/openai.jpg" },
];
