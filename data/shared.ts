export const profileMeta = {
  name: "Bilal Haider",
  email: "syedbilal.haider049@gmail.com",
  socials: [
    { id: "email", href: "mailto:syedbilal.haider049@gmail.com" },
    { id: "github", href: "https://github.com/Syed-Bilal-Haider-Engineer" },
    { id: "medium", href: "https://medium.com/@BilalEngineer" },
    { id: "linkedin", href: "https://www.linkedin.com/in/bilalsoftwaredeveloper/" },
    { id: "leetcode", href: "https://leetcode.com/u/BilalEng/" },
    { id: "youtube", href: "https://www.youtube.com/@WebEngineering-r7n" },
  ],
} as const;

export const navItems = [
  { id: "projects", href: "/projects" },
  { id: "skills", href: "/#stack" },
  // { id: "courses", href: "/course" },
  { id: "writing", href: "/#writing" },
  { id: "experience", href: "/#experience" },
  { id: "opensource", href: "/#opensource" },
  { id: "hackathon", href: "/#hackathon" },
] as const;

export const skillGroups = [
  {
    id: "ai",
    items: [
      { id: "llm", icon: "huggingface" },
      { id: "rag", icon: "langchain" },
      { id: "assistant", icon: "openai" },
      { id: "prompt", icon: "openai" },
      { id: "gemini", icon: "googlegemini" },
      { id: "cursor", icon: "cursor" },
      { id: "copilot", icon: "githubcopilot" },
    ],
  },
  {
    id: "languages",
    items: [
      { id: "typescript", icon: "typescript" },
      { id: "javascript", icon: "javascript" },
      { id: "python", icon: "python" },
      { id: "sql", icon: "mysql" },
    ],
  },
  {
    id: "frontend",
    items: [
      { id: "html5", icon: "html5" },
      { id: "css3", icon: "css3" },
      { id: "react", icon: "react" },
      { id: "nextjs", icon: "nextdotjs" },
      { id: "mui", icon: "mui" },
      { id: "tailwind", icon: "tailwindcss" },
    ],
  },
  {
    id: "backend",
    items: [
      { id: "nodejs", icon: "nodedotjs" },
      { id: "express", icon: "express" },
      { id: "postgresql", icon: "postgresql" },
      { id: "mongodb", icon: "mongodb" },
      { id: "rest", icon: "openapiinitiative" },
      { id: "graphql", icon: "graphql" },
    ],
  },
  {
    id: "state",
    items: [
      { id: "redux", icon: "redux" },
      { id: "tanstack", icon: "reactquery" },
      { id: "graphql-api", icon: "graphql" },
      { id: "formdata", icon: "javascript" },
    ],
  },
  {
    id: "delivery",
    items: [
      { id: "actions", icon: "githubactions" },
      { id: "cicd", icon: "githubactions" },
      { id: "docker", icon: "docker" },
      { id: "vercel", icon: "vercel" },
    ],
  },
  {
    id: "ui",
    items: [
      { id: "responsive", icon: "css3" },
      { id: "figma", icon: "figma" },
      { id: "a11y", icon: "w3c" },
      { id: "perf", icon: "lighthouse" },
      { id: "components", icon: "react" },
    ],
  },
] as const;

export const writingItems = [
  {
    id: "ts-clean",
    icon: "typescript",
    date: "2026",
    href: "https://medium.com/@BilalEngineer/keeping-your-typescript-codebase-clean-eslint-prettier-and-the-rules-50eb4eefe6ae",
  },
  {
    id: "design-thinking",
    icon: "figma",
    date: "2026",
    href: "https://medium.com/@BilalEngineer/design-thinking-human-centered-design-hcd-d8927bed9062",
  },
  {
    id: "i18n",
    icon: "react",
    date: "2024",
    href: "https://medium.com/@BilalEngineer/how-to-integrate-localization-with-react-i18next-in-a-react-app-5eba75456203",
  },
  {
    id: "ts-omit",
    icon: "typescript",
    date: "2024",
    href: "https://medium.com/@BilalEngineer/remove-a-property-from-an-object-in-typescript-bf7763fdb62e",
  },
  {
    id: "react-tips",
    icon: "react",
    date: "2023",
    href: "https://medium.com/@BilalEngineer/mastering-react-top-5-tips-and-tricks-for-success-and-code-improvement-d7ad9afdd066",
  },
] as const;

export const experienceMeta = [
  {
    id: "tum",
    logo: "/tum-logo.ico",
    period: "09/2026 — Present",
    linkHref: "https://www.tum.de/",
  },
  {
    id: "wiseman",
    logo: "https://www.opennms.com/wp-content/uploads/2021/05/OpenNMS-Core.png",
    period: "01/2024 — 09/2024",
    linkHref: "https://www.opennms.com/",
  },
  {
    id: "cloudpacer",
    logo: "/cloudpacer-logo.png",
    period: "01/2023 — 12/2023",
    linkHref: "https://www.cloudpacer.com/",
  },
  {
    id: "bloctech",
    logo: "https://www.topdevelopers.co/upload/thumb_new/202107132140441190515802.png",
    period: "01/2022 — 12/2022",
    linkHref: "https://www.linkedin.com/company/bloctech-solution",
  },
] as const;

export const projectMeta = [
  {
    id: "api-engineering-skills",
    title: "API Engineering Skills",
    description:
      "Reusable AI-agent skills for designing, building, testing, and maintaining production-ready HTTP APIs.",
    categories: ["ai"] as const,
    started: "Dec 2026",
    tags: ["AI agents", "API design", "Testing", "Documentation"],
    href: "https://github.com/Syed-Bilal-Haider-Engineer/api-engineering-skills",
  },
  {
    id: "planspiel",
    title: "WAM Editor",
    description:
      "Developed at TU Chemnitz: an interactive editor for creating, generating, and saving Web Architecture Model diagrams.",
    categories: ["ai", "fullstack"] as const,
    started: "2026",
    tags: ["Next.js", "TypeScript", "React Flow", "MongoDB", "Gemini AI"],
    href: "https://www.wam-studio.de/editor",
    linkLabel: "Live editor",
    image: "/projects/wam-editor.svg",
  },
  {
    id: "geojson",
    title: "GeoJSON Full Stack App",
    description:
      "Developed at TU Chemnitz for Databanken: a full-stack explorer with 150+ locations, Mapbox, PostGIS, and offline PWA support.",
    categories: ["fullstack"] as const,
    started: "May 2025",
    tags: ["Next.js", "Mapbox", "PostGIS", "Express", "Prisma"],
    href: "https://github.com/Syed-Bilal-Haider-Engineer/GeoJSON-Web-Application",
    image: "/projects/geojson.png",
  },
  {
    id: "fenners",
    title: "Fenners-LBEnergy",
    description:
      "Physics-informed thermal model and dashboard for deciding when building heat pumps should start preheating.",
    categories: ["ai", "fullstack"] as const,
    started: "Jun 2026",
    tags: ["Python", "Jupyter", "React", "APIs", "Charts"],
    href: "https://github.com/Syed-Bilal-Haider-Engineer/Fenners-LBEnergy",
    image: "/projects/fenners.png",
  },
  {
    id: "voiceybill",
    title: "VoiceyBill",
    description:
      "Open-source web and server contributions for voice transactions, AI receipt scanning, reports, API endpoints, and analytics workflows.",
    categories: ["ai", "fullstack"] as const,
    started: "May 2026",
    tags: ["React", "TypeScript", "RTK Query", "Node.js", "AI scanning"],
    href: "https://www.voiceybill.com/",
    linkLabel: "Live site",
    image: "/projects/voiceybill.png",
  },
  {
    id: "ai-ecommerce",
    title: "AI-Powered E-commerce",
    description:
      "Full-stack storefront with Stripe, Redis, PostgreSQL, and a Gemini/LlamaIndex shopping copilot using tools and hybrid RAG.",
    categories: ["ai", "fullstack"] as const,
    started: "May 2026",
    tags: ["Next.js", "Express", "PostgreSQL", "Gemini", "LlamaIndex"],
    href: "https://github.com/Syed-Bilal-Haider-Engineer/AI-Powered-Ecommerce",
    image: "/projects/ai-ecommerce.png",
  },
  {
    id: "serverless-uploader",
    title: "Image Gallery",
    description:
      "Authenticated photo gallery focused on secure S3 bucket storage with serverless Node.js processing on AWS.",
    categories: ["fullstack"] as const,
    started: "Dec 2025",
    tags: ["React", "TypeScript", "AWS Lambda", "S3", "Authentication"],
    href: "https://github.com/Syed-Bilal-Haider-Engineer/serverless-image-uploader",
    image: "/projects/image-gallery.png",
  },
  {
    id: "peerquest",
    title: "PeerQuest",
    description:
      "HackaTUM learning platform that turns lecture material into quizzes, missions, peer debugging, and personalized AI tutoring.",
    categories: ["ai", "fullstack"] as const,
    started: "Nov 2026",
    tags: ["Python", "AWS Bedrock", "DynamoDB", "S3", "AI tutoring"],
    href: "https://github.com/Syed-Bilal-Haider-Engineer/peerquest-ai-on-campus",
    image: "/projects/peerquest.png",
  },
  {
    id: "praktix-mobile",
    title: "Praktix Mobile UI",
    description:
      "A Flutter mobile assignment implementing a focused set of responsive application screens.",
    categories: ["frontend"] as const,
    started: "Jun 2026",
    tags: ["Flutter", "Dart", "Mobile UI", "Responsive"],
    href: "https://github.com/Syed-Bilal-Haider-Engineer/Assignment-Praktix-Mobile-App",
  },
  {
    id: "food-app",
    title: "Chemnitz Foodi",
    description:
      "Responsive food-ordering interface with dynamic product listings, cart management, and checkout interactions.",
    categories: ["frontend"] as const,
    started: "Aug 2025",
    tags: ["TypeScript", "Responsive UI", "Shopping cart", "Checkout"],
    href: "https://github.com/Syed-Bilal-Haider-Engineer/Food-App",
    image: "/projects/food-app.png",
  },
  {
    id: "expression-calculator",
    title: "Expression Calculator",
    description:
      "Inline React calculator that evaluates arithmetic expressions and keeps a reusable calculation history.",
    categories: ["frontend"] as const,
    started: "Jun 2025",
    tags: ["React", "TypeScript", "Calculator", "State"],
    href: "https://github.com/Syed-Bilal-Haider-Engineer/Expression-Calculator",
    image: "/projects/expression-calculator.png",
  },
  {
    id: "ag-grid",
    title: "Generic AG Grid App",
    description:
      "Reusable React data grid for arbitrary column structures with server-side search, filtering, row details, and actions.",
    categories: ["fullstack"] as const,
    started: "Jan 2025",
    tags: ["React", "AG Grid", "Material UI", "Express", "TypeScript"],
    href: "https://github.com/Syed-Bilal-Haider-Engineer/Assignment-WerkStudent-AG-grid-fullstack-app",
  },
  {
    id: "expense-tracker",
    title: "Learning Expense Tracker",
    description:
      "Expense-tracking mini app with Vue 3, toast feedback, and Cypress coverage for the complete user flow.",
    categories: ["frontend"] as const,
    started: "Oct 2024",
    tags: ["Vue 3", "Cypress", "JavaScript", "Testing"],
    href: "https://github.com/Syed-Bilal-Haider-Engineer/Expense-Tracker",
  },
  {
    id: "zustand-cart",
    title: "Zustand Shopping Cart",
    description:
      "Learning project for predictable React shopping-cart state management with Zustand.",
    categories: ["frontend"] as const,
    started: "Aug 2024",
    tags: ["React", "Zustand", "JavaScript", "State management"],
    href: "https://github.com/Syed-Bilal-Haider-Engineer/Shopping-Cart",
    image: "/projects/zustand-cart.png",
  },
  {
    id: "graphql-apollo",
    title: "GraphQL Apollo Full Stack",
    description:
      "React and Apollo examples with GraphQL schemas, resolvers, and a server that proxies JSONPlaceholder data.",
    categories: ["fullstack"] as const,
    started: "Jan 2024",
    tags: ["React", "GraphQL", "Apollo", "Express", "Node.js"],
    href: "https://github.com/Syed-Bilal-Haider-Engineer/graphql-apollo-fullstack",
  },
  {
    id: "oauth-recaptcha",
    title: "OAuth2 + reCAPTCHA Example",
    description:
      "TypeScript example integrating Google OAuth2 authentication and reCAPTCHA verification.",
    categories: ["fullstack"] as const,
    started: "Apr 2023",
    tags: ["TypeScript", "Google OAuth2", "reCAPTCHA", "Authentication"],
    href: "https://github.com/Syed-Bilal-Haider-Engineer/Google-reCAPTCHA-And-Google-Oauth2-Example",
  },
  {
    id: "youtube-clone",
    title: "YouTube API Clone",
    description:
      "React interface that fetches videos from the YouTube Data API with Axios and renders reusable video components.",
    categories: ["frontend"] as const,
    started: "Apr 2023",
    tags: ["React", "YouTube API", "Axios", "JavaScript"],
    href: "https://github.com/Syed-Bilal-Haider-Engineer/Bilal-Youtube-Clone",
  },
  {
    id: "nft-marketplace",
    title: "NFT Marketplace",
    description:
      "Web3 marketplace work spanning the user interface, authentication, authorization, and NFT data persistence.",
    categories: ["fullstack"] as const,
    started: "Feb 2023",
    tags: ["React", "Web3.js", "Node.js", "Authentication", "NFT"],
    href: "https://github.com/Syed-Bilal-Haider-Engineer/NFT-Marketplace",
  },
  {
    id: "metacube",
    title: "MetaCube",
    description:
      "MERN and Web3 application combining Mapbox, canvas features, authentication, Stripe, and wallet connectivity.",
    categories: ["fullstack"] as const,
    started: "Feb 2023",
    tags: ["MERN", "Web3.js", "Mapbox", "Stripe", "Wallet"],
    href: "https://github.com/Syed-Bilal-Haider-Engineer/MetaCube",
  },
  {
    id: "react-query-booking",
    title: "React Query Booking App",
    description:
      "Hotel-booking project using React Query, Material UI, a Node.js backend, and Stripe payments.",
    categories: ["fullstack"] as const,
    started: "Feb 2023",
    tags: ["React Query", "Node.js", "Material UI", "Stripe"],
    href: "https://github.com/Syed-Bilal-Haider-Engineer/ReactQuery-MiniBook-App",
  },
  {
    id: "techna-presale",
    title: "Techna Web3 Presale",
    description:
      "Archived Web3 presale interface built with React and Web3.js for a token-sale workflow.",
    categories: ["frontend"] as const,
    started: "Feb 2023",
    tags: ["React", "Web3.js", "JavaScript", "Presale", "Archived"],
    href: "https://github.com/Syed-Bilal-Haider-Engineer/Techna-web3.O-Presale",
    image: "/projects/techna-presale.png",
  },
  {
    id: "php-news-cms",
    title: "News Blog in PHP",
    description:
      "Responsive news platform with separate user/admin panels, category search, relational data, and complete admin CRUD.",
    categories: ["fullstack"] as const,
    started: "Feb 2023",
    tags: ["PHP", "MySQL", "JavaScript", "CMS", "CRUD"],
    href: "https://github.com/Syed-Bilal-Haider-Engineer/CMS-News-Blog-PHP",
  },
  {
    id: "voice-hrms",
    title: "HR Management System",
    description:
      "Final-year human-resource management system with a React frontend, PHP APIs, and a MySQL database.",
    categories: ["fullstack"] as const,
    started: "Jul 2022",
    tags: ["React", "PHP", "MySQL", "REST API", "HRMS"],
    href: "https://github.com/Syed-Bilal-Haider-Engineer/FYP-Voice-Assisted-HRMS",
  },
  {
    id: "github-profile-finder",
    title: "GitHub Profile Finder",
    description:
      "Small React app that searches the GitHub API and presents public profile data.",
    categories: ["frontend"] as const,
    started: "Feb 2022",
    tags: ["React", "GitHub API", "JavaScript", "API integration"],
    href: "https://github.com/Syed-Bilal-Haider-Engineer/GithubProfileFinder",
  },
] as const;

export const educationMeta = [
  {
    id: "msc",
    logo: "https://autex.org/sites/default/files/portfolio-images/Members_Technische_Universitat_Chemnitz_900_675d.png",
    period: "2024 — Present",
    href: "https://www.tu-chemnitz.de/",
  },
  {
    id: "bsc",
    logo: "https://gcuf.edu.pk/wp-content/uploads/2024/12/logo-3.png",
    period: "2022",
    href: "https://gcuf.edu.pk/",
  },
] as const;

export const courseCardsMeta = [
  {
    id: "http-rest",
    href: "/course/http-rest",
    gradient: "linear-gradient(135deg, #0F766E, #2563EB 55%, #7C3AED)",
  },
  {
    id: "web-engineering",
    href: "/course/web-engineering",
    gradient: "linear-gradient(135deg, #4338CA, #7C3AED 55%, #DB2777)",
  },
  {
    id: "sse",
    href: "/course/sse",
    gradient: "linear-gradient(135deg, #0EA5E9, #22D3EE 55%, #4ADE80)",
  },
] as const;

export const hackathonMeta = [
  {
    id: "hackatum",
    logo: "/tum-logo.ico",
    period: "27–30 Nov 2026",
    orgHref: "https://hack.tum.de/",
    projectHref: "https://github.com/Mamous-03/peerquest-ai-on-campus",
    devpostHref: "https://devpost.com/software/flippeer",
  },
  {
    id: "tum",
    logo: "/tum-logo.ico",
    period: "06/2026",
    orgHref: "https://www.tum.de/",
    projectHref: "https://github.com/Syed-Bilal-Haider-Engineer/Fenners-LBEnergy",
  },
] as const;

export const openSourceMeta = [
  {
    id: "voiceybill",
    logo: "https://www.voiceybill.com/logo.png",
    period: "01.03.2026",
    allPrsHref:
      "https://github.com/voiceyBill/voiceyBill-web/pulls?q=is%3Apr+is%3Aclosed+Bilal",
    contributions: [
      {
        id: "pr-170",
        href: "https://github.com/voiceyBill/voiceyBill-web/pull/170",
        number: "#170",
      },
      {
        id: "pr-64",
        href: "https://github.com/voiceyBill/voiceyBill-web/pull/64",
        number: "#64",
      },
      {
        id: "pr-54",
        href: "https://github.com/voiceyBill/voiceyBill-web/pull/54",
        number: "#54",
      },
      {
        id: "pr-49-web",
        href: "https://github.com/voiceyBill/voiceyBill-web/pull/49",
        number: "#49",
      },
      {
        id: "pr-83",
        href: "https://github.com/voiceyBill/voiceyBill-server/pull/83",
        number: "#83",
      },
      {
        id: "pr-120",
        href: "https://github.com/voiceyBill/voiceyBill-server/pull/120",
        number: "#120",
      },
      {
        id: "pr-49-server",
        href: "https://github.com/voiceyBill/voiceyBill-server/pull/49",
        number: "#49",
      },
    ],
  },
] as const;

export const httpRestCourse = {
  slug: "http-rest",
  modules: [
    {
      id: "http",
      lessons: [
        "what-is-http",
        "request-response",
        "methods",
        "status-codes",
        "headers",
      ],
    },
    {
      id: "rest-arch",
      lessons: [
        "constraints",
        "resources",
        "uniform-interface",
        "stateless-cache",
      ],
    },
    {
      id: "rest-api",
      lessons: [
        "design",
        "status-errors",
        "versioning",
        "auth",
        "pagination",
      ],
    },
    {
      id: "practice",
      lessons: ["checklist", "notes"],
    },
  ],
} as const;
