export type WorkCategory = "All" | "MLOps and Cloud" | "Full-Stack" | "AI and Vision";

export type ProjectCategory = Exclude<WorkCategory, "All">;

export type CaseStudyId =
  | "festivai"
  | "propval"
  | "breast-cancer-triage"
  | "wine-mlops";

export interface ExternalLinkItem {
  label: string;
  href: string;
  kind: "repo" | "registry";
}

export interface ProjectMetricBadge {
  text: string;
  accent?: boolean;
}

export interface CapstoneMetric {
  value: string;
  detail: string;
}

export interface CapstoneProject {
  caseStudyId: CaseStudyId;
  eyebrow: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  description: string;
  metrics: CapstoneMetric[];
  architectureFlow: string[];
  tags: string[];
  repoUrl: string;
}

export interface FeaturedProject {
  index: string;
  caseStudyId?: CaseStudyId;
  title: string;
  category: ProjectCategory;
  description: string;
  metrics?: ProjectMetricBadge[];
  architectureFlow: string[];
  tags: string[];
  links: ExternalLinkItem[];
}

export interface CaseStudyTableCell {
  text: string;
  accent?: boolean;
  mono?: boolean;
}

export interface CaseStudyTable {
  title: string;
  caption?: string;
  headers: string[];
  rows: CaseStudyTableCell[][];
}

export interface CaseStudySection {
  heading: string;
  bullets: string[];
}

export interface ProjectCaseStudy {
  id: CaseStudyId;
  eyebrow: string;
  title: string;
  subtitle: string;
  summary: string;
  architectureFlow: string[];
  tables: CaseStudyTable[];
  sections: CaseStudySection[];
  links: ExternalLinkItem[];
}

export interface StackGroup {
  id: string;
  title: string;
  iconKey: "cloud" | "database" | "layers";
  skills: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  year: string;
  note: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  dates: string;
  intro: string;
  bullets: string[];
  tech: string[];
}


export const PROPVAL_REPO_URL = "https://github.com/ProgrammingWithRafay/propval-mlops";

export const PROFILE = {
  fullName: "Rafay",
  wordmark: "Rafay",
  email: "rafayalishah74@gmail.com",
  resumeUrl: "/Rafay_CV.pdf",
  githubUrl: "https://github.com/ProgrammingWithRafay",
  linkedinUrl: "https://www.linkedin.com/in/syed-muhammad-rafay-ali-b78b5937a/",
  heroStatus: "Open to Full-Stack & MLOps roles",
  heroHeadlineLine1: "Full-stack systems",
  heroHeadlineLine2: "and production ML",
  heroSubheadline:
    "I am Rafay. I build web platforms, automated training pipelines, and containerized cloud inference services.",
  heroPrimaryCta: "Explore selected work",
} as const;

export const NAV_ITEMS = [
  { id: "work", label: "Work", href: "#work" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "stack", label: "Stack", href: "#stack" },
  { id: "about", label: "About", href: "#about" },
  { id: "contact", label: "Contact", href: "#contact" },
] as const;

export const WORK_CATEGORIES: WorkCategory[] = [
  "All",
  "MLOps and Cloud",
  "Full-Stack",
  "AI and Vision",
];

export const CAPSTONE_PROJECT: CapstoneProject = {
  caseStudyId: "festivai",
  eyebrow: "Final Year Project · FAST-NUCES 2026 · 3-Person Team",
  title: "FestivAI",
  subtitle: "Full-stack wedding operations and vendor marketplace platform",
  category: "Full-Stack",
  description:
    "Built collaboratively by a 3-person team at FAST-NUCES to unify multi-day Pakistani wedding coordination across Mehndi, Barat, and Walima events. Organizers, vendors, guests, and administrators operate through isolated role-based dashboards backed by atomic time-slot conflict checks, zero-login public RSVP links, duplicate-proof QR gate check-ins, real-time chat, and manual receipt verification with automated invoicing.",
  metrics: [
    { value: "4 User Roles", detail: "Organizer, Vendor, Guest, Admin" },
    { value: "14 Collections", detail: "MongoDB & Mongoose ODM" },
    { value: "3 External APIs", detail: "Leonardo.ai, Mapbox, OpenWeather" },
    { value: "73 Test Cases", detail: "10 functional & security suites" },
  ],
  architectureFlow: [
    "React UI",
    "Express REST + JWT",
    "MongoDB (14 Collections)",
    "Leonardo.ai · Mapbox · OpenWeather",
  ],
  tags: [
    "React",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Mongoose",
    "JWT",
    "Leonardo.ai API",
    "Mapbox API",
    "OpenWeather API",
  ],
  repoUrl: "https://github.com/alif223571/Final-Year-Project-One",
};

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    index: "01",
    caseStudyId: "propval",
    title: "PropVal Analytics",
    category: "MLOps and Cloud",
    description:
      "End-to-end California Housing MLOps pipeline with Astro Airflow 3 daily retraining and batch scoring DAGs, containerized FastAPI and Streamlit serving, and AWS deployment across SageMaker Serverless, EC2, and Lambda.",
    metrics: [
      { text: "0.8522 R² (+0.2357 R²)", accent: true },
      { text: "1.60 ms edge validation", accent: true },
    ],
    architectureFlow: ["Airflow 3 DAGs", "FastAPI + Docker", "AWS EC2 + Lambda", "SageMaker"],
    tags: ["Apache Airflow", "FastAPI", "AWS SageMaker", "AWS EC2", "AWS Lambda", "Docker", "Streamlit"],
    links: [{ label: "View repository", href: PROPVAL_REPO_URL, kind: "repo" }],
  },
  {
    index: "02",
    caseStudyId: "breast-cancer-triage",
    title: "Breast Cancer Triage Service",
    category: "MLOps and Cloud",
    description:
      "Reproducible FastAPI classification service powered by DVC-versioned datasets, automated malignant recall quality gates, Redis prediction counters, and a published multi-stage Docker image.",
    metrics: [
      { text: ">= 0.95 recall gate", accent: true },
      { text: "Docker Hub v1.0.0" },
    ],
    architectureFlow: ["DVC v2 Data", "Recall Gate (>= 0.95)", "Multi-Stage Docker", "FastAPI + Redis"],
    tags: ["FastAPI", "DVC", "Docker Compose", "Redis", "scikit-learn"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/ProgrammingWithRafay/breast-cancer-triage-service",
        kind: "repo",
      },
      {
        label: "Docker Hub",
        href: "https://hub.docker.com/r/rafayali990/breast-cancer-triage-api",
        kind: "registry",
      },
    ],
  },
  {
    index: "03",
    caseStudyId: "wine-mlops",
    title: "Wine MLOps Pipeline",
    category: "MLOps and Cloud",
    description:
      "Automated training, evaluation, and MLflow Model Registry workflow promoting champion models only after passing strict GitHub Actions continuous integration quality gates.",
    metrics: [
      { text: "Macro F1 >= 0.88", accent: true },
      { text: "Latency <= 30 ms", accent: true },
    ],
    architectureFlow: ["GitHub Actions CI", "Quality Gates", "MLflow Registry (Champion)"],
    tags: ["MLflow", "GitHub Actions", "Python", "scikit-learn", "Makefile"],
    links: [
      {
        label: "View repository",
        href: "https://github.com/ProgrammingWithRafay/wine-mlops-pipeline",
        kind: "repo",
      },
    ],
  },
  {
    index: "04",
    title: "HelmetGuard AI",
    category: "AI and Vision",
    description:
      "Real-time computer vision system detecting motorcycle rider helmet compliance from uploads or live webcam streams using a fine-tuned YOLOv11 model served via FastAPI to a Next.js dashboard.",
    architectureFlow: ["Next.js Dashboard", "FastAPI Inference", "YOLOv11 + OpenCV"],
    tags: ["Next.js", "FastAPI", "YOLOv11", "PyTorch", "OpenCV", "Docker"],
    links: [
      {
        label: "View repository",
        href: "https://github.com/ProgrammingWithRafay/Helmet-Guard-AI",
        kind: "repo",
      },
    ],
  },
  {
    index: "05",
    title: "HostelSpot",
    category: "Full-Stack",
    description:
      "Hostel discovery and management platform with role-based student and owner workflows, interactive Leaflet map search, automated Brevo email notifications via Deno Edge Functions, and Supabase PostgreSQL.",
    architectureFlow: ["React + Leaflet", "Supabase Postgres", "Deno Edge + Brevo"],
    tags: ["React", "TypeScript", "Supabase", "Tailwind CSS", "Deno", "Leaflet", "Docker"],
    links: [
      {
        label: "View repository",
        href: "https://github.com/ProgrammingWithRafay/HostelSpot",
        kind: "repo",
      },
    ],
  },
  {
    index: "06",
    title: "CarInsight Pro",
    category: "Full-Stack",
    description:
      "Car specification comparison platform with an interactive matchmaking quiz, custom CMS, Express REST APIs, and GitHub Actions CI running Jest and Supertest suites against in-memory MongoDB.",
    metrics: [{ text: "7 automated integration tests" }],
    architectureFlow: ["React + TanStack Query", "Express + MongoDB", "GitHub Actions CI"],
    tags: ["React", "Node.js", "Express", "MongoDB", "TanStack Query", "GitHub Actions"],
    links: [
      {
        label: "View repository",
        href: "https://github.com/ProgrammingWithRafay/CarInsightPro",
        kind: "repo",
      },
    ],
  },
];

export const CASE_STUDIES: Record<CaseStudyId, ProjectCaseStudy> = {
  propval: {
    id: "propval",
    eyebrow: "Engineering Case Study · End-to-End Cloud MLOps",
    title: "PropVal Analytics",
    subtitle: "Airflow 3 orchestration, containerized FastAPI & Streamlit serving, and AWS multi-path deployment",
    summary:
      "Designed across three progressive milestones: local Astro Airflow 3 daily retraining and batch scoring DAGs, containerized FastAPI inference and Streamlit UI services, and cloud deployment in AWS ap-southeast-2 across Lambda Function URLs, EC2, and SageMaker Serverless Inference (followed by full cloud resource teardown after benchmark capture).",
    architectureFlow: [
      "Airflow 3 DAGs",
      "FastAPI + Docker",
      "AWS EC2 + Lambda",
      "SageMaker Serverless",
    ],
    tables: [
      {
        title: "Model Benchmark Comparison",
        caption: "Evaluated on eval_holdout.csv (random_state=42)",
        headers: ["Model", "RMSE", "MAE", "R²", "Registry Status"],
        rows: [
          [
            { text: "Champion v1.0.0 (Ridge Baseline)" },
            { text: "0.7222", mono: true },
            { text: "0.5281", mono: true },
            { text: "0.6165", mono: true },
            { text: "Archived", mono: true },
          ],
          [
            { text: "RandomForestRegressor" },
            { text: "0.4839", mono: true },
            { text: "0.3211", mono: true },
            { text: "0.8279", mono: true },
            { text: "Challenger", mono: true },
          ],
          [
            { text: "HistGradientBoostingRegressor" },
            { text: "0.4483", mono: true },
            { text: "0.2968", mono: true },
            { text: "0.8522", mono: true, accent: true },
            { text: "Promoted v2.0.0 (+0.2357 R²)", mono: true, accent: true },
          ],
        ],
      },
      {
        title: "End-to-End Serving Latency",
        caption: "Measured across local container and AWS ap-southeast-2 endpoints",
        headers: ["Serving Path", "Cold Start", "Warm", "Notes"],
        rows: [
          [
            { text: "Local FastAPI" },
            { text: "24.41 ms", mono: true },
            { text: "15.64 ms", mono: true },
            { text: "Container baseline" },
          ],
          [
            { text: "EC2 FastAPI (Local Mode)" },
            { text: "271.96 ms", mono: true },
            { text: "198.18 ms", mono: true },
            { text: "Direct EC2 inference" },
          ],
          [
            { text: "EC2 → SageMaker Serverless" },
            { text: "7,938.62 ms", mono: true },
            { text: "243.50 ms", mono: true },
            { text: "Managed serverless invoke" },
          ],
          [
            { text: "Lambda Function URL → EC2" },
            { text: "9,344.05 ms", mono: true },
            { text: "2,637.32 ms", mono: true },
            { text: "1.60 ms edge HTTP 400 reject", mono: true, accent: true },
          ],
        ],
      },
    ],
    sections: [
      {
        heading: "Key engineering decisions",
        bullets: [
          "Enforced automated challenger promotion thresholds requiring holdout R² >= 0.78 and a minimum delta >= 0.005 over the active champion.",
          "Implemented zero-dependency Python stdlib payload validation inside AWS Lambda to reject malformed HTTP 400 payloads in 1.60 ms at the edge before waking downstream compute.",
          "Configured EC2-to-SageMaker authorization via IAM instance profiles with zero hardcoded AWS credentials inside containers or environment files.",
          "Executed and documented complete AWS infrastructure teardown post-verification to eliminate idle EC2 and SageMaker billing.",
        ],
      },
    ],
    links: [{ label: "View repository", href: PROPVAL_REPO_URL, kind: "repo" }],
  },
  festivai: {
    id: "festivai",
    eyebrow: "Engineering Case Study · Collaborative 3-Person FAST-NUCES FYP (2026)",
    title: "FestivAI",
    subtitle: "Three-tier MERN wedding operations and vendor marketplace platform",
    summary:
      "Built collaboratively by a 3-person Computer Science Capstone team at FAST-NUCES to coordinate multi-day Pakistani weddings (Mehndi, Barat, and Walima) across four distinct user roles: Organizer, Vendor, Guest, and Administrator.",
    architectureFlow: [
      "React UI",
      "Express REST + JWT",
      "MongoDB (14 Collections)",
      "Leonardo.ai · Mapbox · OpenWeather",
    ],
    tables: [
      {
        title: "Core Architecture Subsystems",
        headers: ["Subsystem", "Implementation"],
        rows: [
          [
            { text: "Data Model", mono: true },
            { text: "14 normalized MongoDB collections managed through Mongoose ODM" },
          ],
          [
            { text: "Slot Locking", mono: true },
            {
              text: "Atomic time-slot conflict checks preventing double bookings and suggesting open alternatives",
            },
          ],
          [
            { text: "RSVP & Gate Check-In", mono: true },
            {
              text: "Zero-login public guest RSVP links paired with duplicate-proof QR gate check-in validation",
            },
          ],
          [
            { text: "Billing & Verification", mono: true },
            {
              text: "Manual IBAN and wallet receipt verification with automated 30% advance and configurable tax invoicing",
            },
          ],
          [
            { text: "Messaging & Auth", mono: true },
            {
              text: "Real-time organizer-vendor messaging, JWT role guards, and 5-attempt brute-force lockout",
            },
          ],
        ],
      },
    ],
    sections: [
      {
        heading: "External integrations and verification",
        bullets: [
          "Integrated Leonardo.ai for AI e-card invitation generation with an automatic deterministic template fallback.",
          "Connected Mapbox for venue location pinning and guest routing alongside OpenWeather 5-day event forecasts.",
          "Validated end-to-end across 10 functional and security test suites comprising 73 documented test cases.",
        ],
      },
    ],
    links: [
      {
        label: "View repository",
        href: "https://github.com/alif223571/Final-Year-Project-One",
        kind: "repo",
      },
    ],
  },
  "breast-cancer-triage": {
    id: "breast-cancer-triage",
    eyebrow: "Engineering Case Study · Reproducible ML Serving",
    title: "Breast Cancer Triage Service",
    subtitle: "DVC dataset lineage, malignant recall quality gates, and multi-stage Docker serving",
    summary:
      "Built a reproducible clinical triage classification API (StandardScaler + LogisticRegression, fixed random_state=42, pinned dependencies) ensuring every model artifact traces cleanly to a DVC-versioned dataset and passes safety recall gates prior to container publication.",
    architectureFlow: [
      "DVC v2 Data",
      "Recall Gate (>= 0.95)",
      "Multi-Stage Docker",
      "FastAPI + Redis",
    ],
    tables: [
      {
        title: "Pipeline & Production Hardening",
        headers: ["Stage", "Engineering Specification"],
        rows: [
          [
            { text: "Dataset Lineage", mono: true },
            { text: "DVC-tracked dataset evolution from v1 (569 rows) to v2 (539 rows)" },
          ],
          [
            { text: "Safety Gate", mono: true },
            {
              text: "Fails pipeline builds if malignant recall drops below 0.95",
              accent: true,
              mono: true,
            },
          ],
          [
            { text: "Containerization", mono: true },
            {
              text: "Multi-stage Dockerfile benchmarked against a naive single-stage image baseline",
            },
          ],
          [
            { text: "Telemetry & Health", mono: true },
            {
              text: "Redis-backed /stats counter with graceful degradation when Redis is unreachable, plus /health liveness probe",
            },
          ],
          [
            { text: "Release Artifact", mono: true },
            {
              text: "Clean-room Docker Compose deployment pulling rafayali990/breast-cancer-triage-api:1.0.0",
              mono: true,
            },
          ],
        ],
      },
    ],
    sections: [
      {
        heading: "Operational guarantees",
        bullets: [
          "Deterministic training pipeline with fixed seed (42) and locked dependency versions for bit-for-bit reproducibility.",
          "Decoupled inference availability from telemetry storage so Redis downtime never blocks triage predictions.",
        ],
      },
    ],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/ProgrammingWithRafay/breast-cancer-triage-service",
        kind: "repo",
      },
      {
        label: "Docker Hub",
        href: "https://hub.docker.com/r/rafayali990/breast-cancer-triage-api",
        kind: "registry",
      },
    ],
  },
  "wine-mlops": {
    id: "wine-mlops",
    eyebrow: "Engineering Case Study · CI Quality Gates & Model Registry",
    title: "Wine MLOps Pipeline",
    subtitle: "Makefile workflow, GitHub Actions CI enforcement, and MLflow Champion aliasing",
    summary:
      "Automated end-to-end training, evaluation, and MLflow Model Registry promotion for WineClassifier, ensuring only models passing automated accuracy, latency, and schema contracts receive the champion alias.",
    architectureFlow: [
      "GitHub Actions CI",
      "Quality Gates",
      "MLflow Registry (Champion)",
    ],
    tables: [
      {
        title: "Automated CI Promotion Gates",
        headers: ["Gate", "Requirement", "CI Enforcement"],
        rows: [
          [
            { text: "Predictive Quality" },
            { text: "Macro F1 >= 0.88", mono: true, accent: true },
            { text: "Fails CI run on metric regression" },
          ],
          [
            { text: "Inference Speed" },
            { text: "Batch Latency <= 30 ms", mono: true, accent: true },
            { text: "Prevents oversized or slow artifacts" },
          ],
          [
            { text: "Output Schema" },
            { text: "Class Indices {0, 1, 2}", mono: true },
            { text: "Verifies strict multiclass label contract" },
          ],
        ],
      },
    ],
    sections: [
      {
        heading: "Workflow automation",
        bullets: [
          "Standardized local and CI execution targets via Makefile commands covering setup, training, evaluation, and registry promotion.",
          "Promotes validated runs in MLflow Model Registry under WineClassifier using the champion alias on every green GitHub Actions workflow.",
        ],
      },
    ],
    links: [
      {
        label: "View repository",
        href: "https://github.com/ProgrammingWithRafay/wine-mlops-pipeline",
        kind: "repo",
      },
    ],
  },
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: "Frontend Developer Intern",
    company: "DevZyx (Private) Limited",
    dates: "Aug 2026 to Sep 2026, Remote",
    intro: "Worked on Planora, an AI-powered event management platform.",
    bullets: [
      "Built authentication screens and role-based dashboards for six user roles.",
      "Developed event creation, listing and detail screens on Supabase REST APIs with row-level security.",
      "Connected an AI budget estimate feature to the prediction service through a Supabase Edge Function, working with backend and AI teams on shared API contracts.",
    ],
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase"],
  },
];

export const STACK_GROUPS: StackGroup[] = [
  {
    id: "mlops",
    title: "MLOps & Cloud",
    iconKey: "cloud",
    skills: [
      "Apache Airflow",
      "MLflow",
      "DVC",
      "AWS (SageMaker, EC2, Lambda)",
      "Docker & Compose",
      "GitHub Actions",
    ],
  },
  {
    id: "backend",
    title: "Backend & Data",
    iconKey: "database",
    skills: [
      "FastAPI",
      "Node.js & Express",
      "PostgreSQL",
      "MongoDB",
      "Supabase",
      "Redis",
    ],
  },
  {
    id: "frontend-ai",
    title: "Frontend & AI",
    iconKey: "layers",
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "PyTorch",
      "scikit-learn",
    ],
  },
];

export const ABOUT_PARAGRAPHS: string[] = [
  "I graduated with a BS in Computer Science from the National University of Computer and Emerging Sciences (FAST-NUCES) in 2026. My engineering work sits at the intersection of full-stack web applications and reproducible MLOps infrastructure.",
  "Across team capstones and independent cloud deployments, I focus on production readiness: normalized relational and document schemas, role-based web interfaces, automated CI integration tests, DVC and MLflow lineage, quality-gated promotions, and containerized FastAPI microservices.",
];

export const EDUCATION: EducationItem = {
  degree: "BS in Computer Science",
  institution: "National University of Computer and Emerging Sciences (FAST-NUCES)",
  year: "2026",
  note: "Final Year Project: FestivAI, a full-stack MERN wedding and vendor marketplace platform.",
};

