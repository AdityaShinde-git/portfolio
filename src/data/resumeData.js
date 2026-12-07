export const resumeData = {
  personal: {
    name: "Aditya Shinde",
    title: "Backend / Full-Stack Software Engineer",
    email: "aditya12rash@gmail.com",
    phone: "+91 93242 84783",
    location: "Virar, Maharashtra, India",
    github: "github.com/AdityaShinde-git",
    githubUrl: "https://github.com/AdityaShinde-git",
    linkedin: "linkedin.com/in/aditya-shinde-5a031b305",
    linkedinUrl: "https://linkedin.com/in/aditya-shinde-5a031b305",
    portfolio: "portfolio-iota-seven-52.vercel.app",
    cgpa: "8.0 / 10",
    degree: "Bachelor of Science in Information Technology",
    university: "University of Mumbai",
    educationPeriod: "Aug 2022 – Apr 2025",
    summary: "Backend / Full Stack Developer with 1+ year of experience building web applications, REST APIs and database-driven systems with PHP/Laravel, CodeIgniter 4, Python/FastAPI and React. Built a Rust Change Data Capture (CDC) service syncing PostgreSQL to Neo4j, plus projects in database engines, inventory management and hybrid search."
  },

  experience: [
    {
      id: "vk-lalco",
      company: "V.K. Lalco",
      role: "Software Developer",
      period: "Jun 2026 – Present",
      status: "Current Role",
      technologies: ["PHP", "Laravel", "MySQL", "CodeIgniter", "React", "TypeScript"],
      highlights: [
        "Built a centralized Update Management System in PHP/Laravel and MySQL that records module-level changes, responsible users and timestamps, giving every change an audit trail.",
        "Implemented role-based access control (RBAC) across application modules, limiting features by user role.",
        "Built update-completion emails with configurable recipients, CC/BCC and delivery-status tracking.",
        "Delivered backend features, REST API integrations, database changes and validation, plus React/TypeScript enhancements, across existing Laravel and CodeIgniter modules; fixed production issues."
      ]
    },
    {
      id: "volody",
      company: "Volody",
      role: "Software Developer Intern",
      period: "Mar 2026 – Jun 2026",
      status: "Internship",
      technologies: ["PHP", "Laravel", "React", "JavaScript", "TypeScript", "MySQL", "PostgreSQL"],
      highlights: [
        "Built and integrated REST APIs with CRUD operations, request validation and business logic using PHP/Laravel, React and MySQL/PostgreSQL.",
        "Improved database queries and fixed application issues across MVC-based modules."
      ]
    },
    {
      id: "k2s2",
      company: "K2S2 Digistrat",
      role: "Software Developer Intern",
      period: "Sep 2025 – Feb 2026",
      status: "Internship",
      technologies: ["Rust", "PostgreSQL", "Neo4j", "CodeIgniter 4", "PHP", "REST APIs"],
      highlights: [
        "Built a Rust microservice that syncs PostgreSQL to a Neo4j graph database using Change Data Capture (CDC), reading changes from the Write-Ahead Log (WAL) and applying matching updates to the graph.",
        "Designed YAML configuration that maps relational tables to Neo4j nodes and relationships, so sync rules are defined independently of application code.",
        "Implemented event batching to execute WAL changes against Neo4j in bulk.",
        "Built CodeIgniter 4 REST APIs and Lead Management System features (nested CRUD, relational data handling, validation); contributed database, backend and UI changes to the Railway Management System."
      ]
    }
  ],

  projects: [
    {
      id: "thesagra",
      title: "THESAGRA — Relational Database Engine",
      subtitle: "Relational database engine built from scratch",
      overview: "A relational database engine in Python with a custom SQL parser, execution layer, catalog and primary-key indexing. Includes page-based storage, transactions and write-ahead logging with crash recovery, plus a threaded TCP server with TLS, authentication, audit logging and a Python driver.",
      tech: ["Python", "SQL", "TCP", "WAL"],
      highlights: [
        "Built a relational database engine in Python with a custom SQL parser, execution layer, catalog and primary-key indexing.",
        "Implemented page-based storage, transactions and write-ahead logging (WAL) with crash recovery; added a threaded TCP server with TLS, authentication, audit logging and a Python driver."
      ],
      github: "https://github.com/AdityaShinde-git/THESAGRA-",
      weight: 100,
      source: "Resume · Projects"
    },
    {
      id: "stockroom",
      title: "Stockroom — Inventory and Order Management",
      subtitle: "Inventory and order management on THESAGRA",
      overview: "A FastAPI application covering products, suppliers, purchase orders, partial receiving, stock adjustments and stock-movement history, with THESAGRA as its database engine.",
      tech: ["Python", "FastAPI", "Pydantic", "JavaScript"],
      highlights: [
        "Developed a FastAPI application covering products, suppliers, purchase orders, partial receiving, stock adjustments and stock-movement history, with THESAGRA as its database engine.",
        "Added workspace role permissions, password authentication, sessions, CSRF protection and idempotent order workflows."
      ],
      github: "https://github.com/AdityaShinde-git/stockroom",
      liveUrl: "https://stockroom-production-ac27cb95.up.railway.app",
      weight: 92,
      source: "Resume · Projects"
    },
    {
      id: "mnemosyne",
      title: "Mnemosyne — Knowledge Management and Retrieval",
      subtitle: "Knowledge management with hybrid search",
      overview: "A knowledge-management app with revision history; ingests documents and URLs through a PostgreSQL-backed job queue, background workers, embeddings and retries. Hybrid search combines PostgreSQL full-text search and pgvector similarity with Reciprocal Rank Fusion.",
      tech: ["FastAPI", "PostgreSQL", "pgvector", "Alembic", "Docker"],
      highlights: [
        "Built a knowledge-management app with revision history; ingested PDF, Markdown, text and URL sources via a PostgreSQL-backed job queue with background workers, embeddings and retries.",
        "Implemented hybrid search fusing PostgreSQL full-text search and pgvector similarity with Reciprocal Rank Fusion."
      ],
      github: "https://github.com/AdityaShinde-git/Mnemosyne",
      liveUrl: "https://mnemosyne-teal.vercel.app",
      weight: 88,
      source: "Resume · Projects"
    },
    {
      id: "oms-hrms",
      title: "Office / HR Management System (OMS)",
      subtitle: "Portfolio project · HR management",
      overview: "An HR system covering attendance, leave and payroll, built in CodeIgniter 4 with MVC architecture, role-based access and audit logging.",
      tech: ["PHP", "CodeIgniter 4", "MySQL", "Bootstrap 5"],
      highlights: [
        "Built an HR system covering attendance, leave and payroll in CodeIgniter 4 with MVC, RBAC and audit logging."
      ],
      weight: 70,
      source: "Resume · Projects"
    }
  ],

  skills: {
    languages: ["Python", "PHP", "JavaScript", "TypeScript", "Rust", "SQL"],
    backend: ["Laravel", "CodeIgniter 4", "FastAPI", "REST APIs", "Pydantic", "SQLAlchemy", "Alembic", "MVC", "RBAC"],
    frontend: ["React.js", "HTML5", "CSS3", "Bootstrap"],
    databases: ["PostgreSQL", "MySQL", "Neo4j", "pgvector", "Full-Text Search"],
    architecture: ["Change Data Capture (CDC)", "Write-Ahead Logging (WAL)", "Authentication", "Background Workers", "Docker"],
    toolsAndDevops: ["Git", "Docker", "Postman"]
  },
  additional: {
    hobbies: ["Football", "Gym", "Cycling"],
    languages: ["English (B1 Proficiency)"]
  }
};
