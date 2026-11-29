// worker/views/resume/data.ts
//
// The public résumé, as data. The page at /resume renders it, and
// `npm run resume` prints that page to public/resume.pdf, the file the site
// links to. Job-specific versions build on it in ./variants.ts.
//
// The repository is public, so everything here is too. The phone number is
// the RESUME_PHONE secret, added only to the admin copies.
//
// Keep it to one A4 page. `npm run resume` stops with an error if it runs
// onto a second, rather than quietly shipping a two-page PDF.
//
// Written for applicant tracking systems as much as people: conventional
// headings, one column, plain text for every link, skills grouped under
// labels. Wording and dates match worker/views/portfolio/content.ts.

import { person } from "../portfolio/content";

export interface ContactItem {
  text: string;
  href?: string;
}

/** A role or a project: bold title left, where and when right, then bullets. */
export interface ResumeEntry {
  title: string;
  /** Shown after the title as a plain-text link, e.g. a repository. */
  url?: string;
  /** Right-hand side, e.g. "Enveng Group | Feb – May 2025". */
  meta: string;
  bullets: string[];
}

export interface EducationEntry {
  /** Bold, e.g. "Bachelor of Information Technology". */
  title: string;
  /** Italic, after the title, e.g. "(Ongoing)". */
  note?: string;
  /** Plain, after the title, e.g. ", Class of 2019". */
  suffix?: string;
  /** Plain lines under the title. */
  lines?: string[];
  /** A bold label and its value, e.g. Major: Cyber Security & Forensics. */
  labelled?: { label: string; value: string }[];
  /** Indented lines starting with a dash. */
  dashed?: string[];
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface ResumeData {
  name: string;
  /** The line under the name: the kind of role. */
  headline: string;
  location: string;
  /** Each inner list is one line of the header, joined with bars. */
  contact: ContactItem[][];
  profile: string;
  skills: SkillGroup[];
  experience: ResumeEntry[];
  projects: ResumeEntry[];
  education: EducationEntry[];
  certifications: { name: string; detail: string }[];
}

const site = (path: string) => ({ text: path, href: `https://${path}` });

export const resume: ResumeData = {
  name: person.name,
  headline: person.headline,
  location: person.location,
  contact: [
    [{ text: person.email, href: `mailto:${person.email}` }],
    [
      site("linkedin.com/in/jaredstanbrook"),
      site("github.com/JaredStanbrook"),
      site("jared.stanbrook.me"),
    ],
  ],

  profile:
    "IT support professional on the Bunnings service desk with a Bachelor of IT (Cyber Security & Forensics). I resolve incidents for team members daily and build tools that remove repeat work, including a launcher 20+ colleagues use.",

  skills: [
    {
      label: "IT support",
      items: [
        "Incident and request management",
        "Troubleshooting",
        "Active Directory",
        "Documentation",
        "Customer service",
      ],
    },
    {
      label: "Systems",
      items: ["Windows", "Linux", "Docker", "Raspberry Pi", "Cloudflare Workers"],
    },
    {
      label: "Automation and scripting",
      items: ["Python", "C#/.NET", "Bash", "pywin32", "GitHub Actions"],
    },
    {
      label: "Development",
      items: [
        "TypeScript",
        "Flask",
        "Django",
        "SQL (SQLite, PostgreSQL)",
        "Git",
        "pytest, xUnit, Vitest",
      ],
    },
    {
      label: "Networking and security",
      items: ["TCP/IP", "DNS", "DHCP", "Nmap", "ARP, mDNS, SNMP", "MFA, passkeys, TOTP", "RBAC"],
    },
  ],

  experience: [
    {
      title: "Service Desk Officer",
      meta: "Bunnings | Jan 2026 – Present",
      bullets: [
        "Provide first-line IT support to team members, logging, prioritising and resolving incidents and requests.",
        "Troubleshoot hardware, software, connectivity and Active Directory account issues; escalate with clear notes.",
        "Developed a C#/.NET desktop launcher used by 20+ colleagues; estimated saving ~6 minutes per user per day.",
      ],
    },
    {
      title: "Project Activity Coordinator, Port Scan Delta Reporter",
      meta: "Capstone project, Murdoch University | Jul – Dec 2025",
      bullets: [
        "Coordinated a six-person team delivering a network security tool for Murdoch University IT staff, on deadline.",
        "Planned and delegated work, tracked milestones against client goals and ran design reviews.",
        "Lead developer: designed the architecture and wrote most of the Python/Flask backend (scheduled Nmap scans).",
      ],
    },
    {
      title: "Web Developer (Internship)",
      meta: "Enveng Group | Feb – May 2025",
      bullets: [
        "Contributed Django backend features to a compliance app: user roles, documentation and workflows.",
        "Developed in Docker and VS Code dev containers within a shared team codebase.",
      ],
    },
    {
      title: "Help Desk Technician (Internship)",
      meta: "Murdoch University IT Service Desk | Aug – Nov 2024",
      bullets: [
        "Tier 1 support for students: software access, printing, Wi-Fi and accounts.",
        "Handled 41 support interactions over eight shifts, 68% independently.",
        "Built a small web app (TypeScript, Cloudflare D1) to digitise the desk's client records and feedback forms.",
      ],
    },
  ] satisfies ResumeEntry[],

  projects: [
    {
      title: "Window Layout",
      url: "github.com/JaredStanbrook/win-remember-me",
      meta: "Personal project | 2026",
      bullets: [
        "Python tool (pywin32, PySide6) to save and restore window layouts, apps and Edge tabs; installs offline.",
      ],
    },
    {
      title: "Frugal",
      url: "github.com/JaredStanbrook/frug-template",
      meta: "Personal project | 2026",
      bullets: [
        "Cloudflare Workers platform with passkey, TOTP and password sign-in, lockout, RBAC and an audit log.",
        "Runs five live sites, including a local booking system; AI-assisted build under my design and review.",
      ],
    },
    {
      title: "Sheoak Tree Smart Monitor",
      url: "github.com/JaredStanbrook/sheoak-tree",
      meta: "Personal project",
      bullets: [
        "Raspberry Pi dashboard (Flask) streaming sensor events, with presence detection over ARP, mDNS and SNMP.",
      ],
    },
  ] satisfies ResumeEntry[],

  education: [
    {
      title: "Bachelor of Information Technology",
      lines: ["Murdoch University | 2021 – 2025"],
      labelled: [{ label: "Major", value: "Cyber Security & Forensics" }],
      dashed: ["Member: Murdoch IT Society | Programming Club"],
    },
  ] satisfies EducationEntry[],

  certifications: [
    { name: "Microsoft SC-900", detail: "Security, Compliance, and Identity Fundamentals" },
  ],
};

/** A copy with the phone number after the email, for copies sent directly. */
export const withPhone = (r: ResumeData, phone?: string): ResumeData =>
  phone ? { ...r, contact: [[...r.contact[0], { text: phone }], ...r.contact.slice(1)] } : r;
