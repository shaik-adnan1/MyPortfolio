/**
 * Skills modelled as OAuth scopes.
 *
 * `scope:security` is first and flagged PRIMARY — identity and access is the
 * through-line of the entire career, not a bullet at the bottom of a list.
 *
 * @typedef {{ id: string, scope: string, primary?: boolean, items: string[] }} ScopeGroup
 */
export const scopeGroups = [
  {
    id: "security",
    scope: "scope:security",
    primary: true,
    items: [
      "OAuth 2.0",
      "SSO",
      "OIDC",
      "JWT",
      "Redis Session Management",
      "IBM ISAM",
      "Ping Identity",
    ],
  },
  {
    id: "frontend",
    scope: "scope:frontend",
    items: [
      "React.js",
      "Redux Toolkit (RTK)",
      "React Router",
      "Angular",
      "D3",
      "Vite",
      "Jest",
      "Cypress",
      "React Testing Library (RTL)",
      "JavaScript (ES6+)",
      "HTML5",
      "CSS3",
      "Sass",
    ],
  },
  {
    id: "backend",
    scope: "scope:backend",
    items: [
      "Node.js",
      "Express.js",
      "Java",
      "Spring Boot",
      "WebSockets",
      "REST APIs",
      "GraphQL",
      "Redis",
      "Kafka",
      "Nginx",
    ],
  },
  {
    id: "database",
    scope: "scope:database",
    items: ["MySQL", "MongoDB", "Redis", "PostgreSQL"],
  },
  {
    id: "cloud",
    scope: "scope:cloud",
    items: [
      "AWS EC2",
      "AWS S3",
      "AWS CloudFront",
      "AWS Lambda",
      "AWS ElastiCache",
      "AWS RDS",
      "AWS App Runner",
      "AWS CloudWatch",
      "AWS KMS",
      "AWS Route 53",
      "AWS ACM",
      "AWS WAF",
      "AWS Amplify",
      "AWS API Gateway",
      "AWS Data Pipelines",
      "Azure AKS",
    ],
  },
  {
    id: "devops",
    scope: "scope:devops",
    items: [
      "Docker",
      "Kubernetes",
      "CI/CD (TeamCity)",
      "CI/CD (Jenkins)",
      "Terraform",
      "CloudFormation",
      "GitHub Actions",
    ],
  },
  {
    id: "orm",
    scope: "scope:orm",
    items: ["Sequelize", "Mongoose", "Supabase", "Neon"],
  },
  {
    id: "tools",
    scope: "scope:tools",
    items: [
      "New Relic",
      "Jira",
      "Confluence",
      "GitHub",
      "Figma",
      "Postman",
      "Insomnia",
      "Bruno",
    ],
  },
];
