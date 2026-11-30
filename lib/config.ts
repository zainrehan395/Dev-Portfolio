// lib/config.ts — single source of truth for Zain-ul-Abideen's portfolio

export const SITE_CONFIG = {
  name: "Zain-ul-Abideen",
  shortName: "Zain",
  title: "Zain-ul-Abideen · Full Stack Software Engineer",
  description:
    "Full Stack Software Engineer with 3+ years of experience building scalable, production-grade web and mobile applications with React, Next.js, React Native, Node.js, TypeScript, and AWS. Delivered SaaS, messaging, logistics, and marketplace platforms for clients in the United States and the Middle East.",
  url: "https://dev-portfolio-zain.vercel.app",
  email: "zainrehan395@gmail.com",
  phone: "+92 317 4497273",
  location: "Lahore, Pakistan",
  resumePath: "/Zain-ul-Abideen_Resume.pdf",
  socials: {
    linkedin: "https://www.linkedin.com/in/zain-rehan/",
    github: "https://github.com/zainrehan395",
  },
  accent: "var(--color-brand)",
  marqueeText: "FULL STACK ENGINEER // REACT // NEXT.JS // REACT NATIVE // NODE // AWS // ",
} as const;

export const EXPERIENCE_DATA = [
  {
    role: "Software Engineer",
    company: "12th Spring LLC",
    location: "Full-time",
    period: "Jul 2024 - Present",
    techStack: [
      "React",
      "Next.js",
      "Nuxt.js",
      "TypeScript",
      "Node.js",
      "NestJS",
      "Python",
      "AWS",
      "GraphQL",
      "CI/CD",
    ],
    highlights: [
      "Design and deliver scalable full-stack applications with React.js, Next.js, Nuxt.js, Node.js, and NestJS, including RESTful and GraphQL APIs for production clients.",
      "Implement SSR and SSG in Next.js and Nuxt.js to improve page performance, SEO, and user experience.",
      "Develop backend services in Node.js, NestJS, and Python covering API development, business logic, and database query optimization.",
      "Architect and deploy AWS cloud solutions (S3, Lambda, CloudFront) for high availability and distributed workloads.",
      "Maintain CI/CD pipelines with GitHub Actions and AWS pipelines, reducing deployment time and improving release consistency.",
      "Use Claude Code, Cursor, and Google Stitch for prototyping, code generation, refactoring, testing, and documentation, with manual review to keep quality high.",
      "Worked with Ultra Mobile, a US telecom client in Costa Mesa, CA, in Agile sprints with global teams, and reduced post-deployment defects by about 20% through code reviews and structured testing.",
      "Conduct code reviews, enforce clean architecture, and mentor junior developers on code quality and security.",
    ],
    metrics: [
      { value: "3+", label: "Years shipping" },
      { value: "Full", label: "Stack delivery" },
      { value: "AWS", label: "Cloud delivery" },
    ],
  },
  {
    role: "Associate Software Engineer",
    company: "12th Spring LLC",
    location: "Full-time",
    period: "Jun 2023 - Jun 2024",
    techStack: ["React", "TypeScript", "REST APIs", "Redux", "Zustand", "Agile"],
    highlights: [
      "Developed and maintained React.js applications with reusable components, responsive UIs, and REST API integrations.",
      "Debugged and optimized frontend performance, improving load times and reducing rendering issues.",
      "Managed complex data flows with Redux, Zustand, and Context API.",
      "Collaborated with design and QA teams in Agile/Scrum through sprint planning, daily stand-ups, and code reviews.",
    ],
  },
  {
    role: "Angular Developer Intern",
    company: "Intelicode",
    location: "Internship",
    period: "Mar 2023 - Jun 2023",
    techStack: ["Angular", "TypeScript", "Git", "SDLC"],
    highlights: [
      "Developed features and UI enhancements for Angular web applications.",
      "Built responsive, reusable components in TypeScript.",
      "Debugged, tested, and optimized application performance alongside senior developers.",
    ],
  },
];

// Case studies for real client projects. Copy and highlights are grounded in the resume.
export const PROJECTS = [
  {
    id: "01",
    title: "YaysApp",
    tagline: "MESSAGING & CALLING · FREELANCE",
    role: "Full Stack Engineer (Freelance)",
    company: "Indexx",
    period: "Freelance",
    hook: "Real-time messaging and calling hub: React Native iOS/Android apps and a React/Vite PWA on a shared Node.js API, with Socket.IO chat, WebRTC calls, an AI assistant, and rewards.",
    problem:
      "Indexx needed a cross-platform messaging product with real-time chat, voice and video calling, AI features, and rewards, built on top of its existing backend.",
    desc: "Delivered a cross-platform messaging app (React Native iOS/Android + React/Vite PWA) on a shared Node.js/Express/TypeScript API, extending the existing Indexx backend with chat, calling, AI, and rewards modules. Engineered real-time 1:1 and group chat with Socket.IO and a Redis adapter for multi-node fan-out, optimistic sends with client-ID reconciliation, and S3 presigned media uploads. Built WebRTC voice/video calling with server-authoritative signaling, multi-device ringing, and Twilio TURN/STUN ICE, keeping all media peer-to-peer. Designed an AI assistant with failover across five LLM providers and consent, quota, and cost controls, plus an idempotent rewards ledger with daily caps and referrals.",
    outcome:
      "YaysApp shipped on iOS, Android, and the web with real-time chat, peer-to-peer calling, Communities, push notifications, and a CI pipeline with end-to-end WebRTC and accessibility tests.",
    highlights: [
      "Delivered a cross-platform messaging app (React Native iOS/Android + React/Vite PWA) on a shared Node.js/Express/TypeScript API, extending the existing Indexx backend with chat, calling, AI, and rewards modules.",
      "Engineered real-time 1:1 and group chat with Socket.IO and a Redis adapter for multi-node fan-out, optimistic sends with client-ID reconciliation, and S3 presigned media uploads.",
      "Built WebRTC voice/video calling with server-authoritative signaling, multi-device ringing, and Twilio TURN/STUN ICE, keeping all media peer-to-peer.",
      "Designed an AI assistant with failover across five LLM providers and consent, quota, and cost controls, plus an idempotent rewards ledger with daily caps and referrals.",
      "Shipped Communities (roles, moderation, polls, events), FCM and Web Push notifications, and a PWA web client with XSS-safe rendering and route-level code splitting.",
      "Set up web CI with TypeScript checks, Vitest, Playwright e2e (including real WebRTC video decode and axe accessibility), and bundle-size budgets.",
    ],
    tech: [
      "React Native",
      "React",
      "Vite",
      "Node.js",
      "Express",
      "MongoDB",
      "Redis",
      "Socket.IO",
      "WebRTC",
      "Twilio",
      "Firebase",
      "AWS S3",
    ],
    link: "",
    accent: "var(--color-brand)",
    diagram: {
      kind: "fanout" as const,
      caption: "chat · call · notify",
      source: { label: "NODE API" },
      agents: [{ label: "SOCKET.IO" }, { label: "WEBRTC" }, { label: "AI" }],
      sink: { label: "MONGO + REDIS" },
      out: { label: "iOS · ANDROID · PWA" },
    },
  },
  {
    id: "02",
    title: "CPI Business",
    tagline: "MARKETING SITE · 12TH SPRING",
    role: "Software Engineer",
    company: "12th Spring LLC",
    period: "Jul 2024 - Present",
    hook: "SEO-optimized marketing website for CPI Business: Nuxt 3 SSR with immersive scroll-driven interfaces powered by GSAP, Lenis, Lottie, and Three.js/GLSL.",
    problem:
      "CPI Business needed a performant, SEO-ready marketing presence with immersive motion and structured content across portfolio, blog, team, careers, and services pages.",
    desc: "Delivered an SEO-optimized marketing website using Nuxt 3 SSR with metadata, sitemap, robots configuration, and Google Analytics. Built immersive scroll-driven interfaces using GSAP, Lenis, Lottie, and Three.js/GLSL. Developed portfolio, blog, team, careers, and services pages using structured JSON content and dynamic slug-based routing. Implemented image preloading, branded loading states, and responsive layouts, and deployed to production on EC2 with PM2.",
    outcome:
      "CPI Business shipped a production marketing site with strong SEO foundations, immersive scroll experiences, and reliable EC2/PM2 deployment.",
    highlights: [
      "Delivered an SEO-optimized marketing website using Nuxt 3 SSR with metadata, sitemap, robots configuration, and Google Analytics.",
      "Built immersive scroll-driven interfaces using GSAP, Lenis, Lottie, and Three.js/GLSL.",
      "Developed portfolio, blog, team, careers, and services pages using structured JSON content and dynamic slug-based routing.",
      "Implemented image preloading, branded loading states, and responsive layouts.",
      "Deployed to production on AWS EC2 with PM2.",
    ],
    tech: [
      "Nuxt 3",
      "GSAP",
      "Three.js",
      "GLSL",
      "Lottie",
      "Lenis",
      "AWS EC2",
      "PM2",
    ],
    link: "",
    accent: "var(--color-brand)",
    diagram: {
      kind: "pipeline" as const,
      caption: "scroll · render · ship",
      nodes: [
        { label: "NUXT 3", sub: "SSR" },
        { label: "GSAP", sub: "Scroll" },
        { label: "THREE.JS", sub: "GLSL" },
        { label: "LENIS", sub: "Motion" },
        { label: "EC2", sub: "PM2" },
      ],
    },
  },
  {
    id: "03",
    title: "Lottae",
    tagline: "MULTI-TENANT PM · 12TH SPRING",
    role: "Software Engineer",
    company: "12th Spring LLC",
    period: "Jul 2024 - Present",
    hook: "Multi-tenant project management platform: pnpm/Turborepo monorepo with Next.js, tRPC, and Prisma — projects, sprints, Kanban, RBAC, and Slack collaboration.",
    problem:
      "Lottae needed a maintainable multi-tenant work-management platform with typed APIs, shared packages, role-based access, and collaboration features across tenants.",
    desc: "Architected a pnpm/Turborepo monorepo using Next.js, tRPC, and Prisma with shared packages for authentication, API services, validation, and database access. Developed core work-management features including projects, epics, user stories, tasks, sprints, and Kanban boards. Implemented role-based access control (RBAC) and route-level authorization so users and tenants access only permitted screens and actions. Delivered collaboration features including comments, notifications, issue history, time tracking, custom forms and fields, and Slack integration. Strengthened typed API contracts, shared validation, and database seeding to improve maintainability and reduce integration issues.",
    outcome:
      "Lottae shipped as a typed multi-tenant PM platform with shared monorepo packages, RBAC, Kanban workflows, and Slack-backed collaboration.",
    highlights: [
      "Architected a pnpm/Turborepo monorepo using Next.js, tRPC, and Prisma with shared packages for authentication, API services, validation, and database access.",
      "Developed core work-management features including projects, epics, user stories, tasks, sprints, and Kanban boards.",
      "Implemented role-based access control (RBAC) and route-level authorization so users and tenants access only permitted screens and actions.",
      "Delivered collaboration features including comments, notifications, issue history, time tracking, custom forms and fields, and Slack integration.",
      "Strengthened typed API contracts, shared validation, and database seeding to improve maintainability and reduce integration issues.",
    ],
    tech: [
      "Next.js",
      "TypeScript",
      "tRPC",
      "Prisma",
      "pnpm",
      "Turborepo",
      "Slack API",
    ],
    link: "",
    accent: "var(--color-brand)",
    diagram: {
      kind: "stack" as const,
      caption: "monorepo · typed APIs · ship",
      nodes: [
        { label: "NEXT.JS", sub: "UI" },
        { label: "tRPC", sub: "Typed API" },
        { label: "PRISMA", sub: "DB" },
        { label: "TURBOREPO", sub: "pnpm" },
      ],
    },
  },
  {
    id: "04",
    title: "AAA CAR",
    tagline: "BACKEND PLATFORM · 12TH SPRING",
    role: "Associate Software Engineer → Software Engineer",
    company: "12th Spring LLC",
    period: "Jun 2023 - Present",
    hook: "Node.js/Express backend for AAA CAR: ~120 APIs, booking workflows, HyperPay and Stripe payments, and JWT-secured mobile checkout for iOS and Android.",
    problem:
      "AAA CAR needed a reliable multi-role backend for customers, operators, vendors, and admins — covering bookings, payments, wallets, corporate clients, and native mobile checkout.",
    desc: "Built and extended a Node.js/Express backend with Sequelize and MySQL powering approximately 120 API endpoints for customers, operators, vendors, and admins. Developed booking workflows including slot selection, package purchase and redemption, cancellations, and booking status email notifications. Integrated HyperPay (including Mada) and Stripe checkout and webhooks for packages, wallets, and transaction tracking. Built JWT-secured APIs and native checkout support for iOS and Android customer and operator applications. Implemented corporate client upgrades with OTP verification, discounts, commissions, advertisements, S3 media handling, and dual EJS back-office panels.",
    outcome:
      "AAA CAR shipped a production backend covering bookings, dual payment rails, mobile JWT APIs, corporate upgrades, and dual EJS admin panels on AWS S3-backed media.",
    highlights: [
      "Built and extended a Node.js/Express backend with Sequelize and MySQL powering approximately 120 API endpoints for customers, operators, vendors, and admins.",
      "Developed booking workflows including slot selection, package purchase and redemption, cancellations, and booking status email notifications.",
      "Integrated HyperPay (including Mada) and Stripe checkout and webhooks for packages, wallets, and transaction tracking.",
      "Built JWT-secured APIs and native checkout support for iOS and Android customer and operator applications.",
      "Implemented corporate client upgrades with OTP verification, discounts, commissions, advertisements, S3 media handling, and dual EJS back-office panels.",
    ],
    tech: [
      "Node.js",
      "Express.js",
      "Sequelize",
      "MySQL",
      "Stripe",
      "HyperPay",
      "AWS S3",
      "JWT",
      "EJS",
    ],
    link: "",
    accent: "var(--color-brand)",
    diagram: {
      kind: "fanout" as const,
      caption: "book · pay · notify",
      source: { label: "EXPRESS API" },
      agents: [{ label: "BOOKINGS" }, { label: "PAYMENTS" }, { label: "MOBILE" }],
      sink: { label: "MYSQL" },
      out: { label: "EJS ADMIN" },
    },
  },
  {
    id: "05",
    title: "Shahen Express",
    tagline: "LOGISTICS MARKETPLACE · MIDDLE EAST",
    role: "Software Engineer",
    company: "12th Spring LLC",
    period: "Jul 2024 - Present",
    hook: "Logistics marketplace for the Middle East: Laravel + Angular platform with order booking, trip tracking, WASL/Bayan compliance, and AWS-hosted delivery.",
    problem:
      "Shahen Express needed freight workflows across admin, requester, and provider roles — with Saudi compliance integrations, live tracking, and reliable AWS staging/production releases.",
    desc: "Developed features across a Laravel backend with Passport API authentication and an Angular web platform supporting admin, requester, and provider workflows. Implemented order booking, offers, provider assignment, trip tracking, and invoicing workflows for freight operations. Contributed to WASL and Bayan government integrations for vehicle and driver registration, freight trips, and waybills to meet Saudi logistics compliance. Supported Google Maps location workflows, Firebase messaging, payment status handling, and operational dashboards with data export. Maintained AWS staging and production environments (S3, CloudFront, EC2) and authored deployment documentation for reliable releases.",
    outcome:
      "Shahen Express shipped freight operations with Passport-secured APIs, compliance-ready WASL/Bayan flows, and documented AWS staging and production releases.",
    highlights: [
      "Developed features across a Laravel backend with Passport API authentication and an Angular web platform supporting admin, requester, and provider workflows.",
      "Implemented order booking, offers, provider assignment, trip tracking, and invoicing workflows for freight operations.",
      "Contributed to WASL and Bayan government integrations for vehicle and driver registration, freight trips, and waybills to meet Saudi logistics compliance.",
      "Supported Google Maps location workflows, Firebase messaging, payment status handling, and operational dashboards with data export.",
      "Maintained AWS staging and production environments (S3, CloudFront, EC2) and authored deployment documentation for reliable releases.",
    ],
    tech: [
      "Laravel",
      "Angular",
      "AWS S3",
      "CloudFront",
      "EC2",
      "Firebase",
      "Google Maps API",
    ],
    link: "",
    accent: "var(--color-brand)",
    diagram: {
      kind: "secure" as const,
      caption: "S3 · CloudFront · EC2",
      left: { label: "SHAHEN APP", sub: "Angular" },
      right: { label: "USERS", sub: "CloudFront" },
      tunnel: "Laravel + Passport",
    },
  },
];

export const SKILLS = [
  {
    category: "Languages",
    items: ["JavaScript (ES6+)", "TypeScript", "Python", "PHP", "SQL", "HTML5", "CSS3"],
  },
  {
    category: "Frontend",
    items: ["React", "Next.js", "React Native", "Nuxt.js", "Angular", "Redux", "Zustand", "Tailwind CSS", "GSAP", "Three.js"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express", "NestJS", "Laravel", "tRPC", "Socket.IO", "WebRTC", "REST", "GraphQL", "Prisma", "Sequelize"],
  },
  {
    category: "Databases",
    items: ["MySQL", "MongoDB", "Redis"],
  },
  {
    category: "Cloud & DevOps",
    items: ["AWS (S3, Lambda, CloudFront, EC2)", "Docker", "GitHub Actions", "CircleCI", "Vercel", "PM2"],
  },
  {
    category: "Integrations",
    items: ["Stripe", "HyperPay", "Firebase (FCM)", "Twilio", "Web Push", "Google Maps API", "Slack API"],
  },
  {
    category: "Tools & Testing",
    items: ["Git", "Azure DevOps", "Jira", "pnpm", "Turborepo", "Playwright", "Vitest", "Jest", "Agile/Scrum"],
  },
  {
    category: "AI Tools",
    items: ["Claude", "Claude Code", "Cursor", "Google Stitch", "Prompt Engineering"],
  },
];

export const EDUCATION = [
  {
    degree: "Bachelor of Computer Science",
    institution: "The University of Lahore",
    period: "2019 - 2023",
    note: "Bachelor's degree",
  },
  {
    degree: "Intermediate of Computer Science (ICS)",
    institution: "Kips College, Lahore",
    period: "2016 - 2018",
    note: "Intermediate",
  },
  {
    degree: "Matriculation",
    institution: "The Educators",
    period: "2014 - 2016",
    note: "Secondary",
  },
];

export const HERO_PANELS = {
  panel1: {
    tag: "STACK",
    meta: "WHAT I BUILD WITH",
    title: "FULL STACK ENGINEER",
    desc: "TypeScript, React, Next.js, React Native, and Node.js apps with a bias for performance, clean code, and ownership.",
    stack: [
      "TypeScript",
      "React",
      "Next.js",
      "React Native",
      "Node.js",
      "NestJS",
      "AWS",
      "WebRTC",
    ],
  },
  panel2: {
    tag: "FOCUS",
    meta: "WHERE I ADD VALUE",
    headline: "Full-stack\nproduct work",
    subtext:
      "3+ years shipping SaaS, messaging, logistics, and marketplace platforms for clients in the US and the Middle East.",
  },
  panel3: {
    tag: "NOW",
    title: "SHIPPING AT\n12TH SPRING",
    desc: "Software Engineer building scalable full-stack systems with Next.js, Node.js, NestJS, and AWS.",
  },
  panel4: {
    tag: "OPEN TO WORK",
    cta: "Get in touch",
  },
} as const;
