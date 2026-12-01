/**
 * Registry of every blog post on the site — the single source of truth.
 *
 * To publish a post:
 *   1. Create its details page at app/blog/<slug>/page.tsx
 *   2. Set `published: true` on its entry below (and fill in publishedAt)
 *   3. Add its URL to public/sitemap.xml
 *
 * Published posts appear in the archive (/blog/archive/) and are clickable
 * in "Latest Articles" on /blog. Drafts show on /blog as non-clickable cards
 * and are hidden from the archive until their content is ready.
 */

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  image: string;
  imageAlt: string;
  /** ISO date, e.g. "2026-11-26". Required once published. */
  publishedAt?: string;
  readTime: string;
  author: string;
  /** true only when app/blog/<slug>/page.tsx exists */
  published: boolean;
};

export const posts: BlogPost[] = [
  {
    slug: "black-friday-time-tracking-deals-2026",
    title:
      "Save 30% on Workforce Management Software with ZoikoTime Black Friday Offers",
    excerpt:
      "Explore ZoikoTime Black Friday 2026 offers: 30% off the first year of eligible annual plans for time tracking, attendance and workforce intelligence.",
    category: "Black Friday 2026",
    image: "/blog/black-friday-workforce-savings-infographic.webp",
    imageAlt:
      "ZoikoTime Black Friday pricing: Verified $5.60, Governed $10.50, Sovereign $17.50 per worker per month",
    publishedAt: "2026-11-26",
    readTime: "9 min read",
    author: "ZoikoTime Editorial",
    published: true,
  },

  /* ---------- Drafts: waiting for article content ---------- */
  {
    slug: "time-tracking-vs-workforce-assurance",
    title:
      "Time Tracking vs. Workforce Assurance: What Enterprise Buyers Need to Know",
    excerpt:
      "The difference between recording hours and building defensible workforce intelligence — and why it matters for payroll, billing, and compliance teams.",
    category: "Workforce Assurance",
    image: "/LatestArticles/workforce.png",
    imageAlt:
      "Time Tracking vs. Workforce Assurance: What Enterprise Buyers Need to Know",
    readTime: "6 min read",
    author: "ZoikoTime Editorial",
    published: false,
  },
  {
    slug: "professional-services-billable-time-confidence",
    title:
      "How Professional Services Firms Can Improve Billable Time Confidence",
    excerpt:
      "A practical guide to reducing write-offs, improving utilization visibility, and building stronger client billing evidence.",
    category: "Professional Services",
    image: "/LatestArticles/services.png",
    imageAlt:
      "How Professional Services Firms Can Improve Billable Time Confidence",
    readTime: "7 min read",
    author: "ZoikoTime Editorial",
    published: false,
  },
  {
    slug: "responsible-ai-workforce-intelligence-platforms",
    title: "Responsible AI Principles for Workforce Intelligence Platforms",
    excerpt:
      "How AI should support—not replace—accountable human decision-making in workforce oversight.",
    category: "Responsible AI",
    image: "/LatestArticles/ai.png",
    imageAlt: "Responsible AI Principles for Workforce Intelligence Platforms",
    readTime: "5 min read",
    author: "ZoikoTime Editorial",
    published: false,
  },
  {
    slug: "hr-teams-deploying-workforce-analytics",
    title: "What HR Teams Should Know Before Deploying Workforce Analytics",
    excerpt:
      "Key governance, transparency, and worker-rights considerations for HR leaders evaluating workforce intelligence tools.",
    category: "HR Teams",
    image: "/LatestArticles/hr.png",
    imageAlt: "What HR Teams Should Know Before Deploying Workforce Analytics",
    readTime: "8 min read",
    author: "ZoikoTime Editorial",
    published: false,
  },
  {
    slug: "screenshots-redaction-worker-transparency",
    title:
      "A Practical Guide to Screenshots, Redaction, and Worker Transparency",
    excerpt:
      "How to configure screenshot controls responsibly, communicate them clearly, and maintain worker trust.",
    category: "Worker Transparency",
    image: "/LatestArticles/transparency.png",
    imageAlt:
      "A Practical Guide to Screenshots, Redaction, and Worker Transparency",
    readTime: "6 min read",
    author: "ZoikoTime Editorial",
    published: false,
  },
  {
    slug: "audit-ready-workforce-evidence-distributed-teams",
    title: "Why Audit-Ready Workforce Evidence Matters for Distributed Teams",
    excerpt:
      "Building workforce records that support payroll review, billing disputes, HR investigations, and compliance needs.",
    category: "Audit Evidence",
    image: "/LatestArticles/audit.png",
    imageAlt: "Why Audit-Ready Workforce Evidence Matters for Distributed Teams",
    readTime: "7 min read",
    author: "ZoikoTime Editorial",
    published: false,
  },
];

/** Published posts, newest first. */
export function getPublishedPosts(): BlogPost[] {
  return posts
    .filter((p) => p.published)
    .sort((a, b) => (b.publishedAt ?? "").localeCompare(a.publishedAt ?? ""));
}

/** Every post for "Latest Articles": published (newest first), then drafts. */
export function getAllPosts(): BlogPost[] {
  return [...getPublishedPosts(), ...posts.filter((p) => !p.published)];
}

export function postHref(slug: string): string {
  return `/blog/${slug}/`;
}

export function formatPostDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
