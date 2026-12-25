import {
  Certification,
  Education,
  Experience,
  Profile,
  Project,
  SkillCategory,
} from "@/types/portfolio";

export const PROFILE_DATA: Profile = {
  name: "Prabhat Kanti Pandit",
  headline: "Senior Associate (Assistant Manager) | Full-Stack & AI Engineer",
  currentRole: "Senior Associate (Assistant Manager)",
  currentCompany: "PwC India",
  experienceYears: "7+ Years",
  location: "Kolkata, India",
  email: "prabhatece21@gmail.com",
  phone: "+91-9875626672",
  summary:
    "Senior Software Engineer & Assistant Manager with 7+ years of experience architecting scalable web, mobile, and AI-enabled applications. Specialized in React.js, Next.js, TypeScript, JavaScript, Node.js, Python (Django/FastAPI), React Native, and Flutter, with hands-on expertise in AI agent development (Obsidian AI), cloud-native deployments, and SOLID software architecture.",
  highlights: [
    "7+ years delivering enterprise-grade MERN, Next.js, Python, React Native, and Flutter solutions.",
    "Currently Senior Associate (Assistant Manager) at PwC India, contributing to AI Enablement & government digital transformation.",
    "Creator of Obsidian AI — an autonomous AI agent platform deployed on Vercel.",
    "Certified in Anthropic Claude and Google Cloud Platform (all certificate programs).",
    "Strong command of SOLID principles, Redux Toolkit, GraphQL, PostgreSQL, Docker, Kubernetes, and CI/CD.",
  ],
  languages: ["English", "Hindi", "Bengali"],
  socials: [
    {
      label: "GitHub",
      href: "https://github.com/gitcoder-23",
      platform: "github",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/prabhat-kanti-pandit-softwareengineer/",
      platform: "linkedin",
    },
    {
      label: "Obsidian AI",
      href: "https://obsidian-ai-1.vercel.app/",
      platform: "website",
    },
    {
      label: "Email",
      href: "mailto:prabhatece21@gmail.com",
      platform: "email",
    },
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "frontend",
    title: "Frontend & UI Architecture",
    description: "Type-safe, accessible, high-performance web interfaces",
    skills: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript (ES6+)",
      "Redux Toolkit",
      "Gatsby",
      "Tailwind CSS",
      "Material UI",
      "Ant Design",
      "HTML5 / CSS3 / SCSS",
    ],
  },
  {
    id: "backend",
    title: "Backend, APIs & Python",
    description: "Scalable microservices, RESTful & GraphQL APIs",
    skills: [
      "Node.js",
      "Express.js",
      "Python",
      "Django",
      "Django REST Framework",
      "FastAPI",
      "GraphQL",
      "RESTful APIs",
      "JWT / OAuth",
      "Strapi & Contentful CMS",
    ],
  },
  {
    id: "mobile",
    title: "Cross-Platform Mobile",
    description: "Production Android & iOS applications",
    skills: [
      "React Native",
      "Flutter",
      "Dart",
      "Expo",
      "Provider / Bloc / GetX",
      "Android Studio",
      "Xcode (iOS)",
    ],
  },
  {
    id: "ai-cloud",
    title: "AI Engineering, Cloud & DevOps",
    description: "LLM agents, cloud infrastructure, and automated delivery",
    skills: [
      "AI Agents (Obsidian AI)",
      "Claude / LLM Integration",
      "Google Cloud Platform (GCP)",
      "Docker",
      "Kubernetes",
      "GitHub CI / GitLab CI",
      "Vercel / Netlify / Heroku",
      "GitHub Copilot",
    ],
  },
  {
    id: "data-testing",
    title: "Databases, Testing & Agile",
    description: "Reliable persistence, automated testing, and team leadership",
    skills: [
      "PostgreSQL",
      "MySQL / MariaDB",
      "MongoDB",
      "Firebase",
      "Sequelize",
      "Jest & React Testing Library",
      "Enzyme",
      "JIRA / Agile / Scrum",
    ],
  },
];

export const EXPERIENCES: Experience[] = [
  {
    id: "pwc",
    role: "Senior Associate (Assistant Manager)",
    company: "PwC India",
    period: "July 2026 – Present",
    location: "Kolkata, India",
    isCurrent: true,
    summary:
      "Leading full-stack engineering and AI enablement initiatives for large-scale digital transformation programs.",
    highlights: [
      "Spearheading frontend and full-stack architecture for the TAMM – Open a Business Journey (Abu Dhabi Government) platform.",
      "Collaborating across AI Enablement and AD Locker workstreams to deliver intelligent automation and seamless digital workflows.",
      "Enforcing TypeScript best practices, Redux Toolkit state architecture, and SOLID design patterns across cross-functional teams.",
    ],
    technologies: [
      "React.js",
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "GitLab",
      "AI Enablement",
    ],
  },
  {
    id: "ltimindtree",
    role: "Specialist – Software Engineer",
    company: "LTIMindtree",
    period: "January 2025 – July 2026",
    location: "India",
    summary:
      "Architected and delivered enterprise analytics and promotional forecasting platforms for Procter & Gamble (P&G).",
    highlights: [
      "Built core modules for Centrum, DPI (Demand Planning Insights), and Customer Promo Forecaster.",
      "Designed interactive forecasting dashboards with Recharts, Material UI, and Tailwind CSS backed by Node.js and PostgreSQL.",
      "Owned timeline estimation, UI architecture, client communication, and production deployments.",
    ],
    technologies: [
      "React.js",
      "TypeScript",
      "Redux Toolkit",
      "Material UI",
      "Recharts",
      "Node.js",
      "PostgreSQL",
      "Jest & RTL",
    ],
  },
  {
    id: "capital-numbers",
    role: "Software Engineer",
    company: "Capital Numbers Infotech Pvt. Ltd.",
    period: "May 2021 – January 2025",
    location: "Kolkata, India",
    summary:
      "Delivered full-stack web and cross-platform mobile applications across energy, edtech, e-commerce, and healthcare domains.",
    highlights: [
      "Built MERN/PostgreSQL platforms including PowerOps, PowerViz, Wireless World Ecommerce, and Mentem by UNSW.",
      "Developed and shipped 5+ production mobile apps in React Native and Flutter (ShapeUp4Life, Ask Teddi, Happi, Mixa).",
      "Managed end-to-end delivery from Figma-to-code conversion to REST/GraphQL integration and App Store/Play Store releases.",
    ],
    technologies: [
      "React.js",
      "Next.js",
      "Gatsby",
      "React Native",
      "Flutter",
      "Node.js",
      "Python / Django",
      "PostgreSQL",
    ],
  },
  {
    id: "clixlogic",
    role: "Junior Developer",
    company: "Clixlogic",
    period: "March 2018 – August 2019",
    location: "India",
    summary:
      "Built foundational web applications, responsive UIs, and backend integrations.",
    highlights: [
      "Developed responsive web interfaces using HTML5, CSS3, JavaScript, and modern frontend frameworks.",
      "Integrated RESTful APIs and SQL databases while collaborating in Agile sprints.",
    ],
    technologies: ["JavaScript", "HTML5", "CSS3", "SQL", "REST APIs"],
  },
];

export const PROJECTS: Project[] = [
  {
    id: "obsidian-ai",
    name: "Obsidian AI",
    clientOrContext: "Personal AI Agent Initiative",
    category: "AI & Agents",
    timeline: "2026 – Present",
    status: "Live",
    role: "Creator & Lead AI Engineer",
    url: "https://obsidian-ai-1.vercel.app/",
    featured: true,
    shortDescription:
      "An intelligent, autonomous AI agent web application built with modern React.js architecture and deployed on Vercel.",
    documentation: {
      overview:
        "Obsidian AI is a custom-engineered AI agent designed to streamline complex reasoning, workflow automation, and interactive user assistance.",
      architecture:
        "Built on React.js with TypeScript, modular agent orchestration, streaming responses, and a responsive glassmorphic interface.",
      responsibilities: [
        "Designed the end-to-end agent architecture, prompt engineering, and state management.",
        "Implemented streaming AI interactions and clean, accessible UI/UX.",
        "Deployed and optimized production builds on Vercel.",
      ],
      impact:
        "Demonstrates practical application of LLM orchestration, Claude-inspired reasoning patterns, and production AI engineering.",
    },
    technologies: ["React.js", "TypeScript", "AI Agents", "LLM Integration", "Vercel"],
  },
  {
    id: "tamm-abu-dhabi",
    name: "TAMM – Open a Business Journey",
    clientOrContext: "PwC India | Abu Dhabi Government (UAE)",
    category: "Enterprise Web",
    timeline: "Oct 2026 – Dec 2026",
    status: "Live",
    role: "Senior Associate (Full-Stack)",
    featured: true,
    shortDescription:
      "Integrated digital government services platform in Abu Dhabi simplifying business establishment through intelligent automation and AI assistance.",
    documentation: {
      overview:
        "TAMM is Abu Dhabi's unified government services ecosystem. The Open a Business initiative modernizes licensing and business setup journeys.",
      architecture:
        "React.js + TypeScript frontend with Redux Toolkit state management, Node.js/Express.js REST APIs, PostgreSQL, and AI Enablement / AD Locker integrations.",
      responsibilities: [
        "Developed and enhanced business journey workflows and administrative interfaces.",
        "Collaborated across AI Enablement and AD Locker workstreams.",
        "Implemented predictable state management with Redux Toolkit and strict TypeScript.",
      ],
      impact:
        "Accelerated digital government service modernization and improved citizen/business onboarding efficiency.",
    },
    technologies: [
      "React.js",
      "TypeScript",
      "Redux Toolkit",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "GitLab",
    ],
  },
  {
    id: "pg-centrum",
    name: "Centrum & Customer Promo Forecaster",
    clientOrContext: "LTIMindtree | Procter & Gamble (P&G)",
    category: "Enterprise Web",
    timeline: "Feb 2025 – Jul 2026",
    status: "Completed",
    role: "Specialist – Software Engineer",
    featured: true,
    shortDescription:
      "Predictive analytics and promotional planning platform for Procter & Gamble to optimize retail ROI.",
    documentation: {
      overview:
        "Internal enterprise web application enabling P&G teams to forecast promotion performance and manage retail channel configurations.",
      architecture:
        "React.js, TypeScript, Redux Toolkit, Material UI & Tailwind CSS frontend; Node.js, Express.js, and PostgreSQL backend; tested with Jest & RTL.",
      responsibilities: [
        "Built admin panel modules for user management, promotional configurations, and forecast settings.",
        "Designed RESTful APIs in Node.js/Express.js and integrated real-time forecasting data.",
        "Optimized rendering performance via memoization and clean Redux Toolkit slices.",
      ],
      impact:
        "Enabled data-driven promotional planning and improved ROI visibility across retail channels.",
    },
    technologies: [
      "React.js",
      "TypeScript",
      "Redux Toolkit",
      "Material UI",
      "Node.js",
      "PostgreSQL",
      "Jest",
    ],
  },
  {
    id: "pg-dpi",
    name: "DPI (Demand Planning Insights)",
    clientOrContext: "LTIMindtree | Procter & Gamble (P&G)",
    category: "Enterprise Web",
    timeline: "Aug 2025 – Nov 2025",
    status: "Completed",
    role: "Specialist – Software Engineer",
    shortDescription:
      "Interactive demand forecasting and analytics dashboard for P&G supply chain and planning teams.",
    documentation: {
      overview:
        "Analytics platform allowing business users to visualize demand trends, drill down into tabular records, and monitor forecast accuracy.",
      architecture:
        "React.js, TypeScript, Redux Toolkit, Recharts, Material UI, Node.js, and PostgreSQL.",
      responsibilities: [
        "Built interactive forecasting charts and trend monitoring modules using Recharts.",
        "Implemented advanced filtering, sorting, and drill-down capabilities in data tables.",
        "Created Node.js REST APIs for real-time analytics data.",
      ],
      impact:
        "Streamlined demand trend analysis and executive reporting for P&G planners.",
    },
    technologies: [
      "React.js",
      "TypeScript",
      "Recharts",
      "Redux Toolkit",
      "Material UI",
      "Node.js",
      "PostgreSQL",
    ],
  },
  {
    id: "powerops-powerviz",
    name: "PowerOps & PowerViz",
    clientOrContext: "Capital Numbers | Energy Analytics",
    category: "Enterprise Web",
    timeline: "Mar 2024 – Aug 2025",
    status: "Completed",
    role: "MERN Stack Developer",
    url: "https://powerops.app/",
    shortDescription:
      "Real-time energy management and data visualization platforms with predictive analytics and automated controls.",
    documentation: {
      overview:
        "Dual enterprise platforms transforming complex energy consumption data into actionable dashboards, charts, and cost-saving controls.",
      architecture:
        "React.js, TypeScript, Redux Toolkit, SCSS frontend paired with Node.js REST APIs and optimized PostgreSQL queries.",
      responsibilities: [
        "Developed both Admin and User portals with interactive energy consumption dashboards.",
        "Designed and optimized PostgreSQL queries for high-volume time-series analytics.",
        "Built RESTful APIs in Node.js for real-time monitoring and system integration.",
      ],
      impact:
        "Helped organizations track energy inefficiencies and make data-driven sustainability decisions.",
    },
    technologies: [
      "React.js",
      "TypeScript",
      "Redux Toolkit",
      "Node.js",
      "PostgreSQL",
      "SCSS",
    ],
  },
  {
    id: "kduco-web",
    name: "Kduco Web | School Management System",
    clientOrContext: "Full-Stack Python & React",
    category: "Enterprise Web",
    timeline: "Jan 2023 – Jun 2023",
    status: "Completed",
    role: "Full-Stack Developer (Python + React)",
    shortDescription:
      "Comprehensive school administration, attendance tracking, and academic operations platform.",
    documentation: {
      overview:
        "End-to-end web platform streamlining student, teacher, attendance, and academic record management.",
      architecture:
        "Python, Django, Django REST Framework, and FastAPI backend with PostgreSQL; React.js & TypeScript frontend.",
      responsibilities: [
        "Built scalable backend services and RESTful APIs using Django, DRF, and FastAPI.",
        "Implemented full CRUD workflows for students, teachers, and attendance.",
        "Managed PostgreSQL schema and optimized API response times.",
      ],
      impact:
        "Digitized core school administration workflows with high reliability.",
    },
    technologies: [
      "Python",
      "Django",
      "FastAPI",
      "React.js",
      "TypeScript",
      "PostgreSQL",
    ],
  },
  {
    id: "wireless-world-mentem",
    name: "Wireless World & Mentem by UNSW",
    clientOrContext: "Capital Numbers | E-Commerce & EdTech",
    category: "Enterprise Web",
    timeline: "Dec 2023 – Mar 2024",
    status: "Completed",
    role: "Frontend / Next.js Developer",
    url: "https://www.mentem.co/",
    shortDescription:
      "SEO-optimized Next.js e-commerce platform and Gatsby/Contentful workforce reskilling platform for UNSW.",
    documentation: {
      overview:
        "High-performance web applications leveraging SSR/SSG, headless CMS (Strapi & Contentful), and GraphQL.",
      architecture:
        "Next.js + Redux Toolkit + Strapi + GraphQL (Wireless World); Gatsby + Contentful + GraphQL (Mentem by UNSW).",
      responsibilities: [
        "Built product listing, search, filtering, cart, and checkout flows in Next.js.",
        "Integrated Contentful CMS and GraphQL queries for dynamic content in Gatsby.",
        "Optimized Core Web Vitals, SEO, and page load speeds.",
      ],
      impact:
        "Delivered fast, SEO-friendly digital storefronts and learning portals.",
    },
    technologies: [
      "Next.js",
      "Gatsby",
      "GraphQL",
      "Redux Toolkit",
      "Strapi",
      "Contentful",
    ],
  },
  {
    id: "ask-teddi",
    name: "Ask Teddi",
    clientOrContext: "Solutions4Health | AI Parenting Support",
    category: "Mobile Apps",
    timeline: "2022 – 2023",
    status: "Completed",
    role: "Mobile Application Developer",
    url: "https://play.google.com/store/apps/details?id=com.AskTeddi.Solutions4Health",
    shortDescription:
      "Early years (0–5) AI robo-support mobile app built with evidence-based data, health visitor insights, and conversational AI.",
    documentation: {
      overview:
        "Teddi is an early-years (0–5) robo-support application empowering parents with evidence-based advice, trusted resources, and AI-driven conversational support.",
      architecture:
        "React Native + Redux Toolkit + TypeScript for cross-platform Android & iOS.",
      responsibilities: [
        "Set up the React Native project from scratch and converted Figma designs into native UI.",
        "Implemented Redux Toolkit state management and conversational AI chat flows.",
        "Managed Android & iOS builds and Google Play Store deployment.",
      ],
      impact:
        "Delivered 24/7 AI-assisted parenting guidance to families across Android and iOS.",
    },
    technologies: [
      "React Native",
      "TypeScript",
      "Redux Toolkit",
      "AI Chat",
      "Android & iOS",
    ],
  },
  {
    id: "shapeup4life",
    name: "ShapeUp4Life",
    clientOrContext: "Solutions4Health | Health Management",
    category: "Mobile Apps",
    timeline: "2021 – 2022",
    status: "Completed",
    role: "Mobile Application Developer",
    url: "https://play.google.com/store/apps/details?id=com.shapeup4life.solutions4health",
    shortDescription:
      "12-week health & weight management mobile app featuring weekly video coaching, craving support, and nutrition tracking.",
    documentation: {
      overview:
        "ShapeUp4Life helps users improve health and wellbeing through a structured 12-week lifestyle program with weekly videos and food label education.",
      architecture:
        "React Native + Redux Toolkit + TypeScript for Android & iOS.",
      responsibilities: [
        "Architected the mobile app from scratch from Figma specifications.",
        "Built video playback, progress tracking, and Redux Toolkit state management.",
        "Published and maintained production releases on Android & iOS.",
      ],
      impact:
        "Helped users build sustainable lifestyle habits and achieve measurable weight-loss goals.",
    },
    technologies: [
      "React Native",
      "TypeScript",
      "Redux Toolkit",
      "Android & iOS",
    ],
  },
  {
    id: "happi-wellbeing",
    name: "Happi: Your Wellbeing Guide",
    clientOrContext: "Solutions4Health | Mental Wellbeing",
    category: "Mobile Apps",
    timeline: "2021 – 2022",
    status: "Completed",
    role: "Mobile Application Developer",
    url: "https://play.google.com/store/apps/details?id=com.happi.solutions4health",
    shortDescription:
      "Flutter-based wellbeing mobile app combining science, philosophy, and art to help users manage stress and build healthy habits.",
    documentation: {
      overview:
        "Happi guides users to get active, eat healthier, and manage stress through curated wellbeing programs.",
      architecture: "Flutter + Dart + Provider state management for Android & iOS.",
      responsibilities: [
        "Set up the Flutter project from scratch and translated Figma designs into responsive widgets.",
        "Implemented Provider state management and API integrations.",
        "Delivered cross-platform builds for Android and iOS.",
      ],
      impact:
        "Provided an engaging, accessible mental wellbeing companion on Google Play and App Store.",
    },
    technologies: ["Flutter", "Dart", "Provider", "Android & iOS"],
  },
  {
    id: "mixa-haircare",
    name: "Mixa",
    clientOrContext: "Personal Care | Hair Routine Planner",
    category: "Mobile Apps",
    timeline: "2021 – 2022",
    status: "Completed",
    role: "Mobile Application Developer",
    shortDescription:
      "Specialized Flutter application for planning hair care routines, treatment reminders, and device calendar sync.",
    documentation: {
      overview:
        "Mixa offers personalized hair care recommendations, scheduling tools, treatment reminders, and a library of care tips tailored to diverse hair types.",
      architecture: "Flutter + Dart + BLoC pattern with device calendar integration.",
      responsibilities: [
        "Built the Flutter application from scratch using the BLoC pattern.",
        "Integrated device calendars for scheduled hair care reminders.",
        "Converted Figma designs into smooth, responsive Android & iOS screens.",
      ],
      impact:
        "Enabled users to consistently track and maintain personalized hair care routines.",
    },
    technologies: ["Flutter", "Dart", "BLoC Pattern", "Android & iOS"],
  },
  {
    id: "kduco-mobile",
    name: "Kduco Mobile App",
    clientOrContext: "Kduco | School Management Mobile",
    category: "Mobile Apps",
    timeline: "Jan 2023 – Jun 2023",
    status: "Completed",
    role: "Mobile Application Developer (Flutter)",
    shortDescription:
      "Cross-platform Flutter mobile application for Kduco enabling students, teachers, and parents to track attendance, academics, and school operations.",
    documentation: {
      overview:
        "Companion mobile application to the Kduco School Management System, bringing real-time attendance, academic records, and school notifications to mobile.",
      architecture:
        "Flutter + Dart mobile client integrated with Python (Django / FastAPI) RESTful APIs and PostgreSQL.",
      responsibilities: [
        "Built the cross-platform mobile application from scratch using Flutter and Dart.",
        "Integrated Django & FastAPI REST endpoints for student, teacher, and attendance workflows.",
        "Delivered responsive UI components for Android & iOS.",
      ],
      impact:
        "Extended Kduco school management capabilities to mobile devices for seamless on-the-go access.",
    },
    technologies: ["Flutter", "Dart", "REST APIs", "Django / FastAPI", "Android & iOS"],
  },
  {
    id: "kaplan-business-challenge",
    name: "Kaplan Business Challenge",
    clientOrContext: "Kaplan | Business & Finance Simulation",
    category: "Enterprise Web",
    timeline: "2022 – 2023",
    status: "Completed",
    role: "Frontend Developer",
    url: "https://kaplan.com/",
    shortDescription:
      "Interactive strategic training workshop platform in a real-life simulation format to improve employees' business and finance skills.",
    documentation: {
      overview:
        "The Kaplan Business Challenge is an interactive corporate training platform enabling employees to sharpen business and finance skills through real-life simulation workshops.",
      architecture:
        "React.js + TypeScript + Redux Toolkit frontend with modular admin and participant simulation interfaces.",
      responsibilities: [
        "Developed admin and user-side functionality for interactive business simulation workflows.",
        "Implemented API integration, reusable component design, and ongoing maintenance.",
        "Handled direct client communication for requirement alignment and delivery.",
      ],
      impact:
        "Delivered an engaging, real-life strategic simulation experience for enterprise finance and business training.",
    },
    technologies: ["React.js", "Redux Toolkit", "TypeScript"],
  },
  {
    id: "jhatpat-rider",
    name: "Jhatpat Rider",
    clientOrContext: "Jhatpat | Ride-Booking Mobile App",
    category: "Mobile Apps",
    timeline: "2023 – 2024",
    status: "Completed",
    role: "Mobile Application Developer (React Native)",
    shortDescription:
      "On-demand ride-booking mobile app for passengers featuring real-time location tracking, fare estimation, and seamless trip management.",
    documentation: {
      overview:
        "Jhatpat Rider enables passengers to book rides quickly, track drivers in real time, and manage trips on Android and iOS.",
      architecture:
        "React Native + TypeScript cross-platform mobile client with real-time maps, geolocation, and REST/WebSocket ride-matching APIs.",
      responsibilities: [
        "Built the passenger ride-booking flow, live map tracking, and trip history UI in React Native & TypeScript.",
        "Integrated real-time location updates, fare calculation, and booking state management.",
        "Optimized performance for smooth Android and iOS experiences.",
      ],
      impact:
        "Delivered a fast, reliable rider experience for on-demand urban mobility.",
    },
    technologies: ["React Native", "TypeScript", "Maps & Geolocation", "Android & iOS"],
  },
  {
    id: "jhatpat-driver",
    name: "Jhatpat Driver",
    clientOrContext: "Jhatpat | Driver Partner Mobile App",
    category: "Mobile Apps",
    timeline: "2023 – 2024",
    status: "Completed",
    role: "Mobile Application Developer (React Native)",
    shortDescription:
      "Dedicated driver partner mobile app for accepting ride requests, navigating routes, and tracking daily earnings in real time.",
    documentation: {
      overview:
        "Jhatpat Driver empowers driver partners with instant ride request alerts, turn-by-turn navigation integration, and earnings dashboards.",
      architecture:
        "React Native + TypeScript mobile application with background location tracking and real-time dispatch synchronization.",
      responsibilities: [
        "Developed driver onboarding, ride acceptance/rejection workflows, and live trip status updates.",
        "Implemented real-time GPS broadcasting and earnings summary views in React Native & TypeScript.",
        "Ensured reliable cross-platform behavior across Android and iOS devices.",
      ],
      impact:
        "Streamlined driver dispatch, navigation, and earnings transparency.",
    },
    technologies: ["React Native", "TypeScript", "Real-Time GPS", "Android & iOS"],
  },
];

export const CERTIFICATIONS: Certification[] = [
  {
    id: "claude-cert",
    title: "Claude AI Certificate",
    issuer: "Anthropic",
    category: "AI & Agents",
    description:
      "Completed Anthropic Claude certification covering prompt engineering, tool use, and building reliable AI agent workflows.",
    badgeText: "AI Certified",
  },
  {
    id: "gcp-all",
    title: "Google Cloud All Certificate Programs",
    issuer: "Google Cloud",
    category: "Cloud & DevOps",
    description:
      "Completed all Google Cloud certificate programs spanning cloud architecture, Kubernetes, data engineering, and generative AI.",
    badgeText: "GCP Certified",
  },
];

export const EDUCATION: Education[] = [
  {
    id: "btech",
    degree: "B.Tech in Electronics & Communication Engineering",
    institution: "Institute of Engineering and Management (IEM)",
    location: "Sector V, Salt Lake, Kolkata",
    period: "2014 – 2017",
    score: "CGPA: 8.20",
  },
  {
    id: "diploma",
    degree: "Diploma in Electronics & Telecommunication",
    institution: "JLD College of Engineering and Management",
    location: "Kolkata",
    period: "2011 – 2014",
    score: "86.1%",
  },
];
