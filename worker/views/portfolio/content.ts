// worker/views/portfolio/content.ts
//
// Everything the portfolio says about Jared, as data. Editing a role, a
// project or a link means editing this file and nothing else. The résumé
// (worker/views/resume/data.ts) reads the skills from here too, so the two
// cannot drift apart.
//
// Every claim here should be one Jared can back up in an interview. Numbers
// say whether they were measured or estimated, and team work says who did
// what.

export const person = {
  name: "Jared Stanbrook",
  /** The line under the name: the kind of role, in a recruiter's words. */
  headline: "IT Support Professional & Automation Developer",
  role: "Service Desk Officer",
  employer: "Bunnings",
  location: "Perth, Western Australia",
  email: "jared@stanbrook.me",
  /** Built from worker/views/resume/data.ts by `npm run resume`. */
  resume: "/resume.pdf",
  degree: "Bachelor of IT, Cyber Security & Forensics, Murdoch University",
  /** The value proposition under the headline. */
  summary:
    "I support people on the Bunnings IT service desk, and I build the tools that take repeat work off it.",
  lookingFor:
    "Open to IT support, service desk, systems administration, IT automation and entry-level security roles.",
  about: [
    "I've worked on the Bunnings IT service desk since January 2026, after a Bachelor of IT at Murdoch University with a major in Cyber Security & Forensics. Alongside the degree I ran a small disability support business and did forklift, production-line and drill-rig work. Those jobs were mostly about turning up, sorting problems out on the spot and looking after people, and I still work that way.",
    "On the desk I fix the problem in front of me, then look at why it happened. When the answer is repeat work, I build something so nobody has to do it by hand again. I build things to be secure by default, documented and tested, because on the service desk I'm the one who gets the call when they aren't.",
  ],
};

/**
 * The evidence strip under the opening. Each one links to where it is shown
 * in full. `note` is where an estimate says it is an estimate.
 */
export const highlights: { figure: string; label: string; note?: string; href: string }[] = [
  {
    figure: "20+",
    label: "colleagues use a service desk launcher I built",
    note: "My estimate: about 6 minutes saved per person per day",
    href: "#project-launcher",
  },
  {
    figure: "6",
    label: "people on the capstone team I coordinated, where I was also lead developer",
    note: "A network security tool for Murdoch University IT staff",
    href: "#project-port-scan-delta-reporter",
  },
  {
    figure: "68%",
    label: "of 41 help desk requests handled on my own during my placement",
    note: "Logged over eight shifts at Murdoch University",
    href: "/it-help-desk",
  },
  {
    figure: "5",
    label: "live websites on an authentication and permissions platform I built",
    note: "Including a booking site for a local business",
    href: "#project-frugal",
  },
];

/** Grouped by the kind of work, not by how impressive the tool sounds. */
export const skillGroups: { label: string; items: string[] }[] = [
  {
    label: "IT support",
    items: [
      "Incident and request management",
      "Hardware and software troubleshooting",
      "Account access (Active Directory)",
      "Escalation notes",
      "Printing, Wi-Fi and software access",
    ],
  },
  {
    label: "Systems",
    items: ["Windows", "Linux", "Docker", "Raspberry Pi", "Cloudflare Workers"],
  },
  {
    label: "Automation and scripting",
    items: ["Python", "C# / .NET", "Bash", "Windows automation (pywin32)", "GitHub Actions"],
  },
  {
    label: "Development",
    items: [
      "TypeScript",
      "Flask",
      "Django",
      "SQL (SQLite, PostgreSQL)",
      "Git",
      "Automated testing (pytest, xUnit, Vitest)",
    ],
  },
  {
    label: "Networking and security",
    items: [
      "TCP/IP, DNS and DHCP",
      "Nmap",
      "ARP, mDNS and SNMP",
      "MFA, passkeys and TOTP",
      "Role-based access control",
      "Microsoft SC-900",
    ],
  },
];

export const socials = [
  {
    name: "GitHub",
    href: "https://github.com/JaredStanbrook",
    viewBox: "0 0 16 16",
    path: "M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/jaredstanbrook/",
    viewBox: "0 0 24 24",
    path: "M20.5 2h-17A1.5 1.5 0 002 3.5v17A1.5 1.5 0 003.5 22h17a1.5 1.5 0 001.5-1.5v-17A1.5 1.5 0 0020.5 2zM8 19H5v-9h3zM6.5 8.25A1.75 1.75 0 118.3 6.5a1.78 1.78 0 01-1.8 1.75zM19 19h-3v-4.74c0-1.42-.6-1.93-1.38-1.93A1.74 1.74 0 0013 14.19a.66.66 0 000 .14V19h-3v-9h2.9v1.3a3.11 3.11 0 012.7-1.4c1.55 0 3.36.86 3.36 3.66z",
  },
  {
    name: "YouTube",
    href: "https://youtube.com/@JaredStanbrook",
    viewBox: "0 0 310 310",
    path: "M297.917,64.645c-11.19-13.302-31.85-18.728-71.306-18.728H83.386c-40.359,0-61.369,5.776-72.517,19.938 C0,79.663,0,100.008,0,128.166v53.669c0,54.551,12.896,82.248,83.386,82.248h143.226c34.216,0,53.176-4.788,65.442-16.527 C304.633,235.518,310,215.863,310,181.835v-53.669C310,98.471,309.159,78.006,297.917,64.645z M199.021,162.41l-65.038,33.991 c-1.454,0.76-3.044,1.137-4.632,1.137c-1.798,0-3.592-0.484-5.181-1.446c-2.992-1.813-4.819-5.056-4.819-8.554v-67.764 c0-3.492,1.822-6.732,4.808-8.546c2.987-1.814,6.702-1.938,9.801-0.328l65.038,33.772c3.309,1.718,5.387,5.134,5.392,8.861 C204.394,157.263,202.325,160.684,199.021,162.41z",
  },
];

export interface Link {
  text: string;
  href: string;
}

export interface CaseStudy {
  problem: string;
  context: string;
  contribution: string;
  approach: string;
  outcome: string;
  /** What a reviewer can check for themselves, or why there is nothing. */
  evidence: string;
  links?: Link[];
}

export interface Project {
  /** The anchor: #project-<id>. */
  id: string;
  title: string;
  /** What it is, in a few words, shown beside the title. */
  kind: string;
  /** Where the title links: the live site, or the repository if public. */
  href?: string;
  body: string;
  /** The result, one line. Featured projects only. */
  result?: string;
  stack: string[];
  image?: string;
  /** Alt text for `image`. */
  imageAlt?: string;
  caseStudy?: CaseStudy;
}

// Private repositories are described, never linked: no repository URL, no
// internal names, nothing from their docs beyond what the product does.
// Nothing from Bunnings beyond what the tool does and how many use it.

/** In order of relevance to IT support, systems and automation roles. */
export const featuredProjects: Project[] = [
  {
    id: "launcher",
    title: "Service desk launcher",
    kind: "IT automation for the Bunnings service desk",
    body: "A Windows tray app that puts the service desk's approved tools, links and workflows one search away.",
    result: "Used by 20+ colleagues. Estimated saving of about 6 minutes per person per day.",
    stack: ["C#", ".NET", "WinUI 3", "xUnit"],
    caseStudy: {
      problem:
        "Service desk work means opening the same tools, consoles and reference links many times a shift. Each one is a few clicks through bookmarks or menus, and every switch is a chance to lose your place during a call.",
      context:
        "I noticed the repetition doing the job myself. It affects everyone on the desk, so a small saving on each lookup adds up across the team.",
      contribution: "I designed and built the app and maintain its catalogue of tools and links.",
      approach:
        "C# and .NET with WinUI 3. A keyboard shortcut opens a quick-search overlay over whatever you're doing. The catalogue is plain files, so adding a link doesn't need a new release. Usage is counted locally and nothing is sent anywhere, and privileged actions sit behind admin-only panels. Tested with xUnit.",
      outcome:
        "More than 20 colleagues use it. I estimate it saves each of them about six minutes a day, roughly two hours of team time daily across 20 people. That is my own estimate, not a measured study.",
      evidence:
        "An internal tool: the code and screenshots belong to my employer, so they aren't published. I'm happy to walk through how it works in an interview.",
    },
  },
  {
    id: "port-scan-delta-reporter",
    title: "Port Scan Delta Reporter",
    kind: "Network security · university capstone · team of six",
    href: "https://github.com/TeamFixIT/portscan-delta-reporter",
    body: "Scheduled Nmap scans that report only what changed since the last run, built for Murdoch University's IT staff.",
    result:
      "Delivered on deadline. I coordinated the team and was its lead developer and architect.",
    stack: ["Python", "Flask", "SQLAlchemy", "Nmap"],
    image: "https://stanbrook.me/portscan-delta-reporter-preview.png",
    imageAlt: "The Port Scan Delta Reporter dashboard",
    caseStudy: {
      problem:
        "A full port scan report is long, and most of it matches last week's. What IT staff need to see is the change: a port that opened, a new service, a new host.",
      context:
        "Our capstone client was Murdoch University's IT staff. The team was six final-year IT students working over one semester, July to December 2025.",
      contribution:
        "As Project Activity Coordinator I planned and delegated the work, tracked milestones against the client's goals, ran design reviews and coordinated with the client. I was also the lead developer: the team's README credits me with the architecture and most of the backend, and I made most of the repository's commits. Teammates led the documentation, the UI templates and research.",
      approach:
        "Python and Flask, organised into blueprints and services, with SQLAlchemy for storage and Nmap doing the scanning. Scans run on a schedule as background jobs; each result is compared with the previous run, and the differences appear on a dashboard and in CSV exports. Admin roles control who can manage scans.",
      outcome: "Delivered to the client on deadline. The repository is now archived as a demo.",
      evidence: "The public repository, including its commit history and the team roles table.",
      links: [
        { text: "Repository", href: "https://github.com/TeamFixIT/portscan-delta-reporter" },
        { text: "TeamFixIT site", href: "https://teamfixit.github.io" },
      ],
    },
  },
  {
    id: "window-layout",
    title: "Window Layout",
    kind: "Windows desktop automation",
    href: "https://github.com/JaredStanbrook/win-remember-me",
    body: "Saves and restores a Windows workspace: window positions, snapped layouts, closed apps and Edge tabs. Installs from an offline bundle on machines without internet access.",
    result: "A working desktop back in one command after a restart.",
    stack: ["Python", "pywin32", "PySide6", "pytest"],
    caseStudy: {
      problem:
        "After a restart, getting a working desktop back (the right apps open, windows where they were, the browser tabs you had) takes several minutes, every time.",
      context:
        "I built it for my own daily setup, where restarts are routine and a lot of windows are open at once.",
      contribution: "Sole developer.",
      approach:
        "Python with pywin32 and psutil. A layout is saved as JSON with each window's position, process and executable path. Restoring repositions windows, including snapped layouts, and relaunches anything missing. Edge tabs are captured through the browser's remote debugging interface. An optional PySide6 GUI sits over the command line, and a build script makes an offline bundle of wheels with CMD, PowerShell and shell installers for machines that can't reach the internet.",
      outcome:
        "Save and restore are one command each, with or without the GUI. Tests cover the layout logic, the file schema and the offline bundle builder.",
      evidence: "The public repository, with its README, tests and install scripts.",
      links: [{ text: "Repository", href: "https://github.com/JaredStanbrook/win-remember-me" }],
    },
  },
  {
    id: "frugal",
    title: "Frugal",
    kind: "Authentication and permissions platform · runs this site",
    href: "https://github.com/JaredStanbrook/frug-template",
    body: "A starter platform for Cloudflare Workers sites, with passkey, TOTP and password sign-in, account lockout, roles and permissions, and an audit log.",
    result: "Runs five live sites, including this one and a booking site for a local business.",
    stack: ["TypeScript", "Hono", "Cloudflare Workers", "D1", "HTMX", "Vitest"],
    image: "/images/projects/frugal.webp",
    imageAlt: "The Frugal template's sign-in page",
    caseStudy: {
      problem:
        "Every small site I built needed the same hard parts again: sign-in, sessions, permissions, database migrations and deployment. Authentication is where a mistake costs the most.",
      context:
        "I run several sites for myself and a local business, and wanted one well-tested base instead of several copies of the same auth code.",
      contribution:
        "I designed it, set its security rules and review every change. I built it with an AI coding assistant (Claude Code), which wrote much of the code under my direction; the commit history shows that split. It started as the platform layer of an earlier app of mine.",
      approach:
        "TypeScript on Cloudflare Workers, with Hono, server-rendered JSX, HTMX, and D1 through Drizzle. Roles are read from the database on every request, sessions can be revoked, a wrong password and an unknown account get the same response, and nothing leaves the auth service carrying a credential. Tests enforce those rules, along with dark-mode and touch-target conventions. Every push builds, migrates and deploys.",
      outcome: "Five live sites run on it, including this one.",
      evidence: "The public repository, with its test suite, CI workflow and architecture notes.",
      links: [{ text: "Repository", href: "https://github.com/JaredStanbrook/frug-template" }],
    },
  },
  {
    id: "elevation-restoration",
    title: "Elevation Restoration",
    kind: "Website for a local business",
    href: "https://elevation.stanbrook.me",
    body: "Online booking for a Perth headlight restoration business, with before-and-after galleries, reviews and an admin area for the owner.",
    result: "Live at elevation.stanbrook.me, built and hosted by me.",
    stack: ["TypeScript", "Hono", "Cloudflare Workers", "D1"],
    image: "/images/projects/elevation-restoration.webp",
    imageAlt: "The Elevation Restoration home page",
    caseStudy: {
      problem:
        "A small headlight restoration business needed customers to be able to book online and see examples of the work.",
      context: "The owner has no IT staff, so the site had to be simple to run day to day.",
      contribution: "I built the site and host it, on Frugal.",
      approach:
        "TypeScript, Hono and D1 on Cloudflare Workers. Free booking times are worked out from existing bookings, so the owner doesn't keep a separate calendar. The owner's admin area sits behind Frugal's sign-in and roles.",
      outcome: "Live at elevation.stanbrook.me.",
      evidence: "The live site.",
      links: [{ text: "Live site", href: "https://elevation.stanbrook.me" }],
    },
  },
];

/** Worth a line each, below the featured work. */
export const otherProjects: Project[] = [
  {
    id: "zipr",
    title: "Zipr",
    kind: "Automation tool, in private development",
    body: "Turns tasks you repeat into shortcuts that run on your own computer, shared and synced across a team. A Rust and Tauri desktop client over a Go API on PostgreSQL with row-level security.",
    stack: ["Rust", "Tauri", "Go", "PostgreSQL"],
  },
  {
    id: "sheoak-tree",
    title: "Sheoak Tree Smart Monitor",
    kind: "Monitoring on a Raspberry Pi",
    href: "https://github.com/JaredStanbrook/sheoak-tree",
    body: "Streams a sharehouse's sensor and relay state to a live dashboard and works out who's home from the local network (ARP, mDNS, SNMP). A mock hardware mode runs it without sensors.",
    stack: ["Python", "Flask", "SQLAlchemy", "Raspberry Pi"],
  },
  {
    id: "help-desk-log",
    title: "Help desk client log",
    kind: "Built during my help desk placement",
    href: "/it-help-desk",
    body: "A small web app that replaced the student desk's paper client records and feedback forms.",
    stack: ["TypeScript", "Hono", "Cloudflare D1"],
  },
  {
    id: "tenant-system",
    title: "Tenant System",
    kind: "Full-stack web app",
    href: "https://github.com/JaredStanbrook/tenant-system",
    body: "Property management for tenants and landlords: bills, expenses, payment confirmations and sign-in.",
    stack: ["TypeScript", "Hono", "HTMX", "Drizzle ORM"],
  },
  {
    id: "blender-timelapse",
    title: "Blender Timelapse",
    kind: "Blender extension, built with an AI assistant",
    href: "https://github.com/JaredStanbrook/blender-timelapse",
    body: "Records a fixed-camera timelapse of a model while you keep working. Its testing report covers 219 automated checks on Blender 5.2.",
    stack: ["Python", "Blender API"],
  },
  {
    id: "greenova",
    title: "Greenova",
    kind: "Team project at Enveng Group",
    href: "https://github.com/enveng-group/dev_greenova",
    body: "A Django application for environmental compliance that I contributed features to during my internship.",
    stack: ["Python", "Django", "Docker"],
  },
];

export interface Role {
  period: string;
  title: string;
  /** Who it was for. Left out, the row shows the title alone. */
  org?: string;
  href?: string;
  /** "Employment", "Internship" or "Capstone project": kept distinct on purpose. */
  type: string;
  bullets: string[];
  skills: string[];
}

export const experience: Role[] = [
  {
    period: "Jan 2026 – Present",
    title: "Service Desk Officer",
    org: "Bunnings",
    type: "Full-time",
    bullets: [
      "First-line IT support for team members: logging, prioritising and resolving incidents and service requests.",
      "Troubleshooting hardware, software, account access (Active Directory) and connectivity, and escalating to other teams with clear notes.",
      "Built the service desk launcher, now used by more than 20 colleagues.",
    ],
    skills: ["IT support", "Incident management", "Troubleshooting", "Active Directory"],
  },
  {
    period: "Jul – Dec 2025",
    title: "Project Activity Coordinator",
    org: "TeamFixIT, Murdoch University",
    href: "https://teamfixit.github.io",
    type: "Capstone project",
    bullets: [
      "Coordinated a six-person team building a network security tool for Murdoch University's IT staff.",
      "Planned and delegated the work, tracked milestones against the client's goals, ran design reviews and delivered on deadline.",
      "Lead developer: designed the architecture and wrote most of the Flask backend.",
    ],
    skills: ["Project coordination", "Team leadership", "Python", "Client communication"],
  },
  {
    period: "Feb – May 2025",
    title: "Web Developer",
    org: "Enveng Group",
    type: "Internship",
    bullets: [
      "Contributed backend features to Greenova, a Django application for environmental compliance: user roles, documentation and workflow management.",
      "Worked in Docker and VS Code dev containers alongside the development team.",
    ],
    skills: ["Django", "Docker", "Backend development"],
  },
  {
    period: "Aug – Nov 2024",
    title: "Help Desk Technician",
    org: "Murdoch University",
    href: "/it-help-desk",
    type: "Internship",
    bullets: [
      "Tier 1 support for students in the library: software access, printing, Wi-Fi and accounts.",
      "Logged 41 support interactions over eight shifts and handled 68% of them on my own.",
      "Built a small web app to replace the desk's paper client records and feedback forms.",
    ],
    skills: ["Customer service", "Troubleshooting", "Documentation"],
  },
  {
    period: "2021 – 2025",
    title: "Disability support, warehousing and drilling",
    type: "While studying",
    bullets: [
      "Disability support worker through my own small business, forklift and production-line work at Jasol, and a contract on a drill rig at Sahara.",
    ],
    skills: ["Reliability", "Communication", "Working under pressure"],
  },
];

export const isExternal = (href?: string) => !!href && /^https?:/.test(href);
