export const personalInfo = {
  name: "Tanmay Nilesh Shinde",
  shortName: "Tanmay",
  firstName: "Tanmay",
  lastName: "Shinde",
  domain: "tanmay.dev",
  title: "Tanmay Shinde — Full Stack Engineer",
  roleDisplay: "Full-Stack Engineer",
  location: "Navi Mumbai, MH",
  locationFull: "Navi Mumbai, Maharashtra, India",
  timezone: "Asia/Kolkata (IST)",
  email: "tanmaynileshshinde@gmail.com",
  github: "https://github.com/TanmayNileshShinde",
  githubUsername: "TanmayNileshShinde",
  linkedin: "https://www.linkedin.com/in/tanmaynileshshinde",
  linkedinUsername: "tanmaynileshshinde",
  leetcode: "https://leetcode.com/u/tanmayshinde/",
  leetcodeUsername: "tanmayshinde",
  availableForHire: true,
  bio: "Full-stack engineer based in Navi Mumbai, India. I build real-time collaboration tools, WebRTC media pipelines, and interactive web applications with React, TypeScript, and Node.js.",
  resumeUrl: "/Tanmay-Shinde-Resume.pdf",
};

export const techStackCategories = [
  {
    num: "01",
    title: "Programming Languages",
    groups: [
      {
        label: "Core languages",
        skills: ["JavaScript (ES6+)", "TypeScript", "Python", "Java"],
      },
      {
        label: "Systems & query",
        skills: ["C", "C++", "SQL", "Bash / Shell"],
      },
      {
        label: "Markup & formats",
        skills: ["HTML5", "CSS3", "JSON", "YAML", "Markdown"],
      },
    ],
  },
  {
    num: "02",
    title: "Frameworks & Real-Time",
    groups: [
      {
        label: "Frontend",
        skills: ["React.js", "Next.js", "Tailwind CSS", "Framer Motion", "Vite"],
      },
      {
        label: "Backend & streaming",
        skills: ["Node.js", "Express.js", "WebRTC", "Socket.io", "REST APIs"],
      },
      {
        label: "Authentication",
        skills: ["Firebase Auth", "Supabase Auth", "JWT", "OAuth 2.0"],
      },
    ],
  },
  {
    num: "03",
    title: "Data & Storage",
    groups: [
      {
        label: "Document stores",
        skills: ["MongoDB", "Firebase Firestore"],
      },
      {
        label: "Relational",
        skills: ["PostgreSQL", "MySQL", "Supabase"],
      },
      {
        label: "ORM & media",
        skills: ["Mongoose", "Prisma", "Cloud Storage"],
      },
    ],
  },
  {
    num: "04",
    title: "Tooling & Hosting",
    groups: [
      {
        label: "Development",
        skills: ["Git", "GitHub", "Postman", "Chrome DevTools", "VS Code"],
      },
      {
        label: "Deployment",
        skills: ["Vercel", "Render", "Firebase Hosting", "Netlify"],
      },
    ],
  },
  {
    num: "05",
    title: "Cloud & Protocols",
    groups: [
      {
        label: "Infrastructure",
        skills: ["Docker", "AWS (S3, EC2)", "Google Cloud Platform"],
      },
      {
        label: "Networking",
        skills: ["WebSockets", "WebRTC Mesh", "HTTP/2", "Server-Sent Events"],
      },
    ],
  },
];

export const projectCategories = [
  { id: "all", label: "All systems" },
  { id: "personal", label: "Personal" },
  { id: "internship", label: "Internship & client" },
  { id: "hackathon", label: "Hackathon" },
];

export const projectsList = [
  {
    id: "collabclass",
    num: "01",
    category: "personal",
    categoryLabel: "Personal",
    title: "CollabClass",
    badge: "Flagship",
    type: "Real-Time Virtual Classroom",
    description:
      "Collaborative virtual classroom with Stream WebRTC video calling, synchronized whiteboard state, Groq study tutor, and Shiki code review.",
    architecture:
      "Built with React 18 and Stream Video SFU mesh with WebRTC telemetry, Clerk auth, Supabase real-time attendance logging, and streaming Groq responses over synchronized whiteboard state.",
    features: [
      "Stream Video WebRTC SFU conferencing with adaptive bitrate",
      "Real-time synchronized whiteboard canvas and drawing tools",
      "Groq study tutor panel with streaming Markdown explanations",
      "Multi-language Shiki code viewer and GitHub repository importer",
      "Attendance logging with Supabase beacon updates",
      "Collapsible session dock uniting chat and raised-hands queue",
    ],
    tech: [
      "React 18",
      "Stream Video SDK",
      "WebRTC",
      "TypeScript",
      "Clerk",
      "Supabase",
      "Groq API",
      "Tailwind CSS",
      "Vite",
    ],
    github: "https://github.com/TanmayNileshShinde/collabnclass",
    live: "https://collabnclass.vercel.app",
    featured: true,
  },
  {
    id: "reactnexus",
    num: "02",
    category: "personal",
    categoryLabel: "Personal",
    title: "React Nexus",
    badge: "Featured",
    type: "Interactive Web Platform",
    description:
      "Browser gaming hub uniting eight interactive mini-games built with isolated React state machines, physics loops, and Firebase leaderboards.",
    architecture:
      "requestAnimationFrame game loops paired with Framer Motion transitions and isolated component state stores backed by Firebase for global leaderboard persistence.",
    features: [
      "Eight complete games including Memory Matrix, Cyber Snake, Tetris Core, and Speed Typist",
      "Persistent cloud leaderboards with millisecond score tracking",
      "State machine separation preventing unnecessary parent re-renders",
      "High-DPI canvas rendering and procedural audio feedback",
    ],
    tech: ["React", "Firebase", "Framer Motion", "Tailwind CSS", "Vite"],
    github: "https://github.com/TanmayNileshShinde/react-nexus",
    live: "https://reactnexus.vercel.app",
    featured: true,
  },
  {
    id: "cts71",
    num: "03",
    category: "internship",
    categoryLabel: "Internship & client",
    title: "Combat Training Systems (CTS-71)",
    badge: "Systems",
    type: "Situational Telemetry & Simulation",
    description:
      "Tactical training simulator and telemetry console tracking spatial coordinates, subsystem health diagnostics, and instructor session overrides.",
    architecture:
      "High-density React and Node.js WebSocket client engineered for low cognitive load during multi-participant training drills with audit logging.",
    features: [
      "Real-time spatial position tracking and mission waypoint plotting",
      "Subsystem fault telemetry and live diagnostics monitoring",
      "Multi-participant session sync with instructor controls",
      "Input validation, signed event logs, and audit history",
    ],
    tech: ["React", "Node.js", "WebSockets", "Express", "Tailwind CSS"],
    github: "https://github.com/TanmayNileshShinde",
    live: null,
    featured: true,
  },
  {
    id: "vanishchat",
    num: "04",
    category: "personal",
    categoryLabel: "Personal",
    title: "Vanish Chat",
    badge: "Messaging",
    type: "Ephemeral Communications",
    description:
      "Ephemeral messaging client with configurable self-destruct timers, in-memory room buffers, and zero persistent message history.",
    architecture:
      "Bi-directional Socket.io streaming over Node.js and Express where active room buffers purge upon timer expiry or peer disconnect.",
    features: [
      "Real-time WebSocket rooms powered by Socket.io",
      "Per-message self-destruct countdown timers",
      "Short-lived room tokens isolated from persistent storage",
      "Live typing indicators inside a focused chat view",
    ],
    tech: ["React", "Socket.io", "Express.js", "Node.js", "MongoDB"],
    github: "https://github.com/TanmayNileshShinde/vanish-chat",
    live: "https://vanishthechat.vercel.app",
    featured: false,
  },
  {
    id: "swasthya",
    num: "05",
    category: "hackathon",
    categoryLabel: "Hackathon",
    title: "Swasthya Health Telemetry",
    badge: "Hackathon",
    type: "Telehealth & Pose Tracking",
    description:
      "Remote physiotherapy platform running client-side MediaPipe skeletal pose estimation inside WebRTC video sessions for repetition tracking.",
    architecture:
      "MediaPipe landmark detection executes locally in the browser during WebRTC calls to measure joint angles and rep counts without uploading raw video.",
    features: [
      "Client-side skeletal pose tracking using MediaPipe",
      "Automated rep counter and joint-angle range checks",
      "Peer-to-peer doctor and patient video consultation room",
      "Session milestone log and exported adherence metrics",
    ],
    tech: ["React", "MediaPipe", "WebRTC", "Node.js", "Tailwind CSS"],
    github: "https://github.com/TanmayNileshShinde",
    live: null,
    featured: false,
  },
  {
    id: "onewordaday",
    num: "06",
    category: "personal",
    categoryLabel: "Personal",
    title: "One-Word-A-Day",
    badge: "Utility",
    type: "Vocabulary & Streaks",
    description:
      "Distraction-free daily vocabulary app with audio pronunciation, timezone-safe streak tracking, and PostgreSQL row-level security.",
    architecture:
      "Supabase PostgreSQL backend enforcing row-level security (RLS) policies and unique daily check-in constraints per account.",
    features: [
      "Daily curated vocabulary entry with spoken audio playback",
      "Streak counter synced against local timezone boundaries",
      "PostgreSQL RLS policies preventing duplicate check-ins",
      "Fast keyboard-friendly review card",
    ],
    tech: ["React", "Supabase", "PostgreSQL", "Node.js", "Tailwind CSS"],
    github: "https://github.com/TanmayNileshShinde/one-word-a-day",
    live: "https://newdaynewword.vercel.app",
    featured: false,
  },
];

export const archiveRecords = [
  {
    id: "rec-1",
    num: "01",
    title: "Internal Hackathon 2025 — Winner & Best Innovation",
    issuer: "SAKEC ACM Student Chapter",
    date: "2025",
    category: "Hackathon",
    description:
      "Awarded 1st place for building a real-time collaborative workspace with peer-to-peer data synchronization.",
    link: "https://github.com/TanmayNileshShinde",
  },
  {
    id: "rec-2",
    num: "02",
    title: "Combat Management & Training Systems Research Publication",
    issuer: "International Journal of Engineering Research & Technology",
    date: "2025",
    category: "Publication",
    description:
      "Co-authored paper examining low-latency state distribution in simulated tactical combat training environments.",
    link: "https://github.com/TanmayNileshShinde",
  },
  {
    id: "rec-3",
    num: "03",
    title: "Full-Stack Web Development Specialization",
    issuer: "Meta / Coursera",
    date: "2024",
    category: "Certificate",
    description:
      "Coursework covering component architecture, client state patterns, REST API integration, and relational databases.",
    link: "https://coursera.org",
  },
  {
    id: "rec-4",
    num: "04",
    title: "Best UI/UX Architecture Award — Technathon 2026",
    issuer: "Technathon Engineering Conclave",
    date: "2026",
    category: "Hackathon",
    description:
      "Recognized for interface clarity, color contrast accessibility, and responsive interaction timing.",
    link: "https://github.com/TanmayNileshShinde",
  },
  {
    id: "rec-5",
    num: "05",
    title: "Getting Started with Linux Fundamentals (RH104)",
    issuer: "Red Hat",
    date: "2026",
    category: "Certificate",
    description:
      "Red Hat Academy training on Linux file systems, shell scripting, user permissions, and command-line tooling.",
    link: "https://www.credly.com/badges/f721b7a4-2bb0-4f50-9731-bfaad16cbe2f",
  },
  {
    id: "rec-6",
    num: "06",
    title: "Cloud Databases & Reactive State — Supabase & Firebase",
    issuer: "Cloud Computing Academy",
    date: "2024",
    category: "Certificate",
    description:
      "Practical training on document data modeling, PostgreSQL RLS policies, and change data capture streams.",
    link: "https://supabase.com",
  },
  {
    id: "rec-7",
    num: "07",
    title: "JavaScript Algorithms and Data Structures",
    issuer: "freeCodeCamp",
    date: "2023",
    category: "Certificate",
    description:
      "Algorithmic problem solving across graphs, trees, dynamic programming, and modern ES6+ JavaScript.",
    link: "https://freecodecamp.org",
  },
  {
    id: "rec-8",
    num: "08",
    title: "Postman API Fundamentals Student Expert",
    issuer: "Postman",
    date: "2024",
    category: "Certificate",
    description:
      "Credential covering REST API authoring, automated collection tests, mock servers, and webhook verification.",
    link: "https://postman.com",
  },
];

export const telemetryData = {
  github: {
    username: "TanmayNileshShinde",
    yearCommits: 528,
    activeDays: 118,
    currentStreak: 5,
    maxStreak: 31,
    months: ["Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct"],
  },
  leetcode: {
    username: "tanmayshinde",
    totalSolved: 215,
    totalQuestions: 3340,
    easy: 92,
    easyTotal: 840,
    medium: 108,
    mediumTotal: 1750,
    hard: 15,
    hardTotal: 750,
    acceptanceRate: "68.4%",
    ranking: "Top 12%",
    streak: "14 days",
    badges: ["50 Days Badge 2025", "Problem Solving Core", "Binary Search Specialist"],
  },
};

export const education = {
  degree: "Bachelor of Engineering in Computer Engineering",
  institution: "Shah & Anchor Kutchhi Engineering College (SAKEC), Mumbai",
  period: "2022–2026",
  location: "Mumbai, Maharashtra",
  status: "Final Year Undergraduate",
  focus: "Full-Stack Systems, Real-Time Architecture, Distributed Systems, Databases",
  coursework: [
    "Data Structures & Algorithms",
    "Client-Side Scripting & Web Engineering",
    "Operating Systems & Linux Concepts",
    "Database Management & Distributed Systems",
    "Computer Networks & Socket Architectures",
    "Software Engineering & Agile Delivery",
  ],
  highlights: [
    "Focused on client-side architecture, state machines, and responsive web frameworks",
    "Built deployed web applications handling real-time collaboration and cloud persistence",
    "Hands-on systems work with WebRTC, WebSockets, PostgreSQL, and Node.js services",
  ],
  achievements: [
    "Published paper on low-latency simulation in tactical training software",
    "1st place in Internal Hackathon 2025 for real-time collaboration tooling",
    "Led full-stack implementation across multiple student engineering projects",
  ],
};
