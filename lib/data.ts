export const profile = {
  name: "Divyanshu Samdani",
  shortName: "DS",
  headline: "Building Software. Engineering Reliability. Automating the Future.",
  roles: ["Software Engineer", "Backend Developer", "Cloud & DevOps Enthusiast"],
  intro:
    "I'm a Computer Science graduate passionate about building scalable backend systems, reliable software, intelligent automation, and cloud-native applications.",
  email: "samdanidivyanshu@gmail.com",
  location: "Gurugram, Haryana, India",
  resumePath: "/Divyanshu_Samdani_Software_Engineer_Resume.pdf",
  resumeFilename: "Divyanshu_Samdani_Software_Engineer_Resume.pdf",
  photoPath: "/profile.png",
  availability: "Open to Software Engineering opportunities",
  links: {
    github: "https://github.com/DivCodeAIBuild",
    linkedin: "https://www.linkedin.com/in/divyanshu-samdani-ai/",
    leetcode: "https://leetcode.com/u/Divyanshu_Samdani25/",
  },
} as const;

export const navigation = [
  { label: "About", href: "#about" },
  { label: "Expertise", href: "#expertise" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
] as const;

export const focusAreas = [
  "Distributed Systems",
  "Backend Architecture",
  "Cloud & DevOps",
  "Intelligent Automation",
] as const;

export type SkillCategory = {
  id: string;
  title: string;
  caption: string;
  skills: { name: string; icon: string }[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: "programming",
    title: "Programming",
    caption: "Core languages & foundations",
    skills: [
      { name: "C++", icon: "cplusplus" },
      { name: "Python", icon: "python" },
      { name: "SQL", icon: "sql" },
    ],
  },
  {
    id: "backend",
    title: "Backend & Web",
    caption: "APIs, services & interfaces",
    skills: [
      { name: "FastAPI", icon: "fastapi" },
      { name: "REST APIs", icon: "api" },
      { name: "Node.js", icon: "nodejs" },
      { name: "React.js", icon: "react" },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    caption: "Relational & in-memory stores",
    skills: [
      { name: "MySQL", icon: "mysql" },
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "Redis", icon: "redis" },
    ],
  },
  {
    id: "cloud",
    title: "Cloud & DevOps",
    caption: "Infrastructure, containers & delivery",
    skills: [
      { name: "AWS", icon: "aws" },
      { name: "Docker", icon: "docker" },
      { name: "Linux", icon: "linux" },
      { name: "Git", icon: "git" },
      { name: "GitHub Actions", icon: "githubactions" },
      { name: "CI/CD", icon: "cicd" },
    ],
  },
  {
    id: "ai",
    title: "AI & Automation",
    caption: "Applied intelligence & workflows",
    skills: [
      { name: "Generative AI", icon: "genai" },
      { name: "LLMs", icon: "llm" },
      { name: "Agentic AI", icon: "agentic" },
      { name: "CrewAI", icon: "crewai" },
      { name: "Python Automation", icon: "automation" },
    ],
  },
  {
    id: "testing",
    title: "Testing & Monitoring",
    caption: "Quality, observability & tooling",
    skills: [
      { name: "Pytest", icon: "pytest" },
      { name: "Prometheus", icon: "prometheus" },
      { name: "Grafana", icon: "grafana" },
      { name: "GitHub Copilot", icon: "copilot" },
    ],
  },
  {
    id: "cs",
    title: "Computer Science",
    caption: "Fundamentals & theory",
    skills: [
      { name: "DSA", icon: "dsa" },
      { name: "OOP", icon: "oop" },
      { name: "DBMS", icon: "dbms" },
      { name: "Operating Systems", icon: "os" },
      { name: "Computer Networks", icon: "network" },
    ],
  },
] as const;

export type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  location: string;
  type: string;
  summary: string;
  bullets: string[];
  stack: string[];
};

export const experiences: ExperienceItem[] = [
  {
    role: "Validation Specialist",
    company: "Indus Towers Limited",
    period: "June 2026 – Present",
    location: "Gurugram, Haryana",
    type: "Full-time",
    summary:
      "Working at the intersection of telecom operations, data quality, and process automation.",
    bullets: [
      "System alarm monitoring and incident investigation across operational networks.",
      "Data validation and operational quality checks to maintain reporting accuracy.",
      "Python and NumPy-based process automation for recurring validation workflows.",
      "Operational reporting and technical coordination with cross-functional teams.",
    ],
    stack: ["Python", "NumPy", "Data Validation", "Incident Investigation"],
  },
  {
    role: "DevOps Engineer Intern",
    company: "KVON Tech Consultancy Services",
    period: "January 2026 – May 2026",
    location: "Jaipur, Rajasthan",
    type: "Internship",
    summary:
      "Hands-on infrastructure work spanning containerization, cloud resources, and delivery automation.",
    bullets: [
      "Docker-based application containerization for consistent deployment environments.",
      "Linux and Bash scripting automation for routine infrastructure tasks.",
      "Worked with AWS EC2, S3, and IAM for cloud resource management.",
      "Practised CI/CD pipelines and cloud infrastructure workflows.",
    ],
    stack: ["Docker", "Linux", "Bash", "AWS EC2", "S3", "IAM", "CI/CD"],
  },
];

export const education = {
  institution: "JECRC University, Jaipur",
  degree: "Bachelor of Technology — Computer Science & Engineering",
  period: "2022 – 2026",
  cgpa: "7.58 / 10",
  achievement: "Selected for district-level badminton competition",
} as const;

type RelayProject = {
  name: string;
  subtitle: string;
  badge: string;
  summary: string;
  highlights: { title: string; description: string }[];
  stack: string[];
  deepDive: { label: string; text: string }[];
  /** Add only a verified public repository URL here when it exists. */
  repoUrl?: string;
};

export const relayProject: RelayProject = {
  name: "Relay",
  subtitle: "Distributed Job Scheduler & Workflow Engine",
  badge: "Flagship System",
  summary:
    "A distributed orchestration platform for multi-tenant scheduled jobs and DAG-based workflows, designed around durable state, horizontal scalability, and operational visibility.",
  highlights: [
    {
      title: "Multi-tenant orchestration",
      description: "Isolated job execution and scheduling across tenants with clear ownership boundaries.",
    },
    {
      title: "Scheduled jobs & DAG workflows",
      description: "Cron-like scheduling alongside dependency-aware directed acyclic workflow execution.",
    },
    {
      title: "At-least-once delivery",
      description: "Durable queue semantics with automatic crash recovery for interrupted work.",
    },
    {
      title: "Horizontally scalable workers",
      description: "Stateless worker pools that scale out by adding instances, not re-architecting.",
    },
    {
      title: "Retries, idempotency & DLQ",
      description: "Controlled backoff, idempotent handlers, and dead-letter queue replay for failed jobs.",
    },
    {
      title: "Observability & automated testing",
      description: "Metrics and dashboards with Prometheus and Grafana, plus automated test coverage and load testing.",
    },
  ],
  stack: [
    "TypeScript",
    "Node.js",
    "React",
    "PostgreSQL",
    "Redis",
    "Docker",
    "Prometheus",
    "Grafana",
    "GitHub Actions",
    "k6",
  ],
  deepDive: [
    {
      label: "Execution model",
      text: "The scheduler persists job definitions and tenant context in PostgreSQL while Redis mediates dispatch to a pool of stateless workers. Workers claim work atomically, keeping the control plane independent from execution capacity.",
    },
    {
      label: "Reliability & recovery",
      text: "At-least-once delivery is paired with idempotency keys so retries never duplicate side effects. Crashed executions are reclaimed after lease expiry, and exhausted retries land in a dead-letter queue for inspection and replay.",
    },
    {
      label: "Visibility & verification",
      text: "Prometheus metrics feed Grafana dashboards for queue depth, execution outcomes, and worker health. GitHub Actions runs automated checks, and k6 is used to exercise scheduling and worker throughput under load.",
    },
  ],
} as const;

export const expenseProject = {
  name: "Smart Expense Tracker API",
  subtitle: "RESTful Expense Management Service",
  summary:
    "A modular FastAPI service for managing expenses with clean validation, category-based filtering, summaries, interactive Swagger documentation, and automated tests.",
  features: [
    "Complete CRUD operations for expense records",
    "Category-based filtering and spend summaries",
    "Modular API architecture with Pydantic request/response models",
    "Interactive Swagger documentation and Pytest-based automated testing",
  ],
  stack: ["Python", "FastAPI", "Pydantic", "Pytest", "REST APIs"],
  repoUrl: "https://github.com/DivCodeAIBuild/expense-tracker-api",
  deepDive: [
    {
      label: "API design",
      text: "Resource-oriented REST endpoints validate payloads through Pydantic schemas, keeping request parsing, business logic, and persistence cleanly separated for straightforward extension.",
    },
    {
      label: "Developer experience",
      text: "FastAPI generates interactive OpenAPI / Swagger documentation automatically, while Pytest covers core CRUD paths and validation behaviour.",
    },
  ],
} as const;
