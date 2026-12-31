import Image from "next/image";
import Link from "next/link";
import { Poppins } from "next/font/google";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedinIn,
  FaPinterest,
  FaThreads,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const LOGIN_URL = "https://getzoikotime.com/start";

interface FooterLink {
  label: string;
  href: string;
  /** Green, semi-bold link */
  highlight?: boolean;
  /** Shows the arrow badge after the label */
  arrow?: boolean;
}

interface FooterSection {
  title: string;
  links: FooterLink[];
}

const trustLinks: FooterLink[] = [
  { label: "SOC 2 Type II", href: "/compliance-assurance" },
  { label: "ISO 27001", href: "/compliance-assurance" },
  { label: "GDPR", href: "/compliance-assurance" },
  { label: "CCPA/CPRA", href: "/privacy-notice" },
  { label: "Enterprise SLA", href: "/service-level-agreement" },
];

const primarySections: FooterSection[] = [
  {
    title: "Product",
    links: [
      { label: "Product Overview", href: "/product-overview" },
      { label: "How ZoikoTime Works", href: "/how-zoikotime-works" },
      { label: "Operating Model", href: "/operating-model" },
      { label: "Time & Attendance", href: "/verify-time-attendance" },
      { label: "Timesheets & Approvals", href: "/time-sheet-approvals" },
      { label: "HR & Leave", href: "/hr-people-teams" },
      { label: "Truth & Evidence", href: "/auditable-time-records" },
      { label: "Evidence Ledger", href: "/evidence-ledger" },
      { label: "Reports & Dashboards", href: "/reports-dashboards" },
      { label: "Desktop & Mobile Apps", href: "/desktop-and-mobile-apps" },
      { label: "Zoiko Sema Integration", href: "/zoiko-sema-integration" },
      { label: "Kairos Assistant", href: "/kairos-assistant" },
    ],
  },
  {
    title: "Platform",
    links: [
      { label: "Workforce Intelligence", href: "/workforce" },
      { label: "Time & Activity Verification", href: "/time-and-activity-verification" },
      { label: "Session & Identity Assurance", href: "/session-and-identity-assurance" },
      { label: "Evidence Capture", href: "/evidence-capture" },
      { label: "Screenshots & Redaction Controls", href: "/screenshots-and-redaction-controls" },
      { label: "Policy & Location Context", href: "/policy-and-location-context" },
      { label: "Integrity & Anomaly Detection", href: "/integrity-and-anomaly-detection" },
      { label: "Reporting & Workforce Analytics", href: "/reporting-and-workforce-analytics" },
      { label: "Audit & HR Enablement", href: "/audit-and-hr-enablement" },
      { label: "ZoikoTime Mobile App", href: "/mobile-app" },
      { label: "Shift Integrity Controls", href: "/shift-integrity-controls" },
      { label: "Attendance & Presence", href: "/verify-time-attendance" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "By Role", href: "/solutions#solutions", highlight: true },
      { label: "By Business Need", href: "/solutions#by-business-need", highlight: true },
      { label: "By Environment", href: "/solutions#by-environment", highlight: true },
      { label: "Distributed Workforces", href: "/distributed-workforces" },
      { label: "Client-Billable Teams", href: "/client-billable" },
      { label: "Contractor & Gig Teams", href: "/contractor" },
      { label: "Regulated Industries", href: "/regulated-industries" },
      { label: "Professional Services Firms", href: "/professional-services-firms" },
      { label: "Finance & Compliance Teams", href: "/compliance" },
      { label: "HR, Legal & Operations Teams", href: "/hr-legal-operations" },
      { label: "Payroll & Timesheet Integrity", href: "/payroll-and-timesheet-integrity" },
      { label: "Enterprise Workforce Governance", href: "/enterprise-workforce-governance" },
      { label: "Workforce Assurance Programs", href: "/workforce-assurance" },
    ],
  },
  {
    title: "Plans & Pricing",
    links: [
      { label: "View All Plans", href: "/pricing#plans" },
      { label: "Compare Plans", href: "/pricing#compare-plans" },
      { label: "Verified", href: "/pricing#verified" },
      { label: "Governed", href: "/pricing#governed" },
      { label: "Sovereign", href: "/pricing#sovereign" },
      { label: "Enterprise", href: "/pricing#enterprise" },
      { label: "Monthly vs. Annual Billing", href: "/pricing#annual-pricing" },
      { label: "Enterprise Volume Pricing", href: "/see-your-custom-quote" },
      { label: "Pricing FAQs", href: "/pricing#pricing-faqs" },
      { label: "Start Free Trial", href: "/start-free", highlight: true },
      { label: "Request a Demo", href: "/request-a-demo", highlight: true },
      { label: "Contact Sales", href: "/contact-sales", highlight: true },
    ],
  },
  {
    title: "Enterprise",
    links: [
      { label: "Enterprise Platform", href: "/enterprise" },
      { label: "Enterprise Overview", href: "/enterprise" },
      { label: "Administration & Policy Controls", href: "/administration-policy-controls" },
      { label: "Identity & Access Management", href: "/identity-access-management" },
      { label: "Enterprise Integrations", href: "/enterprise-integrations" },
      { label: "Analytics & Reporting", href: "/analytics-reporting" },
      { label: "Global Deployment", href: "/global-deployment" },
      { label: "Adoption & Support", href: "/training-adoption" },
      { label: "Implementation Services", href: "/implementation-services" },
      { label: "Data Migration", href: "/data-migration" },
      { label: "Enterprise Support", href: "/enterprise-support" },
      { label: "Procurement & Legal Resources", href: "/procurement-and-legal-resources" },
    ],
  },
];

const secondarySections: FooterSection[] = [
  {
    title: "Trust & Governance",
    links: [
      { label: "Trust", href: "/trust-center#trust", highlight: true },
      { label: "Governance", href: "/trust-center#governance", highlight: true },
      { label: "Assurance", href: "/trust-center#assurance", highlight: true },
      { label: "Security Overview", href: "/security-overview" },
      { label: "Privacy Controls", href: "/privacy-controls" },
      { label: "Transparency Center", href: "/transparency-center" },
      { label: "Worker Transparency Notice", href: "/worker-transparency-notice" },
      { label: "AI & Automated Insights Policy", href: "/ai-and-automated-insights-policy" },
      { label: "Data Retention & Legal Hold", href: "/data-retention-and-legal-hold" },
      { label: "Service Level Agreement", href: "/service-level-agreement" },
      { label: "Audit-Grade Evidence", href: "/audit-grade-evidence" },
      { label: "Incident & Availability Status", href: "/status", arrow: true },
      { label: "Responsible AI", href: "/responsible-ai" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Learn", href: "/resources#resources", highlight: true },
      { label: "Use ZoikoTime", href: "/resources#use-zoikotime", highlight: true },
      { label: "Build & Stay Updated", href: "/resources#build-stay-updated", highlight: true },
      { label: "Case Studies", href: "/case-studies" },
      { label: "Implementation Guide", href: "/implementation-guide" },
      { label: "Product Documentation", href: "/product-documentation" },
      { label: "Admin Guide", href: "/admin-guide" },
      { label: "Worker Guide", href: "/worker-guide" },
      { label: "Help Center", href: "/help-center" },
      { label: "FAQs", href: "/faqs" },
      { label: "Blog & Insights", href: "/blog" },
      { label: "Request a Demo", href: "/request-a-demo" },
      { label: "Contact Sales", href: "/contact-sales" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About ZoikoTime", href: "/about-us" },
      { label: "About Zoiko Tech Inc.", href: "/about-zoikotech" },
      { label: "Leadership & Governance", href: "/leadership-governance" },
      { label: "Enterprise Readiness", href: "/enterprise-readiness" },
      { label: "Partners", href: "/partners" },
      { label: "Careers", href: "/careers" },
      { label: "Press & Media", href: "/press-and-media" },
      { label: "Contact", href: "/contact" },
      { label: "For Employers", href: "/" },
      { label: "For Workers", href: "/solutions-workers" },
      { label: "Download", href: "/download-zoiko-time" },
      { label: "Log In", href: LOGIN_URL },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Terms of Service", href: "/terms-of-service" },
      { label: "Subscription Terms", href: "/subscription-terms" },
      { label: "Data Processing Addendum", href: "/data-processing-addendum" },
      { label: "Privacy Notice", href: "/privacy-notice" },
      { label: "Cookie Notice", href: "/cookie-notice" },
      { label: "Acceptable Use Policy", href: "/acceptable-use-policy" },
      { label: "Subprocessor List", href: "/subprocessor-list" },
      { label: "Security Addendum", href: "/security-addendum" },
      { label: "Service Level Agreement", href: "/service-level-agreement" },
      {
        label: "Data Retention, Deletion & Legal Hold Policy",
        href: "/data-retention-deletion-and-legal-hold-policy",
      },
      { label: "Accessibility", href: "/accessibility" },
      { label: "Cookie Settings", href: "/cookie-notice#manage-cookies" },
    ],
  },
];

const offices = [
  {
    title: "Global Headquarters",
    lines: ["1401 21st Street, Suite R", "Sacramento, CA 95811", "United States"],
  },
  {
    title: "European Headquarters",
    lines: ["167–169 Great Portland Street", "5th Floor, London W1W 5PF", "United Kingdom"],
  },
  {
    title: "Pan-African Headquarters",
    lines: [
      "9th Floor, 5th Street, Sandhurst",
      "Sandton, Johannesburg, Gauteng 2196",
      "South Africa",
    ],
  },
  {
    title: "Pan-Asian Headquarters",
    lines: [
      "17, 2nd Floor, 7th Main Road, II Stage",
      "Hoysala Nagar, Indiranagar, Bengaluru North",
      "Bengaluru, Karnataka 560038, India",
    ],
  },
];

const socialLinks = [
  { name: "LinkedIn", href: "https://www.linkedin.com/company/zoiko-time", Icon: FaLinkedinIn },
  { name: "X", href: "https://x.com/ZoikoTime", Icon: FaXTwitter },
  { name: "Facebook", href: "https://www.facebook.com/ZoikoTime/", Icon: FaFacebook },
  { name: "Instagram", href: "https://www.instagram.com/zoikotime/", Icon: FaInstagram },
  { name: "YouTube", href: "https://www.youtube.com/@ZoikoTime", Icon: FaYoutube },
  { name: "Pinterest", href: "https://www.pinterest.com/zoikotime/", Icon: FaPinterest },
  { name: "Threads", href: "https://www.threads.com/@zoikotime", Icon: FaThreads },
];

const subLegalLinks: FooterLink[] = [
  { label: "Privacy Notice", href: "/privacy-notice" },
  { label: "Terms of Service", href: "/terms-of-service" },
  { label: "Data Processing Addendum", href: "/data-processing-addendum" },
  { label: "Cookie Notice", href: "/cookie-notice" },
  { label: "Service Level Agreement", href: "/service-level-agreement" },
  { label: "Subprocessors", href: "/subprocessor-list" },
  { label: "Accessibility", href: "/accessibility" },
];

const CONTAINER = "mx-auto w-full max-w-[1288px] px-6";

function ArrowBadge() {
  return (
    <svg
      viewBox="0 0 12 12"
      aria-hidden="true"
      className="ml-1.5 inline-block size-3 shrink-0 align-[-1px]"
    >
      <rect width="12" height="12" rx="2" fill="#9fb6cd" />
      <path
        d="M3.5 8.5 8 4M4.5 3.5h4v4"
        fill="none"
        stroke="#fff"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function LinkColumn({ title, links }: FooterSection) {
  return (
    <div>
      <h3 className="text-base font-semibold leading-6 text-white">{title}</h3>
      <ul className="mt-4 flex flex-col gap-[11px]">
        {links.map((link) => (
          <li key={link.label} className="text-sm leading-[21px]">
            <Link
              href={link.href}
              className={`transition-colors hover:text-white ${
                link.highlight ? "font-semibold text-[#34d18b]" : "text-[#c3cedb]"
              }`}
            >
              {link.label}
              {link.arrow && <ArrowBadge />}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className={`${poppins.className} w-full bg-[#0b1b33] text-white`}>
      {/* Brand */}
      <div className="border-b-[3px] border-[#34d18b] bg-white">
        <div
          className={`${CONTAINER} flex flex-col gap-6 pb-8 pt-12 lg:flex-row lg:gap-[30px] lg:pt-[72px]`}
        >
          <Link href="/" className="shrink-0 lg:w-[333px]">
            <Image
              src="/images/zoikotime-logo.webp"
              alt="ZoikoTime"
              width={720}
              height={113}
              className="h-auto w-[240px] sm:w-[333px]"
            />
          </Link>

          <div className="lg:border-l lg:border-slate-200 lg:pl-[30px]">
            <h2 className="text-xl font-bold leading-8 tracking-tight text-[#0b1b33] sm:text-2xl">
              Workforce Assurance &amp; Performance Intelligence
            </h2>
            <p className="mt-2 max-w-[780px] text-[15px] leading-[23px] text-slate-600">
              ZoikoTime brings time tracking, attendance, HR, and workforce
              analytics together. Teams can verify hours, resolve timesheet
              discrepancies, and use the same records for payroll, client
              billing, and audits.
            </p>
          </div>
        </div>
      </div>

      {/* Trust bar */}
      <div className="bg-[#0c2742]">
        <div
          className={`${CONTAINER} flex flex-wrap items-center gap-x-[34px] gap-y-3 py-4 text-sm leading-6`}
        >
          <Link
            href="/trust-center"
            className="text-[15px] font-semibold text-[#34d18b] transition-colors hover:text-white"
          >
            Trust Center
          </Link>
          {trustLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-[#e6edf5] transition-colors hover:text-white"
            >
              {link.label}
              <ArrowBadge />
            </Link>
          ))}
          <Link
            href="/system-status"
            className="font-medium text-[#34d18b] transition-colors hover:text-white lg:ml-auto"
          >
            System Status
            <ArrowBadge />
          </Link>
        </div>
      </div>

      {/* Link directory */}
      <nav aria-label="Footer" className={`${CONTAINER} py-11`}>
        <div className="grid grid-cols-2 gap-x-5 gap-y-10 sm:gap-x-[30px] md:grid-cols-3 lg:grid-cols-5">
          {primarySections.map((section) => (
            <LinkColumn key={section.title} {...section} />
          ))}
        </div>

        <div className="mt-11 grid grid-cols-2 gap-x-5 gap-y-10 border-t border-[#1f2e43] pt-10 sm:gap-x-[30px] lg:grid-cols-4">
          {secondarySections.map((section) => (
            <LinkColumn key={section.title} {...section} />
          ))}
        </div>
      </nav>

      {/* Offices */}
      <div className="border-y border-[#1f2e43] bg-[#0c2742]">
        <div
          className={`${CONTAINER} grid grid-cols-1 gap-x-[30px] gap-y-8 py-[34px] sm:grid-cols-2 lg:grid-cols-4`}
        >
          {offices.map((office) => (
            <div key={office.title}>
              <h3 className="text-base font-semibold leading-6 text-[#34d18b]">
                {office.title}
              </h3>
              <address className="mt-2 text-[13px] not-italic leading-[21.5px] text-[#8c9bad]">
                {office.lines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
            </div>
          ))}
        </div>
      </div>

      {/* Social and quick legal links */}
      <div className="border-b border-[#1f2e43]">
        <div className={`${CONTAINER} py-5`}>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <h3 className="text-sm font-semibold text-white">Follow Us</h3>
            <div className="flex flex-wrap items-center gap-1.5">
              {socialLinks.map(({ name, href, Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  title={name}
                  className="flex size-7 items-center justify-center text-lg text-[#c3cedb] transition-colors hover:text-[#34d18b]"
                >
                  <Icon aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div className="mt-3 flex flex-wrap gap-x-[22px] gap-y-2 text-[13px] leading-5 text-[#8c9bad] lg:pl-3.5">
            {subLegalLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="transition-colors hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Ownership and disclaimer */}
      <div className={`${CONTAINER} pb-7 pt-6`}>
        <div className="flex flex-col gap-4 border-b border-[#1f2e43] pb-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="flex size-[34px] shrink-0 items-center justify-center rounded-lg bg-[#13395f] text-base font-bold italic text-[#34d18b]"
            >
              Z
            </span>
            <p className="text-sm leading-[21px] text-[#e6edf5]">
              <span className="font-semibold text-white">ZoikoTime</span> is
              operated by Zoiko Tech Inc., a subsidiary of Zoiko Group Inc.
            </p>
          </div>
          <p className="text-[13px] leading-5 text-[#8c9bad]">
            © 2026 Zoiko Group Inc. All rights reserved.
          </p>
        </div>

        <p className="mt-4 text-xs leading-[19px] text-[#6e7e90]">
          ZoikoTime provides configurable workforce verification, desktop
          activity capture, shift integrity, and reporting tools. Customer
          policies govern activity monitoring, screenshots, and data masking.
          Customers are responsible for complying with applicable employment,
          labor, data protection, workplace monitoring, and advance notice
          requirements. ZoikoTime does not provide legal, HR, or compliance
          advice.
        </p>
      </div>
    </footer>
  );
}
