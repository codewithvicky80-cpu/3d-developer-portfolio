/**
 * ============================================================================
 * CODE WITH VICKY — SINGLE-FILE PORTFOLIO CONFIGURATION (config.js)
 * ============================================================================
 * Customize your entire portfolio from this single file!
 * Replace any [PLACEHOLDER] values with your own details, project links,
 * skills, experience, and resume file path.
 *
 * No build tools or backend required — simply edit, save, and refresh.
 * ============================================================================
 */

window.PORTFOLIO_CONFIG = {
  // 1. Brand & SEO Metadata
  brand: {
    name: "Code With Vicky",
    shortMark: "CWV",
    tagline: "Engineering futuristic web experiences & 3D interactive software.",
    copyrightOwner: "Code With Vicky", // [PLACEHOLDER] Your name or brand
    year: new Date().getFullYear(),
  },

  seo: {
    title: "Code With Vicky | Futuristic 3D Developer Portfolio",
    description:
      "Interactive 3D developer portfolio built with pure HTML5, CSS3, and Vanilla JavaScript. Featuring full-stack projects, creative 3D interfaces, and developer resources.",
  },

  // 2. Theme & Accessibility Defaults
  preferences: {
    defaultTheme: "dark", // "dark" or "light"
    enableParticlesByDefault: true,
  },

  // 3. Personal Details [PLACEHOLDERS — Replace with your own]
  personal: {
    fullName: "Vicky Sharma", // [PLACEHOLDER]
    handle: "@codewithvicky", // [PLACEHOLDER]
    availabilityText: "Available for Freelance & Full-Stack Roles", // [PLACEHOLDER]
    location: "Bengaluru, India (Remote Worldwide)", // [PLACEHOLDER]
    email: "hello@codewithvicky.dev", // [PLACEHOLDER]
    phone: "+91 98765 43210", // [PLACEHOLDER] Optional display / reference
    avatarUrl: "assets/avatar-vicky.svg",
    roleTitles: [
      "Full-Stack Web Engineer",
      "Creative 3D UI Architect",
      "JavaScript & Performance Specialist",
      "Tech Educator & Open-Source Builder",
    ],
  },

  // 4. Hero Section
  hero: {
    greeting: "Hello, World! I am",
    headlineStart: "Building ",
    headlineAccent: "3D Futuristic",
    headlineEnd: " Web Experiences",
    description:
      "I craft ultra-fast web applications, immersive 3D browser interfaces, and scalable developer tools—combining clean architecture with cinematic visual polish.",
    primaryCta: { label: "Explore Projects", href: "#projects" },
    secondaryCta: { label: "Contact Me", href: "#contact" },
    stats: [
      { value: 4, suffix: "+", label: "Years Coding" },
      { value: 38, suffix: "+", label: "Projects Shipped" },
      { value: 120, suffix: "K+", label: "Students Reached" },
    ],
    // Interactive 3D IDE card displayed in the hero stage
    terminalCard: {
      filename: "developer.profile.js",
      branch: "main",
      status: "60 FPS • Ready",
      lines: [
        { num: "01", code: '<span class="tok-kw">const</span> <span class="tok-id">developer</span> = {' },
        { num: "02", code: '  <span class="tok-prop">brand</span>: <span class="tok-str">"Code With Vicky"</span>,' },
        { num: "03", code: '  <span class="tok-prop">focus</span>: [<span class="tok-str">"3D Web"</span>, <span class="tok-str">"Full-Stack"</span>, <span class="tok-str">"UI/UX"</span>],' },
        { num: "04", code: '  <span class="tok-prop">stack</span>: <span class="tok-str">"HTML5 • CSS3 • Vanilla JS"</span>,' },
        { num: "05", code: '  <span class="tok-prop">performance</span>: <span class="tok-num">100</span>,' },
        { num: "06", code: '  <span class="tok-fn">ship</span>: () <span class="tok-kw">=&gt;</span> <span class="tok-str">"Pixel-Perfect"</span>' },
        { num: "07", code: "};" },
      ],
    },
  },

  // 5. About Me Section
  about: {
    eyebrow: "About Me",
    title: "Turning ambitious ideas into high-craft interactive software",
    paragraphs: [
      "I'm Vicky [PLACEHOLDER: update your bio], a full-stack developer and creative technologist obsessed with smooth 60 FPS animations, intuitive design systems, and zero-bloat web engineering.",
      "Through Code With Vicky, I share real-world coding tutorials, open-source starter kits, and production-grade web projects to help students and developers level up their engineering craft.",
    ],
    pillars: [
      {
        icon: "cube",
        title: "3D & Motion Craft",
        text: "Hardware-accelerated CSS 3D transforms, spatial depth, and silky interaction physics.",
      },
      {
        icon: "zap",
        title: "Performance First",
        text: "Zero-dependency architecture, optimized paint layers, and instant first-contentful loads.",
      },
      {
        icon: "shield",
        title: "Accessible by Design",
        text: "Semantic HTML, keyboard navigation, high-contrast themes, and built-in reduced motion.",
      },
    ],
  },

  // 6. Technical Skills Section
  skills: {
    eyebrow: "Technical Arsenal",
    title: "Skills & Engineering Stack",
    subtitle:
      "A balanced toolkit spanning creative frontend engineering, backend APIs, and production tooling.",
    categories: [
      {
        name: "Frontend & 3D UI",
        accent: "cyan",
        items: [
          { name: "HTML5 & Semantic Architecture", level: 96, tag: "Core" },
          { name: "CSS3, Grid, 3D Transforms & Glass UI", level: 95, tag: "3D FX" },
          { name: "Vanilla JavaScript (ES2024+)", level: 94, tag: "ESNext" },
          { name: "Canvas API & Interactive Animations", level: 89, tag: "60 FPS" },
        ],
      },
      {
        name: "Backend & Systems",
        accent: "blue",
        items: [
          { name: "Node.js & REST / GraphQL APIs", level: 88, tag: "APIs" },
          { name: "TypeScript & Modular Architecture", level: 86, tag: "Typed" },
          { name: "PostgreSQL, Redis & Data Modeling", level: 82, tag: "Data" },
          { name: "Auth, Caching & Web Security", level: 84, tag: "Security" },
        ],
      },
      {
        name: "Tooling, Cloud & Workflow",
        accent: "purple",
        items: [
          { name: "Git, GitHub Actions & CI/CD", level: 92, tag: "DevOps" },
          { name: "Web Performance & Core Web Vitals", level: 91, tag: "100 LH" },
          { name: "Accessibility (WCAG AA / ARIA)", level: 90, tag: "A11y" },
          { name: "Docker & Edge Deployments", level: 80, tag: "Cloud" },
        ],
      },
    ],
    techBadges: [
      "HTML5",
      "CSS3 3D",
      "Vanilla JS",
      "Canvas 2D",
      "WebGL",
      "Node.js",
      "TypeScript",
      "REST APIs",
      "PostgreSQL",
      "Git & GitHub",
      "Figma",
      "GitHub Pages",
    ],
  },

  // 7. Featured Projects Section [PLACEHOLDERS — Replace URLs & details]
  projects: {
    eyebrow: "Featured Work",
    title: "3D Showcase & Production Projects",
    subtitle:
      "Hover any card to experience live 3D perspective tilt, or click Case Study to inspect architecture details.",
    items: [
      {
        id: "nebula-analytics",
        title: "Nebula Telemetry OS",
        category: "Full-Stack",
        featured: true,
        image: "assets/project-nebula.svg",
        summary:
          "Real-time cloud observability dashboard streaming live metrics with sub-second anomaly alerts and custom canvas sparklines.",
        highlights: [
          "Reduced dashboard render latency by 62% using batched Canvas frames.",
          "Zero-framework state store with offline IndexedDB persistence.",
          "Role-based telemetry views with keyboard command palette.",
        ],
        metrics: "62% Faster Render",
        tech: ["Vanilla JS", "Canvas API", "Node.js", "WebSockets"],
        liveUrl: "https://example.com/nebula-demo", // [PLACEHOLDER]
        githubUrl: "https://github.com/codewithvicky/nebula-telemetry", // [PLACEHOLDER]
      },
      {
        id: "voxel-forge",
        title: "VoxelForge 3D Studio",
        category: "3D Web",
        featured: true,
        image: "assets/project-voxel.svg",
        summary:
          "Interactive browser-based 3D geometric sandbox using pure CSS3 perspective matrices and custom lighting shaders.",
        highlights: [
          "Real-time mouse-driven 3D camera orbit and depth layering.",
          "Exportable scene presets in lightweight JSON format.",
          "Full keyboard and reduced-motion accessibility fallback.",
        ],
        metrics: "60 FPS Pure CSS/JS",
        tech: ["CSS 3D", "JavaScript", "SVG", "Math Matrix"],
        liveUrl: "https://example.com/voxelforge-demo", // [PLACEHOLDER]
        githubUrl: "https://github.com/codewithvicky/voxelforge-3d", // [PLACEHOLDER]
      },
      {
        id: "pulse-ai-studio",
        title: "PulseCode Prompt Lab",
        category: "AI / Tools",
        featured: true,
        image: "assets/project-pulse.svg",
        summary:
          "Developer productivity workbench for comparing code diffs, structuring system prompts, and exporting markdown snippets.",
        highlights: [
          "Split-pane diff viewer with instant syntax highlighting.",
          "Local-first workspace storage with JSON import/export.",
          "Custom shortcut engine inspired by modern code editors.",
        ],
        metrics: "18K+ Monthly Users",
        tech: ["HTML5", "ES Modules", "LocalStorage", "CSS Grid"],
        liveUrl: "https://example.com/pulsecode-demo", // [PLACEHOLDER]
        githubUrl: "https://github.com/codewithvicky/pulsecode-lab", // [PLACEHOLDER]
      },
      {
        id: "aether-ui",
        title: "Aether Glass UI Kit",
        category: "Open Source",
        featured: false,
        image: "assets/project-aether.svg",
        summary:
          "Open-source library of 40+ glassmorphism components, design tokens, and accessible interactive primitives with zero dependencies.",
        highlights: [
          "Under 8 KB gzipped CSS + Vanilla JS footprint.",
          "Dual dark/light theme tokens with WCAG AA contrast ratios.",
          "Adopted by 500+ student portfolios and hackathon projects.",
        ],
        metrics: "1.9K GitHub Stars",
        tech: ["CSS Variables", "Vanilla JS", "ARIA", "Design Tokens"],
        liveUrl: "https://example.com/aether-ui", // [PLACEHOLDER]
        githubUrl: "https://github.com/codewithvicky/aether-glass-ui", // [PLACEHOLDER]
      },
      {
        id: "synth-wave",
        title: "SynthWave Audio Visualizer",
        category: "3D Web",
        featured: false,
        image: "assets/project-synth.svg",
        summary:
          "Web Audio API frequency spectrum visualizer generating reactive neon waveforms and synchronized 3D spatial particle pulses.",
        highlights: [
          "FFT frequency analysis driving dynamic bar & particle physics.",
          "Supports drag-and-drop local audio tracks plus built-in synth.",
          "Adaptive frame pacing for battery-friendly mobile playback.",
        ],
        metrics: "Web Audio + Canvas",
        tech: ["Web Audio API", "Canvas 2D", "CSS3", "JavaScript"],
        liveUrl: "https://example.com/synthwave-demo", // [PLACEHOLDER]
        githubUrl: "https://github.com/codewithvicky/synthwave-visualizer", // [PLACEHOLDER]
      },
      {
        id: "orbit-api-mesh",
        title: "Orbit API Mesh Explorer",
        category: "Full-Stack",
        featured: false,
        image: "assets/project-orbit.svg",
        summary:
          "Visual microservice dependency mapper and request latency simulator built for backend engineers and CS students.",
        highlights: [
          "Interactive force-directed node graph rendered on HTML5 Canvas.",
          "Simulates circuit breakers, rate limits, and cache hit ratios.",
          "Includes shareable architecture snapshots via URL hash.",
        ],
        metrics: "Zero Dependencies",
        tech: ["JavaScript", "Graph Algorithms", "SVG", "REST"],
        liveUrl: "https://example.com/orbit-mesh", // [PLACEHOLDER]
        githubUrl: "https://github.com/codewithvicky/orbit-api-mesh", // [PLACEHOLDER]
      },
    ],
  },

  // 8. Experience Timeline Section [PLACEHOLDERS — Replace with your timeline]
  experience: {
    eyebrow: "Career Journey",
    title: "Experience & Milestones",
    subtitle:
      "Building scalable software products and empowering the next wave of developers.",
    items: [
      {
        period: "2024 — Present",
        role: "Senior Creative Frontend Engineer",
        company: "NovaLab Interactive [Placeholder]",
        location: "Remote",
        description:
          "Lead UI architecture for interactive product showcases, 3D web configurators, and high-conversion developer portals.",
        achievements: [
          "Engineered reusable 3D tilt & spatial motion primitives boosting user engagement by 38%.",
          "Established accessibility and Core Web Vitals budgets achieving 99+ Lighthouse scores.",
        ],
        tags: ["Vanilla JS", "CSS 3D", "Design Systems", "Performance"],
      },
      {
        period: "2022 — 2024",
        role: "Full-Stack Software Developer",
        company: "CloudPulse Systems [Placeholder]",
        location: "Bengaluru, India",
        description:
          "Designed and shipped customer-facing analytics dashboards, RESTful microservices, and automated CI/CD pipelines.",
        achievements: [
          "Built real-time data tables and streaming charts handling 50K+ daily events.",
          "Mentored 6 junior engineers on clean modular JavaScript and semantic UI patterns.",
        ],
        tags: ["Node.js", "TypeScript", "PostgreSQL", "Docker"],
      },
      {
        period: "2021 — Present",
        role: "Founder & Tech Educator",
        company: "Code With Vicky (YouTube & Open Source)",
        location: "Global Community",
        description:
          "Creating project-driven tutorials, open-source developer templates, and full-stack architecture deep dives.",
        achievements: [
          "Published 60+ hands-on coding walkthroughs focused on practical engineering.",
          "Maintains student-friendly starter repositories deployed effortlessly on GitHub Pages.",
        ],
        tags: ["Education", "Open Source", "YouTube", "Mentorship"],
      },
      {
        period: "2020 — 2022",
        role: "Frontend Developer & UI Intern",
        company: "PixelCraft Digital [Placeholder]",
        location: "Hybrid",
        description:
          "Crafted responsive landing pages, interactive SaaS onboarding flows, and cross-browser animation systems.",
        achievements: [
          "Delivered 15+ responsive client websites with pixel-accurate Figma implementation.",
          "Cut bundle weight by 45% by replacing heavy plugins with native CSS & Vanilla JS.",
        ],
        tags: ["HTML5", "CSS3", "JavaScript", "Responsive UI"],
      },
    ],
  },

  // 9. Resume Section
  resume: {
    eyebrow: "Curriculum Vitae",
    title: "Resume & Credentials",
    subtitle:
      "Download the ready-to-share PDF resume or preview & print a clean version generated directly from your config.js.",
    fileUrl: "assets/Code_With_Vicky_Resume.pdf",
    fileName: "Code_With_Vicky_Resume.pdf",
    lastUpdated: "December 2026 [Placeholder]",
    education: [
      {
        degree: "B.Tech in Computer Science & Engineering [Placeholder]",
        school: "National Institute of Technology [Placeholder]",
        period: "2018 — 2022",
        detail: "Focused on Distributed Systems, Computer Graphics & Human-Computer Interaction.",
      },
    ],
    certifications: [
      "Meta Front-End Developer Specialization [Placeholder]",
      "Google Web Performance & Core Web Vitals Mastery [Placeholder]",
      "AWS Certified Cloud Practitioner [Placeholder]",
    ],
  },

  // 10. Contact Section
  contact: {
    eyebrow: "Get In Touch",
    title: "Let's Build Something Futuristic",
    subtitle:
      "Have a project idea, collaboration, or mentorship question? Send a message directly or connect on social channels.",
    responseTime: "Usually replies within 24 hours",
    // Optional: Add a Formspree endpoint (e.g. "https://formspree.io/f/your-id") to send real emails
    // Leave empty ("") for instant interactive demo validation + mailto fallback.
    formspreeEndpoint: "",
  },

  // 11. Social Media Links [PLACEHOLDERS — Replace with your real profiles]
  socials: [
    {
      name: "GitHub",
      handle: "@codewithvicky",
      url: "https://github.com/codewithvicky",
      icon: "github",
      description: "Open-source templates & projects",
    },
    {
      name: "YouTube",
      handle: "Code With Vicky",
      url: "https://youtube.com/@codewithvicky",
      icon: "youtube",
      description: "Coding tutorials & showcases",
    },
    {
      name: "LinkedIn",
      handle: "in/codewithvicky",
      url: "https://linkedin.com/in/codewithvicky",
      icon: "linkedin",
      description: "Career profile & network",
    },
    {
      name: "X / Twitter",
      handle: "@codewithvicky",
      url: "https://x.com/codewithvicky",
      icon: "x",
      description: "Dev tips & build-in-public",
    },
    {
      name: "Instagram",
      handle: "@codewithvicky",
      url: "https://instagram.com/codewithvicky",
      icon: "instagram",
      description: "Reels, UI shots & behind the scenes",
    },
  ],
};
