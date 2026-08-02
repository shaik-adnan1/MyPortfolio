/**
 * Education and leadership as a vertical audit log.
 *
 * @typedef {{ id: string, period: string, title: string, org: string, score?: string }} AuditEntry
 */
export const education = [
  {
    id: "edu-btech",
    period: "2021 – 2025",
    title: "B.Tech (Bachelor of Technology)",
    org: "VIT-AP University",
    score: "CGPA 70%",
  },
  {
    id: "edu-inter",
    period: "2020 – 2021",
    title: "Board of Intermediate Education (BIEAP)",
    org: "Dr. BSR College",
    score: "Score 94%",
  },
  {
    id: "edu-secondary",
    period: "2018 – 2019",
    title: "Secondary (X)",
    org: "St. Francis School",
    score: "Score 90%",
  },
];

export const leadership = {
  id: "lead-mlclub",
  privilege: "PRIVILEGE: ELEVATED",
  period: "2022 – 2023",
  title: "President · Machine Learning Club",
  org: "VIT-AP University",
  bullets: [
    "Revived a near-inactive club and grew it into one of the university's top 3 biggest and most active technical communities.",
    "Organized and hosted seminars and hands-on sessions on GitHub, web development, and emerging technologies.",
    "Ran flagship events — **VR Experience** and **ML Project Expo** during VTAPP — drawing **500+ participants each**.",
    "Built a strong technical core team and mentored them through real-world project development.",
  ],
  metric: {
    to: 500,
    suffix: "+",
    caption: "PARTICIPANTS PER FLAGSHIP EVENT",
    note: "VR Experience · ML Project Expo · VTAPP",
  },
};
