/**
 * Experience as an access log. Employers issue sessions; roles are what the
 * session was granted for. Newest first.
 *
 * @typedef {{ id: string, index: string, status: 'ACTIVE'|'EXPIRED', issuer: string,
 *   role: string, issued: string, expires: string, location: string,
 *   resources: string[] }} SessionEntry
 */
export const sessions = [
  {
    id: "session-02",
    index: "SESSION 02",
    status: "ACTIVE",
    issuer: "Criska Business Consulting Pvt. Ltd.",
    role: "Senior Full Stack Engineer",
    issued: "2024-02",
    expires: "—",
    location: "India",
    resources: ["RESOURCE 01", "RESOURCE 02"],
  },
  {
    id: "session-01",
    index: "SESSION 01",
    status: "EXPIRED",
    issuer: "DailyWellness AI.",
    role: "Full Stack Tech Lead",
    issued: "2023-01",
    expires: "2024-01",
    location: "India (Remote)",
    resources: ["RESOURCE 03"],
  },
];
