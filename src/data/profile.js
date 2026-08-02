/**
 * Identity, section map, verified attributes, signed claims.
 * Edit here — nothing in components/ hardcodes copy.
 */

export const profile = {
  name: "Yousuf Adnan Sk.",
  nameLines: ["YOUSUF", "ADNAN SK."],
  subject: "SUBJECT · SK.YOUSUF.ADNAN",
  role: "Senior Full Stack Engineer",
  positioning: "Builds the front door. Then makes sure it holds.",
  heroStrip: ["3.5+ YRS", "REACT / NODE / AWS", "IDENTITY & ACCESS", "INDIA"],
  summary:
    "Full Stack Engineer with 3.5+ years building scalable, enterprise-grade web applications. I pair frontend precision — React, Redux — with backend systems in Node.js and AWS to ship software that stays secure, fast, and maintainable. I've worked at startup speed and inside enterprise-scale collaboration, with a track record in architecture design, performance optimization, and mentoring engineering teams.",
};

export const contact = [
  { label: "EMAIL", value: "yousufwrk0@gmail.com", href: "mailto:yousufwrk0@gmail.com", copyable: true },
  { label: "PHONE", value: "+91 9866437107", href: "tel:+919866437107", copyable: true },
  {
    label: "LINKEDIN",
    value: "linkedin.com/in/adnan-a-shaik-27326034b",
    href: "https://www.linkedin.com/in/adnan-a-shaik-27326034b",
    copyable: true,
    external: true,
  },
  {
    label: "GITHUB",
    value: "github.com/shaik-adnan1",
    href: "https://github.com/shaik-adnan1",
    copyable: true,
    external: true,
  },
  { label: "LOCATION", value: "India", copyable: false },
];

export const resumeHref = "/sk_yousuf_adnan_resume.pdf";

/**
 * The auth flow IS the information architecture. Order matters: each entry
 * grants exactly one clearance level, L1 through L8.
 *
 * `title` is the themed name; `plain` is the boring one a recruiter scans for.
 * Both are on the page — the theme is never allowed to hide the content.
 *
 * @typedef {{ id: string, path: string, title: string, plain: string,
 *   event: string, scope: string, level: number }} SectionMeta
 */
export const sections = [
  { id: "challenge", path: "/challenge", title: "Identity Challenge", plain: "INTRODUCTION", event: "CHALLENGE ISSUED", scope: "read:identity", level: 1 },
  { id: "verify", path: "/verify", title: "Identity Verified", plain: "ABOUT", event: "IDENTITY VERIFIED", scope: "read:profile", level: 2 },
  { id: "scopes", path: "/scopes", title: "Granted Scopes", plain: "TECHNICAL SKILLS", event: "SCOPES GRANTED", scope: "read:skills", level: 3 },
  { id: "claims", path: "/claims", title: "Signed Claims", plain: "KEY HIGHLIGHTS", event: "CLAIMS SIGNED", scope: "read:claims", level: 4 },
  { id: "sessions", path: "/sessions", title: "Session History", plain: "EXPERIENCE", event: "HISTORY UNSEALED", scope: "read:experience", level: 5 },
  { id: "resources", path: "/resources", title: "Protected Resources", plain: "PROJECTS", event: "RESOURCES UNLOCKED", scope: "read:projects", level: 6 },
  { id: "audit", path: "/audit", title: "Audit Trail", plain: "EDUCATION & LEADERSHIP", event: "AUDIT TRAIL OPEN", scope: "read:audit_log", level: 7 },
  { id: "handshake", path: "/handshake", title: "Open a Session", plain: "CONTACT", event: "FULL ACCESS GRANTED", scope: "write:contact", level: 8 },
];

/** @param {string} id */
export const getSection = (id) => sections.find((section) => section.id === id);

export const MAX_CLEARANCE = 8;

/** Sticky attribute block in /verify — each row checks off on scrub. */
export const verifiedAttributes = [
  { key: "EXPERIENCE", value: "3.5+ YEARS" },
  { key: "DOMAIN", value: "ENTERPRISE / STARTUP" },
  { key: "SPECIALTY", value: "IDENTITY & ACCESS" },
  { key: "CURRENT", value: "CRISKA BUSINESS CONSULTING" },
  { key: "LOCATION", value: "INDIA" },
];

/** /claims — five JWT-ish payload blocks. */
export const claims = [
  {
    key: "claim: architecture",
    body: "Analyzes and re-architects existing applications, introducing modern scalable stacks that improve performance and long-term maintainability.",
  },
  {
    key: "claim: collaboration",
    body: "Works across cross-functional and global teams, keeping engineering, design, and product aligned on the same outcome.",
  },
  {
    key: "claim: debugging",
    body: "Calm under pressure, fast to root cause, focused on shipping stable production-ready systems.",
  },
  {
    key: "claim: communication",
    body: "A clear communicator and a genuine listener — aligns diverse viewpoints and steers teams toward practical, well-designed outcomes.",
  },
  {
    key: "claim: standards",
    body: "Holds a high technical bar through regular code review, architecture discussion, and collaborative learning.",
  },
];
