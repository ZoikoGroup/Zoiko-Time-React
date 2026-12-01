import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const SITE_URL = "https://zoikotime.com";
const ARTICLE_URL = `${SITE_URL}/blog/black-friday-time-tracking-deals-2026/`;
const IMAGE_PATH = "/blog/black-friday-workforce-savings-infographic.webp";

const TITLE =
  "Save 30% on Workforce Management Software | ZoikoTime Black Friday 2026";
const DESCRIPTION =
  "Explore ZoikoTime Black Friday 2026 offers and save 30% on eligible annual plans. Discover employee time tracking, attendance management and workforce intelligence solutions.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "Black Friday Time Tracking Deals 2026",
    "Workforce Management Software Discounts",
    "Time Tracking Software Black Friday Deals",
    "Employee Time Tracking Software",
    "Workforce Management Solutions",
  ],
  alternates: { canonical: ARTICLE_URL },
  openGraph: {
    type: "article",
    url: ARTICLE_URL,
    title: TITLE,
    description: DESCRIPTION,
    siteName: "ZoikoTime",
    publishedTime: "2026-11-26",
    modifiedTime: "2026-11-27",
    images: [
      {
        url: `${SITE_URL}${IMAGE_PATH}`,
        width: 1536,
        height: 1024,
        alt: "ZoikoTime Black Friday pricing: Verified $5.60, Governed $10.50, Sovereign $17.50 per worker per month",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [`${SITE_URL}${IMAGE_PATH}`],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BlogPosting",
      "@id": `${ARTICLE_URL}#blogposting`,
      mainEntityOfPage: { "@type": "WebPage", "@id": ARTICLE_URL },
      url: ARTICLE_URL,
      headline:
        "Save 30% on Workforce Management Software with ZoikoTime Black Friday Offers",
      description:
        "Discover ZoikoTime's 2026 Black Friday offers and save 30% on eligible annual workforce management plans. Explore time tracking, employee attendance, reporting, and workforce management solutions.",
      image: `${SITE_URL}${IMAGE_PATH}`,
      datePublished: "2026-11-26",
      dateModified: "2026-11-27",
      inLanguage: "en-US",
      author: { "@type": "Organization", name: "ZoikoTime", url: `${SITE_URL}/` },
      publisher: { "@type": "Organization", name: "ZoikoTime", url: `${SITE_URL}/` },
      keywords: [
        "Black Friday Time Tracking Deals 2026",
        "Workforce Management Software Discounts",
        "Time Tracking Software Black Friday Deals",
        "Employee Time Tracking Software",
        "Workforce Management Solutions",
      ],
      about: {
        "@type": "SoftwareApplication",
        name: "ZoikoTime",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
      },
      isPartOf: { "@type": "WebSite", name: "ZoikoTime", url: `${SITE_URL}/` },
    },
    {
      "@type": "FAQPage",
      "@id": `${ARTICLE_URL}#faq`,
      mainEntity: [
        {
          q: "What are the ZoikoTime Black Friday offers for 2026?",
          a: "ZoikoTime's 2026 Black Friday promotion offers eligible new customers 30% off the first year of qualifying annual workforce management plans. The promotion runs from November 20 to November 30, 2026. Pass-through services are excluded.",
        },
        {
          q: "How much can businesses save with ZoikoTime Black Friday deals?",
          a: "Eligible businesses can save 30% on the first year of qualifying annual plans. The Verified plan is reduced from $8 to $5.60 per worker per month, Governed from $15 to $10.50, and Sovereign from $25 to $17.50.",
        },
        {
          q: "What is included in ZoikoTime workforce management software?",
          a: "ZoikoTime provides workforce management capabilities such as employee time tracking, timesheets, approvals, attendance and break controls, project time tracking, reporting, integrations, and policy controls, depending on the selected plan.",
        },
        {
          q: "Is ZoikoTime suitable for small businesses?",
          a: "Yes. ZoikoTime's Verified plan is designed for smaller workforces and single-site operations, offering time tracking, timesheets and approvals, basic reports, and mobile and desktop access.",
        },
        {
          q: "Can growing organizations use ZoikoTime?",
          a: "Yes. ZoikoTime offers different plans for different workforce requirements. The Governed plan supports growing organizations with attendance controls, project time tracking, integrations, and additional reporting capabilities.",
        },
        {
          q: "Does ZoikoTime support remote and hybrid workforces?",
          a: "ZoikoTime offers mobile and desktop access to support time tracking across different working arrangements. Businesses can review the available features and select a plan that fits their workforce requirements.",
        },
        {
          q: "How can I request a ZoikoTime demonstration?",
          a: "Businesses can request a product demonstration through the ZoikoTime Request a Demo page. The demonstration can be tailored to workforce models, compliance needs, integrations, and rollout timelines.",
        },
        {
          q: "Who is eligible for the Black Friday discount?",
          a: "The 2026 Black Friday discount is available to eligible new customers purchasing qualifying annual plans during the promotional period from November 20 to November 30, 2026. Pass-through services are excluded.",
        },
      ].map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
  ],
};

/* ---------- Page content ---------- */

const benefits = [
  ["Improved time management", "Record and organize working hours through structured time tracking."],
  ["Accurate timesheets", "Make it easier for employees and managers to submit, review and approve timesheets."],
  ["Attendance visibility", "Maintain clearer records of employee attendance and presence."],
  ["Better payroll preparation", "Support payroll teams with consistent and reviewable working-time information."],
  ["Operational efficiency", "Reduce unnecessary manual administration and improve workforce processes."],
  ["Workforce reporting", "Use reports and dashboards to understand working-time patterns and operational information."],
];

const capabilities = [
  {
    title: "Employee Time Tracking",
    body: [
      "Time tracking is essential for understanding how working hours are recorded across an organization. ZoikoTime provides time and activity verification capabilities that help businesses maintain structured working-time records.",
      "The platform supports desktop and mobile access, helping teams manage time records across different working environments.",
      "Reliable time records can also help organizations improve the consistency of payroll preparation and project-time reporting.",
    ],
  },
  {
    title: "Timesheets and Approval Management",
    body: [
      "Managing employee timesheets manually can become challenging when businesses have multiple departments, locations or project teams.",
      "ZoikoTime provides timesheet submission, review and approval capabilities that help organize these activities.",
      "A structured approval process allows managers to review submitted information and maintain clearer records before the information moves into subsequent business processes.",
    ],
  },
  {
    title: "Attendance and Presence Management",
    body: [
      "Understanding when employees attend work is an important part of workforce administration.",
      "ZoikoTime offers attendance and presence capabilities that help organizations maintain better visibility into attendance records.",
      "Businesses can also use attendance controls and break-management features available in eligible plans to support their workforce policies.",
    ],
  },
  {
    title: "Workforce Intelligence and Reporting",
    body: [
      "Business leaders need reliable information to understand workforce operations.",
      "ZoikoTime provides reporting and workforce analytics capabilities that help organizations review time records, identify patterns and access operational information through dashboards and reports.",
      "These capabilities can support HR, finance and operations teams when reviewing workforce activity and preparing internal reports.",
    ],
  },
  {
    title: "Privacy-Focused Workforce Accountability",
    body: [
      "Employee monitoring and workplace privacy are important considerations when introducing workforce technology.",
      "ZoikoTime emphasizes governed time records, privacy controls and human oversight. Its platform promotes a privacy-focused approach to workforce accountability rather than invasive employee surveillance.",
      "Businesses can explore the platform's governance and assurance capabilities to understand how workforce records are managed and reviewed. The objective is to support accountability while respecting employee privacy.",
    ],
  },
];

const pricing = [
  { plan: "Verified", regular: "$8.00", sale: "$5.60" },
  { plan: "Governed", regular: "$15.00", sale: "$10.50" },
  { plan: "Sovereign", regular: "$25.00", sale: "$17.50" },
];

const plans = [
  {
    name: "Verified",
    audience: "Designed for smaller teams with approximately 1–25 workers or a single business location.",
    features: ["Employee time tracking", "Timesheets and approvals", "Basic reports", "Mobile and desktop access"],
    note: "The plan provides essential workforce time-recording capabilities for organizations looking to establish more structured time management processes.",
  },
  {
    name: "Governed",
    audience: "Suitable for growing organizations with approximately 26–250 workers. Includes the Verified plan capabilities, together with:",
    features: ["Attendance and break controls", "Project time tracking", "Integrations"],
    note: "This option can help growing teams organize their workforce records and manage operational processes more effectively.",
  },
  {
    name: "Sovereign",
    audience: "Designed for regulated, unionized and multi-country workforces.",
    features: ["Everything included in the Governed plan", "Policy controls", "Advanced reporting", "Priority support"],
    note: "It provides additional workforce governance capabilities for organizations with more complex operational requirements.",
  },
];

const operations = [
  {
    title: "Reduce Manual Administrative Work",
    body: "Manually maintaining employee attendance and timesheets can consume valuable administrative time. Digital time tracking helps organizations organize working-time information in a more structured way, reducing dependence on disconnected spreadsheets and manual processes.",
  },
  {
    title: "Support Better Payroll Accuracy",
    body: "Payroll preparation depends on accurate working-time information. When employee time records, attendance information and approval processes are organized properly, payroll teams can work with more consistent information. ZoikoTime's evidence-backed workforce records are designed to support payroll preparation and improve the reviewability of working-time data.",
  },
  {
    title: "Improve Project-Time Visibility",
    body: "Businesses managing multiple projects need to understand how working hours are allocated. Project time tracking can help managers review time associated with different activities and improve visibility into project-related workforce information.",
  },
  {
    title: "Support Remote and Hybrid Teams",
    body: "Remote and hybrid work arrangements require consistent processes for managing workforce information across locations. A connected workforce platform can help organizations maintain structured records and support managers who oversee teams working from different locations.",
  },
  {
    title: "Strengthen Workforce Governance",
    body: "Businesses operating across different departments or jurisdictions may need consistent policies and review processes. Workforce management technology can help establish structured time classifications, approval procedures and auditable records. These capabilities are particularly useful for organizations that require stronger oversight of workforce information.",
  },
];

const chooseFactors = [
  ["Business Size and Workforce Requirements", "Small businesses may require basic time tracking and timesheet management, while larger organizations may need advanced attendance controls, reporting and policy management."],
  ["Time Tracking Capabilities", "Look for software that supports reliable time recording, organized timesheets and clear approval processes."],
  ["Reporting and Analytics", "Workforce reports can help HR and operations teams understand working-time information and review business performance."],
  ["Privacy and Security", "Employee information should be managed responsibly. Consider the platform's privacy controls, access management and data governance practices."],
  ["Flexibility and Scalability", "Choose a solution that can support your organization as its workforce, locations and operational requirements change."],
];

const reasons = [
  "Structured employee time tracking.",
  "Timesheet submission and approval management.",
  "Attendance and break-management capabilities.",
  "Project time tracking.",
  "Workforce reporting and analytics.",
  "Policy-based workforce governance.",
  "Privacy-focused workforce assurance.",
  "Desktop and mobile access.",
];

const faqs = [
  {
    q: "What are the ZoikoTime Black Friday offers for 2026?",
    a: "ZoikoTime is offering 30% off the first year of eligible annual plans for new customers from November 20 to November 30, 2026.",
  },
  {
    q: "How much can businesses save with ZoikoTime Black Friday deals?",
    a: "Eligible customers can save 30% on the first year of their annual subscription. Published promotional prices include $5.60 per worker per month for Verified, $10.50 for Governed and $17.50 for Sovereign.",
  },
  {
    q: "What is included in ZoikoTime workforce management software?",
    a: "ZoikoTime offers employee time tracking, timesheets and approvals, attendance and presence management, reporting, workforce analytics and policy-based controls.",
  },
  {
    q: "Is ZoikoTime suitable for small businesses?",
    a: "Yes. The Verified plan is designed for businesses with approximately 1–25 workers or a single site, offering time tracking, timesheets, approvals and basic reports.",
  },
  {
    q: "Can growing organizations use ZoikoTime?",
    a: "Yes. The Governed plan is designed for organizations with approximately 26–250 workers and includes additional capabilities such as attendance and break controls, project time tracking and integrations.",
  },
  {
    q: "Does ZoikoTime support remote and hybrid workforces?",
    a: "ZoikoTime is designed to support distributed workforces through structured time records, desktop and mobile access, workforce reporting and policy-based controls.",
  },
  {
    q: "How can I request a ZoikoTime demonstration?",
    a: "Visit the ZoikoTime Request a Demo Page, complete the required business information and submit your request to arrange a personalized product demonstration.",
  },
  {
    q: "Who is eligible for the Black Friday discount?",
    a: "The published promotion is available to new customers purchasing eligible annual subscriptions. Pass-through services are excluded. Businesses should review the official offer terms before purchasing.",
  },
];

const toc = [
  ["why-it-matters", "Why workforce management software matters"],
  ["discover-zoikotime", "Discover ZoikoTime"],
  ["black-friday-offer", "Black Friday 2026: save 30%"],
  ["business-operations", "How time tracking improves operations"],
  ["how-to-choose", "How to choose the right solution"],
  ["why-zoikotime", "Why consider ZoikoTime this Black Friday"],
  ["get-started", "How to get started"],
  ["faqs", "FAQs"],
];

/* ---------- Small presentational helpers ---------- */

const linkCls =
  "font-semibold text-teal-700 underline decoration-teal-600/40 underline-offset-4 hover:decoration-teal-600 dark:text-teal-400";

function H2({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2
      id={id}
      className="scroll-mt-28 pt-4 text-2xl font-bold leading-tight tracking-tight text-slate-900 sm:text-3xl dark:text-white"
    >
      {children}
    </h2>
  );
}

function Answer({ children }: { children: React.ReactNode }) {
  return (
    <p className="rounded-xl border-l-4 border-teal-600 bg-teal-50/70 px-5 py-4 text-[15px] font-medium leading-7 text-slate-800 dark:bg-teal-950/30 dark:text-slate-200">
      {children}
    </p>
  );
}

function Check() {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-teal-600">
      <path
        fillRule="evenodd"
        d="M16.7 5.3a1 1 0 0 1 0 1.4l-8 8a1 1 0 0 1-1.4 0l-4-4a1 1 0 1 1 1.4-1.4L8 12.6l7.3-7.3a1 1 0 0 1 1.4 0Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

/* ---------- Page ---------- */

export default function Page() {
  return (
    <article className="bg-white text-slate-700 dark:bg-slate-950 dark:text-slate-300">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      {/* Hero */}
      <header className="border-b border-slate-200 bg-gradient-to-b from-slate-50 to-white px-4 pb-12 pt-14 sm:px-6 sm:pt-20 dark:border-slate-800 dark:from-slate-900 dark:to-slate-950">
        <div className="mx-auto max-w-4xl">
          <nav aria-label="Breadcrumb" className="mb-6 text-xs text-slate-500 dark:text-slate-400">
            <Link href="/blog/" className="hover:text-teal-600">Blog</Link>
            <span className="mx-2">/</span>
            <Link href="/blog/archive/" className="hover:text-teal-600">Archive</Link>
            <span className="mx-2">/</span>
            <span>Black Friday 2026</span>
          </nav>

          <div className="mb-5 flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-orange-100 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-orange-700 dark:bg-orange-950/40 dark:text-orange-300">
              Black Friday 2026
            </span>
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-teal-600">
              Workforce Management
            </span>
          </div>

          <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl md:text-5xl dark:text-white">
            Save 30% on Workforce Management Software with ZoikoTime Black Friday Offers
          </h1>

          <p className="mt-6 max-w-3xl text-base leading-8 text-slate-600 sm:text-lg dark:text-slate-400">
            Explore ZoikoTime&apos;s Black Friday 2026 offers and save 30% on the first year of
            eligible annual plans — employee time tracking, attendance management and workforce
            intelligence at promotional pricing.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span>ZoikoTime Editorial</span>
            <span>•</span>
            <time dateTime="2026-11-26">November 26, 2026</time>
            <span>•</span>
            <span>Updated <time dateTime="2026-11-27">November 27, 2026</time></span>
            <span>•</span>
            <span>9 min read</span>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
        {/* Feature image */}
        <figure className="overflow-hidden rounded-2xl border border-slate-200 shadow-sm dark:border-slate-800">
          <Image
            src={IMAGE_PATH}
            alt="ZoikoTime Black Friday pricing: Verified $8.00 to $5.60, Governed $15.00 to $10.50, Sovereign $25.00 to $17.50 per worker per month"
            width={1536}
            height={1024}
            priority
            sizes="(max-width: 896px) 100vw, 896px"
            className="h-auto w-full"
          />
        </figure>

        <div className="mt-12 space-y-6 text-[17px] leading-8">
          {/* Introduction */}
          <p>
            Managing employee working hours, attendance, timesheets and workforce performance is an
            important responsibility for every growing business. As organizations expand their teams
            and adopt remote and hybrid working arrangements, maintaining accurate workforce records
            becomes increasingly important.
          </p>
          <p>
            Businesses need reliable technology that helps them manage working time, improve
            operational visibility and maintain consistent workforce policies.
          </p>
          <p>
            To help businesses explore modern workforce technology, ZoikoTime is offering a special
            Black Friday 2026 promotion, providing <strong>30% off the first year of eligible annual
            plans</strong> for new customers. This limited-time offer gives organizations an
            opportunity to access workforce management capabilities at reduced subscription prices.
          </p>
          <p>
            Whether a company manages a small team, a growing organization or a distributed workforce,
            investing in suitable technology can simplify daily operations and improve workforce
            accountability.
          </p>
          <p>
            With the <strong>Black Friday Time Tracking Deals 2026</strong>, businesses can explore
            ZoikoTime&apos;s time tracking and workforce management platform while benefiting from
            promotional annual subscription pricing.
          </p>
          <p>
            Discover the{" "}
            <Link href="/black-friday/" className={linkCls}>ZoikoTime Black Friday Deals</Link>{" "}
            and explore how the platform can support your organization&apos;s workforce management
            requirements.
          </p>

          {/* Table of contents */}
          <nav
            aria-label="Table of contents"
            className="my-10 rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900"
          >
            <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              In this article
            </p>
            <ol className="grid gap-2 text-[15px] sm:grid-cols-2">
              {toc.map(([id, label], i) => (
                <li key={id}>
                  <a href={`#${id}`} className="text-slate-700 hover:text-teal-600 dark:text-slate-300">
                    <span className="mr-2 text-teal-600">{i + 1}.</span>
                    {label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          {/* Why it matters */}
          <H2 id="why-it-matters">Why Workforce Management Software Matters for Modern Businesses</H2>
          <Answer>
            Workforce management software helps organizations organize employee time records,
            attendance, timesheets and workforce information through structured digital processes.
          </Answer>
          <p>
            Workforce management involves more than recording employee attendance. Businesses must
            coordinate working hours, monitor attendance records, manage timesheets, review approvals
            and maintain accurate information for payroll and operational reporting.
          </p>
          <p>
            When these processes rely heavily on manual spreadsheets or disconnected systems,
            organizations may experience administrative delays, inconsistent records and difficulties
            identifying discrepancies.
          </p>
          <p>
            Modern workforce management software helps bring essential workforce information into a
            more structured environment. Important benefits include:
          </p>
          <ul className="grid gap-4 sm:grid-cols-2">
            {benefits.map(([title, body]) => (
              <li
                key={title}
                className="rounded-xl border border-slate-200 p-5 text-[15px] leading-7 dark:border-slate-800"
              >
                <span className="block font-semibold text-slate-900 dark:text-white">{title}</span>
                {body}
              </li>
            ))}
          </ul>
          <p>
            Choosing suitable workforce management technology can help organizations establish more
            consistent processes while supporting their changing operational needs.
          </p>

          {/* Discover ZoikoTime */}
          <H2 id="discover-zoikotime">Discover ZoikoTime: A Smarter Approach to Workforce Management</H2>
          <Answer>
            ZoikoTime provides workforce time-recording, attendance, timesheet approval and workforce
            intelligence capabilities to help businesses maintain structured, evidence-backed
            working-time records.
          </Answer>
          <p>
            ZoikoTime is designed to help organizations create reliable workforce records for payroll,
            billing, compliance and audit requirements.
          </p>
          <p>
            The platform combines time tracking, attendance management, timesheet approvals,
            workforce intelligence and reporting capabilities within a connected environment. Rather
            than relying only on manual time entries, organizations can use structured processes to
            capture, classify and review working-time information.
          </p>
          <div className="space-y-8 pt-2">
            {capabilities.map((c, i) => (
              <section key={c.title}>
                <h3 className="flex items-baseline gap-3 text-xl font-semibold text-slate-900 dark:text-white">
                  <span className="text-teal-600">{i + 1}.</span>
                  {c.title}
                </h3>
                <div className="mt-3 space-y-4">
                  {c.body.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          {/* Black Friday offer */}
          <H2 id="black-friday-offer">ZoikoTime Black Friday 2026: Save 30% on Eligible Annual Plans</H2>
          <Answer>
            New customers can receive 30% off the first year of eligible ZoikoTime annual
            subscriptions during the November 20–30, 2026 Black Friday promotion.
          </Answer>
          <p>
            One of the biggest highlights for businesses exploring workforce technology this year is
            the ZoikoTime Black Friday promotion. From November 20 through November 30, 2026, eligible
            new customers can receive 30% off the first year of eligible annual plans.
          </p>
          <p>
            This offer gives businesses an opportunity to invest in time tracking and workforce
            management technology while reducing their first-year subscription costs.
          </p>

          <h3 className="pt-2 text-xl font-semibold text-slate-900 dark:text-white">
            ZoikoTime Black Friday Pricing
          </h3>
          <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
            <table className="w-full min-w-[420px] text-left text-[15px]">
              <thead className="bg-slate-50 text-slate-900 dark:bg-slate-900 dark:text-white">
                <tr>
                  <th scope="col" className="px-5 py-4 font-semibold">Plan</th>
                  <th scope="col" className="px-5 py-4 font-semibold">Regular Price</th>
                  <th scope="col" className="bg-orange-500 px-5 py-4 font-semibold text-white">
                    Black Friday Price
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {pricing.map((row) => (
                  <tr key={row.plan}>
                    <th scope="row" className="px-5 py-4 font-semibold text-slate-900 dark:text-white">
                      {row.plan}
                    </th>
                    <td className="px-5 py-4 text-slate-500 line-through dark:text-slate-400">{row.regular}</td>
                    <td className="bg-orange-50 px-5 py-4 text-lg font-bold text-orange-600 dark:bg-orange-950/30 dark:text-orange-400">
                      {row.sale}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Prices are per worker per month. The Black Friday discount applies to the first year of
            eligible annual subscriptions.
          </p>

          <div className="grid gap-5 pt-2 md:grid-cols-3">
            {plans.map((p) => (
              <section
                key={p.name}
                className="flex flex-col rounded-2xl border border-slate-200 p-6 text-[15px] leading-7 dark:border-slate-800"
              >
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">{p.name} Plan</h3>
                <p className="mt-2 text-slate-600 dark:text-slate-400">{p.audience}</p>
                <ul className="mt-4 space-y-2">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-2">
                      <Check />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">{p.note}</p>
              </section>
            ))}
          </div>

          <h3 className="pt-4 text-xl font-semibold text-slate-900 dark:text-white">Enterprise Plan</h3>
          <p>
            Businesses with complex or strategic deployment requirements can explore the Enterprise
            option. Enterprise services are based on custom contract pricing and include capabilities
            such as global deployment, compliance workflows, single sign-on, provisioning and dedicated
            enterprise support.
          </p>
          <p>
            Businesses should{" "}
            <Link href="/contact-sales/" className={linkCls}>contact the ZoikoTime sales team</Link>{" "}
            to discuss enterprise requirements and pricing.
          </p>
          <aside className="rounded-xl border border-orange-200 bg-orange-50 px-5 py-4 text-[15px] leading-7 text-slate-700 dark:border-orange-900/50 dark:bg-orange-950/20 dark:text-slate-300">
            <strong className="text-slate-900 dark:text-white">Important offer information:</strong>{" "}
            The 30% promotion applies to the first year of eligible annual subscriptions for new
            customers. Pass-through services are excluded. Enterprise pricing is separately
            customized, so businesses should confirm applicable terms with the sales team.
          </aside>

          {/* Business operations */}
          <H2 id="business-operations">How Time Tracking Software Can Improve Business Operations</H2>
          <Answer>
            Time tracking software helps businesses maintain organized working-time records, improve
            timesheet visibility and support more consistent payroll and project reporting processes.
          </Answer>
          <p>
            Investing in suitable time tracking software can help businesses establish better control
            over working-time information. Here are some ways modern time tracking technology can
            support everyday operations.
          </p>
          <div className="space-y-6">
            {operations.map((o) => (
              <section key={o.title}>
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{o.title}</h3>
                <p className="mt-2">{o.body}</p>
              </section>
            ))}
          </div>

          {/* How to choose */}
          <H2 id="how-to-choose">How to Choose the Right Workforce Management Solutions</H2>
          <Answer>
            The right workforce management solution should match your organization&apos;s workforce
            size, time-tracking requirements, reporting needs, privacy expectations and future growth
            plans.
          </Answer>
          <p>
            Selecting workforce management software requires an understanding of your
            organization&apos;s size, operational requirements and workforce structure. Before choosing
            a platform, businesses should consider several important factors.
          </p>
          <ol className="space-y-5">
            {chooseFactors.map(([title, body], i) => (
              <li key={title} className="flex gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-teal-600 text-sm font-bold text-white">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-semibold text-slate-900 dark:text-white">{title}</h3>
                  <p className="mt-1">{body}</p>
                </div>
              </li>
            ))}
          </ol>
          <p>
            ZoikoTime offers different subscription options to accommodate businesses with different
            workforce management needs.
          </p>

          {/* Why ZoikoTime */}
          <H2 id="why-zoikotime">Why Consider ZoikoTime This Black Friday?</H2>
          <Answer>
            ZoikoTime combines time tracking, attendance management, timesheet approvals and workforce
            intelligence, while its Black Friday promotion offers eligible new customers 30% off the
            first year of annual plans.
          </Answer>
          <p>
            Black Friday is an opportunity for businesses to review their technology investments and
            identify solutions that can improve operational efficiency. ZoikoTime combines workforce
            time tracking, timesheet approvals, attendance management, reporting and workforce
            intelligence within one platform.
          </p>
          <p>
            The 2026 Black Friday promotion makes eligible annual subscriptions more affordable for new
            customers during the promotional period. Reasons to explore ZoikoTime include:
          </p>
          <ul className="grid gap-x-6 gap-y-2 sm:grid-cols-2">
            {reasons.map((r) => (
              <li key={r} className="flex gap-2">
                <Check />
                <span>{r}</span>
              </li>
            ))}
          </ul>
          <p>
            Businesses can explore the platform and review its available capabilities through the{" "}
            <Link href="/" className={linkCls}>Official ZoikoTime Website</Link>.
          </p>

          {/* Get started */}
          <H2 id="get-started">How to Get Started with ZoikoTime</H2>
          <p>
            Getting started with workforce management software should begin with understanding your
            business requirements. Businesses interested in ZoikoTime can follow these steps:
          </p>
          <ol className="space-y-4">
            <li className="rounded-xl border border-slate-200 p-5 dark:border-slate-800">
              <h3 className="font-semibold text-slate-900 dark:text-white">Step 1: Explore the Platform</h3>
              <p className="mt-1">
                Visit the <Link href="/" className={linkCls}>Official ZoikoTime Website</Link> to
                understand its time tracking, attendance, timesheet and workforce intelligence
                capabilities.
              </p>
            </li>
            <li className="rounded-xl border border-slate-200 p-5 dark:border-slate-800">
              <h3 className="font-semibold text-slate-900 dark:text-white">Step 2: Review the Black Friday Plans</h3>
              <p className="mt-1">
                Explore the{" "}
                <Link href="/black-friday/" className={linkCls}>ZoikoTime Black Friday Deals</Link>{" "}
                and compare the features of Verified, Governed and Sovereign plans.
              </p>
            </li>
            <li className="rounded-xl border border-slate-200 p-5 dark:border-slate-800">
              <h3 className="font-semibold text-slate-900 dark:text-white">Step 3: Identify Your Business Requirements</h3>
              <p className="mt-1">
                Consider your workforce size, attendance management needs, reporting requirements and
                operational policies.
              </p>
            </li>
            <li className="rounded-xl border border-slate-200 p-5 dark:border-slate-800">
              <h3 className="font-semibold text-slate-900 dark:text-white">Step 4: Book a ZoikoTime Product Demonstration</h3>
              <p className="mt-1">
                If you want to understand how ZoikoTime can support your organization, arrange a
                personalized product demonstration. Visit the{" "}
                <Link href="/request-a-demo/" className={linkCls}>ZoikoTime Request a Demo Page</Link>{" "}
                to book a 30-minute demonstration and discuss your workforce model, compliance needs,
                integrations and rollout requirements.
              </p>
            </li>
            <li className="rounded-xl border border-slate-200 p-5 dark:border-slate-800">
              <h3 className="font-semibold text-slate-900 dark:text-white">Step 5: Choose an Appropriate Subscription</h3>
              <p className="mt-1">
                After reviewing the available options, select the eligible annual plan that best
                matches your organization&apos;s requirements. Confirm the promotional terms before
                subscribing.
              </p>
            </li>
          </ol>

          {/* FAQs */}
          <H2 id="faqs">Frequently Asked Questions (FAQs)</H2>
          <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 dark:divide-slate-800 dark:border-slate-800">
            {faqs.map((f, i) => (
              <details key={f.q} className="group px-5 py-4 sm:px-6" open={i === 0}>
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-semibold text-slate-900 dark:text-white [&::-webkit-details-marker]:hidden">
                  <h3 className="text-base sm:text-[17px]">
                    {i + 1}. {f.q}
                  </h3>
                  <span
                    aria-hidden="true"
                    className="mt-0.5 text-xl leading-none text-teal-600 transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 text-[15px] leading-7 text-slate-600 dark:text-slate-400">{f.a}</p>
              </details>
            ))}
          </div>

          {/* Conclusion */}
          <H2 id="conclusion">Conclusion: Make Workforce Management More Efficient with ZoikoTime</H2>
          <p>
            Effective workforce management is essential for businesses looking to improve
            time-recording processes, maintain accurate employee records and support better
            operational decisions.
          </p>
          <p>
            With capabilities covering employee time tracking, attendance, timesheets, approvals,
            workforce intelligence and reporting, ZoikoTime provides organizations with a connected
            approach to managing workforce information.
          </p>
          <p>
            The ZoikoTime Black Friday 2026 offer provides 30% off the first year of eligible annual
            plans, giving new customers an opportunity to explore workforce management technology at
            promotional pricing.
          </p>
          <p>
            Whether you operate a small business, manage a growing workforce or oversee teams across
            multiple locations, choosing suitable workforce management software can help establish
            more consistent and accountable processes.
          </p>
        </div>

        {/* CTA */}
        <section className="mt-14 rounded-3xl bg-slate-900 px-6 py-10 text-center sm:px-10 dark:bg-slate-900 dark:ring-1 dark:ring-slate-800">
          <p className="text-2xl font-bold text-white sm:text-3xl">Make every work hour count with ZoikoTime.</p>
          <p className="mx-auto mt-3 max-w-xl text-[15px] leading-7 text-slate-300">
            Explore the ZoikoTime Black Friday Deals, visit the Official ZoikoTime Website or Book a
            ZoikoTime Product Demonstration to discover how ZoikoTime can support your organization.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/black-friday/"
              className="rounded-lg bg-orange-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
            >
              Explore Black Friday Deals
            </Link>
            <Link
              href="/request-a-demo/"
              className="rounded-lg border border-slate-600 px-6 py-3 text-sm font-semibold text-white transition hover:border-teal-400 hover:text-teal-300"
            >
              Book a Product Demonstration
            </Link>
            <Link
              href="/"
              className="rounded-lg border border-slate-600 px-6 py-3 text-sm font-semibold text-white transition hover:border-teal-400 hover:text-teal-300"
            >
              Visit ZoikoTime
            </Link>
          </div>
        </section>
      </div>
    </article>
  );
}
