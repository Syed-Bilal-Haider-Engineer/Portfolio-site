export const en = {
  meta: {
    title: "Bilal Haider — Software Engineer",
    description:
      "Software Engineer with nearly 3 years of experience. Based in Germany and Europe. Open to roles in Germany and the EU.",
  },
  nav: {
    projects: "Projects",
    skills: "Skills",
    courses: "Courses",
    writing: "Articles",
    experience: "Experience",
    opensource: "Open source",
    hackathon: "Hackathon",
    menu: "Menu",
    backHome: "Back to home",
  },
  socials: {
    email: "Email",
    github: "GitHub",
    medium: "Medium",
    linkedin: "LinkedIn",
    leetcode: "LeetCode",
    youtube: "YouTube",
  },
  hero: {
    tagline: "full-stack · frontend specialist · AI software engineer",
    name: "Bilal Haider",
    role: "Software Engineer",
    location: "Germany · Europe",
    availability: "Open to full-time roles in Germany & the EU",
    years: "≈ 3 years experience",
    paragraphs: [
      "I specialize in designing and developing modern, scalable software applications that solve business challenges, streamline workflows, and deliver meaningful user experiences.",
      "My expertise includes AI-powered software development, intelligent automation, full-stack engineering, and frontend development, transforming business requirements into reliable, user-focused digital solutions.",
    ],
  },
  sections: {
    experience: "experience",
    opensource: "open source",
    hackathon: "hackathon",
    projects: "projects",
    education: "education",
    courses: "courses",
    stack: "skills",
    writing: "articles",
    contact: "contact",
  },
  projectFilters: {
    label: "Filter public projects",
    all: "All",
    frontend: "Frontend only",
    fullstack: "Full stack",
    ai: "AI-powered",
    started: "Started",
    private: "Private project",
  },
  experience: {
    tum: {
      role: "Research Assistant / Working Student — Software Engineer",
      org: "Technical University of Munich (TUM)",
      location: "Munich, Germany · Geothermal Energy Planning Tool",
      bullets: [
        "Modularized the Python/PySide6 research app into OOP/SOLID modules across 2 layers (geothermal planning logic vs desktop UI), so new workflows can ship without rewriting the shell.",
        "Shipped a usable desktop UI with responsive layout and DPI scaling so the tool stays readable on mixed monitors and high-resolution displays.",
        "Delivered through Git branching, code reviews, and iterative releases on the live research codebase.",
      ],
      link: "TUM",
    },
    wiseman: {
      role: "Software Engineer",
      org: "Wiseman Innovation",
      location: "United States · Remote",
      bullets: [
        "Reduced GraphQL API latency by 40% with reusable query patterns, caching, and request orchestration across OpenNMS monitoring dashboards.",
        "Built reusable React and Material UI components with interactive charts, turning network telemetry into analytics that contributed to a 15% increase in user retention.",
        "Reviewed 20+ pull requests, standardized TypeScript practices, and documented reusable UI architecture in a cross-functional Agile team of 25+ engineers.",
      ],
      link: "OpenNMS",
    },
    cloudpacer: {
      role: "Software Engineer",
      org: "CloudPacer",
      location: "Lahore, Pakistan",
      bullets: [
        "Shipped end-to-end MERN features across 3 layers (React UI, Node.js services, MongoDB models) for customer-facing applications.",
        "Designed REST APIs with validation, error handling, and serialization, plus interactive dashboards for business metrics.",
        "Implemented Stripe checkout for payments, automated recurring backend jobs with cron, and improved MongoDB performance with schema design and indexing.",
      ],
      link: "CloudPacer",
    },
    bloctech: {
      role: "Junior Software Engineer",
      org: "Bloctech Solutions",
      location: "Faisalabad, Pakistan",
      bullets: [
        "Converted Figma designs into responsive React components covering desktop and mobile layouts.",
        "Built 3 Web3 flows — NFT minting, staking, and wallet integration — with Web3.js.",
        "Shipped the UI with React, Material UI, and Tailwind CSS.",
      ],
      link: "Bloctech Solutions",
    },
  },
  projects: {
    planspiel: {
      category: "University project",
      title: "PlanSpiel",
      description:
        "A Web Architecture Model (WAM) diagram editor where users can create, edit, generate, and save architecture diagrams through an interactive visual workspace.",
      stats: ["AI-powered diagram generation", "React Flow editor"],
      link: "Project",
    },
    databenken: {
      category: "Geospatial",
      title: "DataBenken",
      description:
        "A geospatial web platform for exploring and analyzing location-based datasets through an interactive mapping interface.",
      stats: ["GeoJSON", "PostGIS", "JWT authentication"],
      link: "Project",
    },
    fenners: {
      category: "Hackathon",
      title: "Fenners-LBEnergy",
      description:
        "Physics-informed thermal model and dashboard that decides when heat pumps should start preheating, calibrated per building from telemetry.",
      stats: ["2nd place · TUM", "APIs & charts", "Grey-box RC model"],
      link: "GitHub",
    },
    voiceybill: {
      category: "Open source",
      title: "VoiceyBill",
      description:
        "Open-source contributions across web and server: report workflows, API endpoints, schema updates, loading states, and TypeScript tooling.",
      stats: ["Merged PRs", "Web + server", "RTK Query"],
      link: "PRs",
    },
    monitoring: {
      category: "Product",
      title: "OpenNMS dashboards",
      description:
        "Data-heavy network monitoring UI: reusable React and Material UI components, GraphQL caching, and charts for complex telemetry.",
      stats: ["GraphQL", "40% lower latency", "Reusable UI"],
      link: "OpenNMS",
    },
    web3: {
      category: "Web3",
      title: "NFT & wallet flows",
      description:
        "Responsive React interfaces from Figma with NFT minting, staking, and wallet integration using Web3.js.",
      stats: ["Minting", "Staking", "Wallet connect"],
      link: "Company",
    },
  },
  education: {
    msc: {
      title: "M.Sc. Web Engineering",
      org: "Technische Universität Chemnitz",
      location: "Chemnitz, Germany",
      description:
        "Coursework includes Current Trends of Web Engineering, Software Service Engineering, and Advanced Data Management.",
      link: "TU Chemnitz",
    },
    bsc: {
      title: "B.Sc. Computer Science",
      org: "Government College University Faisalabad",
      location: "Faisalabad, Pakistan",
      description:
        "Coursework included Web Engineering, Object-Oriented Programming, Data Structures & Algorithms, and Database Management.",
      link: "GCUF",
    },
  },
  courses: {
    "http-rest": {
      title: "HTTP, REST architecture & REST APIs",
      badges: ["Course", "Add your notes"],
      description:
        "A structured page for HTTP, REST constraints, and REST API design. Open the course and fill in each lesson.",
      stats: [
        { value: "4", label: "Modules" },
        { value: "HTTP", label: "Foundation" },
        { value: "REST", label: "Architecture" },
      ],
      open: "Open course",
    },
    "web-engineering": {
      title: "Web Engineering",
      badges: ["University course", "Web Engineering"],
      description:
        "Notes around modern web architecture, web services, REST, SOAP, performance, accessibility, WebAssembly, and emerging web technologies.",
      stats: [
        { value: "MS", label: "Program" },
        { value: "Web", label: "Engineering" },
        { value: "TU", label: "Chemnitz" },
      ],
    },
    sse: {
      title: "Software Service Engineering",
      badges: ["University course", "Software services"],
      description:
        "Notes covering web architecture, WWW fundamentals, SOA, web services, REST, SOAP, WSDL, middleware, and service-oriented systems.",
      stats: [
        { value: "MS", label: "Program" },
        { value: "Web", label: "Services" },
        { value: "TU", label: "Chemnitz" },
      ],
    },
  },
  skills: {
    groups: {
      languages: "Languages",
      frontend: "Frontend",
      backend: "Backend & data",
      state: "State & API",
      ai: "AI development",
      delivery: "Testing & delivery",
      ui: "UI engineering",
    },
    items: {
      typescript: "TypeScript",
      javascript: "JavaScript",
      python: "Python",
      sql: "SQL",
      html5: "HTML5",
      css3: "CSS3",
      react: "React.js",
      nextjs: "Next.js",
      mui: "Material UI",
      tailwind: "Tailwind CSS",
      nodejs: "Node.js",
      express: "Express.js",
      postgresql: "PostgreSQL",
      mongodb: "MongoDB",
      rest: "REST APIs",
      graphql: "GraphQL",
      redux: "Redux Toolkit",
      tanstack: "TanStack Query",
      "graphql-api": "GraphQL API integration",
      formdata: "FormData",
      prompt: "Prompt engineering",
      llm: "LLM",
      rag: "RAG",
      assistant: "AI assistant",
      gemini: "Gemini AI",
      cursor: "Cursor",
      copilot: "GitHub Copilot",
      actions: "GitHub Actions",
      cicd: "CI/CD",
      docker: "Docker",
      vercel: "Vercel",
      responsive: "Responsive UI",
      figma: "Figma",
      a11y: "Accessibility",
      perf: "Performance",
      components: "Component architecture",
    },
  },
  writing: {
    "ts-clean":
      "Keeping Your TypeScript Codebase Clean: ESLint, Prettier, and the Rules",
    "design-thinking": "Design Thinking & Human-Centered Design (HCD)",
    i18n: "How to Integrate Localization with React-i18next in a React App",
    "ts-omit": "Remove a Property from an Object in TypeScript",
    "react-tips":
      "Mastering React: Top 5 Tips and Tricks for Success and Code Improvement",
  },
  hackathon: {
    hackatum: {
      title: "PeerQuest — HackaTUM 2026",
      org: "Technical University of Munich (TUM) · Reply AI on Campus Challenge",
      location: "Munich, Germany · 2,700 applications · 850 participants",
      bullets: [
        "Selected among 850 participants from 2,700 applications at HackaTUM 2026 (TUM).",
        "Built PeerQuest with a team: an AI learning platform that turns lecture materials into quizzes, learning missions, and personalized AI tutoring.",
        "Gained practical experience in AI application development, teamwork, problem-solving, rapid prototyping, and building user-focused solutions under a 4-day time constraint.",
      ],
      link: "GitHub",
      devpost: "Devpost",
    },
    tum: {
      title: "Fenners-LBEnergy — 2nd place, TUM × LB.systems GmbH Hackathon",
      org: "Technische Universität München",
      location: "Munich, Germany",
      bullets: [
        "Integrated APIs to connect the dashboard with the thermal model.",
        "Built dashboard functionality and interactive charts for building data and model results.",
        "Cleaned, prepared, and validated data for reliable analysis.",
        "Researched AI models and evaluated approaches for integrating AI.",
        "Validated AI-generated outputs and identified issues during development.",
        "Contributed to documentation, testing, and API integration.",
        "Collaborated with an international team and achieved 2nd place.",
      ],
      link: "View project",
      devpost: "Devpost",
    },
  },
  openSource: {
    voiceybill: {
      title: "VoiceyBill",
      project: "Open source",
      type: "Contribution",
      link: "View all PRs",
      contributions: {
        "pr-170":
          "fix: Category dropdown stays open when you click outside of it",
        "pr-64": "fix: Skeleton height did not match the component size",
        "pr-54":
          "feat(resend-report): Resend report email action with RTK mutation and row-level loading",
        "pr-49-web": "fix(web): Reduce table skeleton rows to improve loading UX",
        "pr-83":
          "fix(report-schema): Update report schema and add startDate/endDate fields",
        "pr-120":
          "chore: Configure ESLint with TypeScript, import order, Node.js, and Prettier",
        "pr-49-server":
          "feat(/report/resend): Resend report email endpoint with error handling",
      },
    },
  },
  contact: {
    body: "The best way to reach me is email or LinkedIn. I’m happy to talk about software development, open source, technical writing, and serious collaboration. Send context, links, constraints, or a rough problem — the more specific, the better I can respond.",
    email: "Email",
    linkedin: "LinkedIn",
  },
  coursePage: {
    kicker: "Course",
    title: "HTTP, REST architecture & REST APIs",
    subtitle:
      "Fill each lesson below. Headings and navigation are ready; replace the note blocks with your explanations, diagrams, and examples.",
    back: "Back to courses",
    toc: "Contents",
    placeholder:
      "Write your notes here. Explain the idea in your own words, add a small example, and link further reading.",
    modules: {
      http: "HTTP fundamentals",
      "rest-arch": "REST architecture",
      "rest-api": "REST APIs in practice",
      practice: "Checklist & your notes",
    },
    lessons: {
      "what-is-http": "What is HTTP?",
      "request-response": "Request and response",
      methods: "HTTP methods (GET, POST, PUT, PATCH, DELETE)",
      "status-codes": "Status codes",
      headers: "Headers, cookies, and content types",
      constraints: "REST constraints (Fielding)",
      resources: "Resources and URIs",
      "uniform-interface": "Uniform interface",
      "stateless-cache": "Statelessness and caching",
      design: "Designing endpoints",
      "status-errors": "Errors and status codes in APIs",
      versioning: "Versioning",
      auth: "Authentication and authorization",
      pagination: "Pagination, filtering, and sorting",
      checklist: "API design checklist",
      notes: "Your extra notes",
    },
  },
  language: {
    en: "English",
    de: "Deutsch",
    switch: "Language",
  },
};
