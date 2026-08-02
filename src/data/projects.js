/**
 * Projects as protected resources the visitor's clearance now permits.
 *
 * `stack` is an ordered list of labelled chip rows so the resume's own
 * frontend / backend / database / cloud / devops / tools grouping survives.
 *
 * @typedef {{ label: string, items: string[] }} StackRow
 * @typedef {{ id: string, index: string, title: string, org: string, period: string,
 *   role?: string, tags: string[], what: string, highlights: string[],
 *   metric?: object, stack: StackRow[], responsibilities?: string[] }} Resource
 */
export const resources = [
  {
    id: "resource-01",
    index: "RESOURCE 01",
    title: "John Hancock: Customer Secure Login (CSL)",
    org: "Criska Business Consulting Pvt. Ltd.",
    period: "Feb 2024 – Present",
    tags: ["SINGLE SIGN-ON", "MULTI-TENANT", "RBAC", "AI-POWERED"],
    what: "One of Manulife / John Hancock's largest monorepo security applications, built with React.js and Node.js.",
    highlights: [
      "Led the migration of CSL from Create React App to **Vite**, cutting build times and dramatically speeding up local development.",
      "Defined modular design patterns and reusable component structures, improving scalability and maintainability across multiple teams.",
      "Hardened the code infrastructure against current best practices; wrote and optimized modular code throughout.",
      "Strengthened application performance by optimizing state management and API call patterns.",
      "Partnered with cross-functional stakeholders to shape the design of high-availability login systems.",
    ],
    stack: [
      {
        label: "Frontend",
        items: ["React.js", "Redux Toolkit", "MUI Component Library (Storybook)", "Jest", "RTL"],
      },
      {
        label: "Backend",
        items: [
          "Node.js",
          "Express.js",
          "JWT Authentication",
          "Java",
          "Spring Boot",
          "Authorization",
          "Kafka",
          "Redis",
          "LDAP",
        ],
      },
      { label: "Database", items: ["MySQL", "PostgreSQL"] },
      { label: "Cloud", items: ["GitHub", "Azure", "AKS"] },
      { label: "DevOps", items: ["CI/CD", "Docker", "Kubernetes"] },
      { label: "Tools", items: ["VS Code", "Postman", "Insomnia", "Jira", "New Relic"] },
    ],
    responsibilities: [
      "Set the bar on code quality and technical excellence — reviewing code and catching architectural and technical issues early.",
      "Ran repeated application-flow walkthroughs, documentation passes, and integration demos so the whole team could analyze the work as a unit.",
      "Represented the team in cross-functional collaboration, taking coordination and leadership on shared work.",
      "Owned production bug response, coordinating across multiple teams to land the best combined fix.",
      "Built code structures that stay agile, readable, and easy for the next engineer to understand.",
    ],
  },
  {
    id: "resource-02",
    index: "RESOURCE 02",
    title: "helm.events (Multi-Tenant SaaS Event Platform)",
    org: "Criska Business Consulting Pvt. Ltd.",
    period: "Feb 2024 – Present",
    tags: ["SINGLE SIGN-ON", "MULTI-TENANT", "RBAC", "AI-POWERED"],
    what: "A production-grade multi-tenant SaaS event management platform with role-based access for distinct user groups.",
    highlights: [
      "Architected and shipped the platform end to end, with RBAC across diverse user groups.",
      "Designed a PostgreSQL schema enforcing **strict tenant isolation** while keeping data access fast.",
      "Implemented secure session-based authentication backed by **Redis** for scalability and speed.",
      "Built event-driven workflows and asynchronous processing pipelines for real-time updates.",
      "Owned the full cloud infrastructure on AWS for high availability and secure delivery.",
      "**Achieved a 25–30% improvement in API response times** through targeted caching and query tuning.",
    ],
    // The hardest metric in the resume. Gets a dedicated scrubbed moment.
    metric: {
      to: 30,
      suffix: "%",
      range: "RANGE 25–30%",
      caption: "API RESPONSE TIME · IMPROVED",
      note: "through targeted caching and query tuning",
    },
    stack: [
      { label: "Frontend", items: ["React.js", "Redux Toolkit", "ACM"] },
      {
        label: "Backend",
        items: [
          "Node.js",
          "Express.js",
          "JWT Authentication",
          "Authorization",
          "Kafka",
          "Redis",
          "LDAP",
        ],
      },
      {
        label: "Cloud & DevOps",
        items: [
          "AWS ECR",
          "AWS S3",
          "AWS CloudFront",
          "AWS ElastiCache",
          "AWS RDS",
          "AWS App Runner",
          "AWS Route 53",
          "AWS API Gateway",
          "AWS Data Pipelines",
          "GitHub",
          "Azure",
          "AKS",
        ],
      },
      { label: "Database", items: ["PostgreSQL"] },
      { label: "DevOps", items: ["CI/CD", "Docker", "Kubernetes"] },
      { label: "Tools", items: ["Vim", "VS Code", "Postman", "Jira"] },
    ],
  },
  {
    id: "resource-03",
    index: "RESOURCE 03",
    title: "DailyWellness-AI",
    org: "DailyWellness AI.",
    period: "Jan 2023 – Jan 2024",
    role: "Full Stack Tech Lead",
    tags: ["AI-DRIVEN", "WELLNESS", "PRODUCT-BASED", "FOUNDING ENGINEER"],
    what: "An AI-powered wellness platform, built from zero.",
    highlights: [
      "Served as **founding engineer**, leading architecture, development, and deployment.",
      "Designed and implemented scalable backend systems on AWS (EC2, WAF, Amplify, Route 53) for performance, uptime, and security.",
      "Mentored developers, reviewed code, and established clean coding guidelines and documentation standards.",
      "Architected and delivered a high-performance frontend in React.js, Redux Toolkit, and Vite.",
      "Set up CI/CD pipelines via GitHub Actions, automating builds, tests, and deployments for fast iteration.",
      "Worked with design and AI teams to integrate analytics and personalization layers.",
    ],
    stack: [
      { label: "Frontend", items: ["React.js", "Redux Toolkit", "Sass", "Jest"] },
      {
        label: "Backend",
        items: ["Node.js", "Express.js", "Redis", "Mongoose", "Hugging Face", "Nginx", "SSL/TLS"],
      },
      { label: "Database", items: ["MongoDB"] },
      {
        label: "Cloud",
        items: [
          "GitHub",
          "AWS Amplify",
          "AWS WAF",
          "AWS EC2",
          "AWS S3",
          "AWS Route 53",
          "AWS API Gateway",
        ],
      },
      { label: "DevOps", items: ["CI/CD", "GitHub Actions"] },
      { label: "Tools", items: ["VS Code", "Postman", "Jira", "Agile"] },
    ],
    responsibilities: [
      "Stood up and maintained AWS infrastructure across development, staging, and production using EC2, Amplify, WAF, and Route 53 for reliable deployments and uptime.",
      "Configured Nginx reverse proxies for routing and load balancing across backend services, improving system performance and stability.",
      "Designed database schemas and indexing strategies to optimize query performance and protect data integrity.",
      "Implemented secure API authentication, caching strategies, and error handling to improve backend reliability and scalability.",
    ],
  },
];
