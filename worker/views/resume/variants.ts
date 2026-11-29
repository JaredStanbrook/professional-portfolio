// worker/views/resume/variants.ts
//
// Résumés tailored to a kind of job, listed at /admin/resumes for sending to
// employers. Each starts from the public résumé in ./data.ts and overrides
// only what changes, so a fix to a shared role lands in every variant:
//
//   { slug: "support", label: "L2 support", target: "…",
//     resume: { ...resume, profile: "…", skills: [...] } }
//
// `npm run resume` checks every variant still fits on one A4 page.

import { resume, type ResumeData } from "./data";

export interface ResumeVariant {
  /** The URL segment: /admin/resumes/<slug>. Also names the saved PDF. */
  slug: string;
  label: string;
  /** The kind of job it is for, shown on the admin list. */
  target: string;
  resume: ResumeData;
}

export const variants: ResumeVariant[] = [
  {
    slug: "automation",
    label: "IT automation / DevOps",
    target: "Junior automation, platform and DevOps roles.",
    resume: {
      ...resume,
      profile:
        "IT support professional and Cyber Security & Forensics graduate seeking a junior IT automation or DevOps role. I build automation for my own team, including a launcher 20+ colleagues use, and run five live sites on a platform where migrations and deploys run on every push. I use AI assistants to draft code, then review and test it before it ships.",
      skills: [
        {
          label: "Automation and scripting",
          items: ["Python", "Bash", "C#/.NET", "pywin32", "GitHub Actions CI"],
        },
        {
          label: "Systems",
          items: ["Linux", "Windows", "Docker", "Cloudflare Workers", "Raspberry Pi"],
        },
        {
          label: "Development",
          items: [
            "TypeScript",
            "Go",
            "Rust",
            "SQL (SQLite, PostgreSQL)",
            "Git",
            "pytest, xUnit, Vitest",
          ],
        },
        {
          label: "Networking and security",
          items: ["TCP/IP", "DNS", "DHCP", "Nmap", "MFA, passkeys, TOTP", "RBAC"],
        },
        {
          label: "IT support",
          items: ["Incident and request management", "Troubleshooting", "Active Directory"],
        },
      ],
      projects: [
        {
          title: "Zipr: shared desktop shortcuts",
          meta: "Personal project, in development | 2026",
          bullets: [
            "Offline-first Rust and Tauri client that runs task shortcuts locally and syncs them for a team.",
            "Go API over multi-tenant PostgreSQL with row-level security, OAuth2 sign-in and contract-tested routes.",
          ],
        },
        ...resume.projects.slice(0, 2),
      ],
    },
  },
];

export const findVariant = (slug: string) => variants.find((v) => v.slug === slug);
