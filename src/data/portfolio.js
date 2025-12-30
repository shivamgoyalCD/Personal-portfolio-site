export const techStack = [
  {
    name: "Java",
    category: "Backend",
    orbit: "inner",
    angle: 20,
    detail: "Core services and performance tuning.",
  },
  {
    name: "TypeScript",
    category: "Frontend",
    orbit: "inner",
    angle: 95,
    detail: "Typed UI and API layers.",
  },
  {
    name: "SQL",
    category: "Backend",
    orbit: "inner",
    angle: 165,
    detail: "Relational modeling and query optimization.",
  },
  {
    name: "Python",
    category: "Tools",
    orbit: "inner",
    angle: 240,
    detail: "Automation and data scripts.",
  },
  {
    name: "Spring Boot",
    category: "Backend",
    orbit: "middle",
    angle: 30,
    detail: "High-traffic microservices at Airtel CMP.",
  },
  {
    name: "NestJS",
    category: "Backend",
    orbit: "middle",
    angle: 110,
    detail: "Modular Node services and APIs.",
  },
  {
    name: "React",
    category: "Frontend",
    orbit: "middle",
    angle: 190,
    detail: "Interactive dashboards and portals.",
  },
  {
    name: "Node.js",
    category: "Backend",
    orbit: "middle",
    angle: 260,
    detail: "Event-driven services and workers.",
  },
  {
    name: "MongoDB",
    category: "Backend",
    orbit: "outer",
    angle: 10,
    detail: "Document stores for telemetry and logs.",
  },
  {
    name: "Redis",
    category: "Backend",
    orbit: "outer",
    angle: 80,
    detail: "Caching, rate limits, and queues.",
  },
  {
    name: "Kafka",
    category: "DevOps",
    orbit: "outer",
    angle: 150,
    detail: "Streaming pipelines and ingestion.",
  },
  {
    name: "Docker",
    category: "DevOps",
    orbit: "outer",
    angle: 220,
    detail: "Service containerization and local stacks.",
  },
  {
    name: "AWS",
    category: "DevOps",
    orbit: "outer",
    angle: 290,
    detail: "Cloud deployments and monitoring.",
  },
  {
    name: "Git",
    category: "Tools",
    orbit: "outer",
    angle: 340,
    detail: "Version control and code review flow.",
  },
];

export const projects = [
  {
    id: "mission-01",
    name: "Telemetry Command Hub",
    description:
      "Unified observability dashboard for streaming device metrics in real time.",
    stack: ["React", "NestJS", "Kafka", "Redis"],
    links: {
      live: "#",
      code: "#",
      case: "#",
    },
    mission: {
      problem:
        "Ops teams lacked a single pane of glass for multi-region device telemetry.",
      architecture:
        "Kafka ingestion feeds a NestJS API and Redis cache, with React streaming UI.",
      architectureSketch:
        "Sketch placeholder: ingestion stream, API layer, UI telemetry pods.",
      features: [
        "Live fleet map with filtering and alert severity bands",
        "Role based access for NOC, engineering, and leadership",
        "Latency budgets and SLA trend visualization",
      ],
      challenges: [
        "Balanced streaming updates with UI performance",
        "Designed cache eviction to keep data fresh",
      ],
      screenshots: [
        "Dashboard overview",
        "Incident drilldown",
        "SLA trend view",
      ],
    },
  },
  {
    id: "mission-02",
    name: "Orbit Ops Scheduler",
    description:
      "Mission planning tool that optimizes rollout windows for critical releases.",
    stack: ["Spring Boot", "Postgres", "React", "Docker"],
    links: {
      live: "#",
      code: "#",
      case: "#",
    },
    mission: {
      problem:
        "Release planning needed a consistent way to avoid peak load windows.",
      architecture:
        "Spring Boot scheduling engine with Postgres constraints and React UI.",
      architectureSketch:
        "Sketch placeholder: scheduler core, rules engine, UI surfaces.",
      features: [
        "Conflict detection with calendar heatmaps",
        "Approval workflow with audit trails",
        "Export to iCal and Jira integration stubs",
      ],
      challenges: [
        "Modeled rule based blackout windows",
        "Built optimistic UI updates without data drift",
      ],
      screenshots: ["Planner board", "Release detail", "Risk matrix"],
    },
  },
  {
    id: "mission-03",
    name: "Signal Relay API",
    description:
      "High throughput API gateway for partner systems and internal services.",
    stack: ["Node.js", "TypeScript", "Redis", "AWS"],
    links: {
      live: "#",
      code: "#",
      case: "#",
    },
    mission: {
      problem:
        "Partner APIs required a consistent gateway with rate limits and SLAs.",
      architecture:
        "Node gateway with Redis rate limits and AWS monitoring dashboards.",
      architectureSketch:
        "Sketch placeholder: partner gateway, policy cache, metrics stream.",
      features: [
        "Token based throttling and burst control",
        "Dynamic routing for multi-tenant partners",
        "Structured logs for compliance reporting",
      ],
      challenges: [
        "Reduced p99 latency under bursty traffic",
        "Coordinated blue green deployments across regions",
      ],
      screenshots: ["Gateway console", "Partner analytics", "Latency view"],
    },
  },
  {
    id: "mission-04",
    name: "Fleet Logbook",
    description:
      "Internal knowledge hub for incident timelines and runbooks.",
    stack: ["React", "NestJS", "MongoDB"],
    links: {
      live: "#",
      code: "#",
      case: "#",
    },
    mission: {
      problem:
        "Runbooks and postmortems lived in scattered docs and were hard to find.",
      architecture:
        "NestJS API with MongoDB document store and a searchable React client.",
      architectureSketch:
        "Sketch placeholder: content store, search index, timeline replay.",
      features: [
        "Timeline based incident replay",
        "Tagging and ownership mapping",
        "Saved search queries for on-call rotations",
      ],
      challenges: [
        "Designed migration from legacy wiki pages",
        "Improved search relevance scoring",
      ],
      screenshots: ["Incident timeline", "Runbook editor", "Search hub"],
    },
  },
];

export const timeline = [
  {
    company: "Airtel Digital",
    role: "Senior Software Engineer",
    period: "2022 - Present",
    summary: [
      "Built microservices for customer lifecycle platforms",
      "Improved API latency by 28 percent with cache strategies",
      "Led rollout automation and incident response playbooks",
    ],
  },
  {
    company: "BigOhTech",
    role: "Backend Engineer",
    period: "2020 - 2022",
    summary: [
      "Delivered event driven pricing engine for telecom clients",
      "Implemented Kafka based ingestion for analytics",
      "Partnered with frontend team on workflow tooling",
    ],
  },
  {
    company: "Freelance Missions",
    role: "Fullstack Developer",
    period: "2018 - 2020",
    summary: [
      "Shipped MVPs for startups across fintech and logistics",
      "Designed REST APIs and admin dashboards",
      "Set up CI pipelines and cloud monitoring",
    ],
  },
];

export const logs = [
  {
    title: "Designing resilient job queues",
    excerpt:
      "A short field guide to retries, idempotency, and keeping workers honest.",
    tags: ["Backend", "System Design"],
  },
  {
    title: "Notes from a pricing engine build",
    excerpt:
      "How we modeled rule based tariffs without turning it into a spreadsheet.",
    tags: ["Architecture", "Product"],
  },
  {
    title: "Race strategy and system design",
    excerpt:
      "F1 pit windows and the art of choosing the right tradeoffs in software.",
    tags: ["Career", "Analogies"],
  },
];