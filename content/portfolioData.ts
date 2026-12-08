// ============================================================
// PORTFOLIO DATA — single source of truth
// Update this file to change all content across the site.
// ============================================================

export const portfolio = {
  // ── Identity ──────────────────────────────────────────────
  name: 'Sai Aryan Soma',
  title: 'Software Engineer | AI/ML & Backend Development',
  headline: 'Building practical AI systems, backend services, and full-stack products.',
  about: `I'm a Computer Science graduate from Woxsen University with hands-on experience building financial analytics platforms, machine learning applications, and full-stack software. At BlueScouts Group, I worked on stock analysis features, financial data APIs, forecasting experiments, and reporting workflows. I enjoy turning complex ideas into usable products and exploring the intersection of AI, backend engineering, and reliable deployment.`,

  // ── Contact ───────────────────────────────────────────────
  email: 'aryanskoheda@gmail.com',
  phone: '+91 79899 64323',
  github: 'https://github.com/SaiAryanS',
  linkedin: 'https://www.linkedin.com/in/sai-aryan-soma-97a653351/',
  location: 'Hyderabad, India',

  // ── Professional experience ───────────────────────────────
  experience: [
    {
      company: 'BlueScouts Group',
      role: 'AI/ML & Backend Developer',
      period: 'Sep – Dec 2026',
      location: 'Remote',
      points: [
        'Worked on a full-stack stock analytics platform using FastAPI, React, MongoDB Atlas, and the Financial Modeling Prep API.',
        'Built financial analysis capabilities spanning technical indicators, fundamentals, valuation, risk, charts, trends, predictions, and market events.',
        'Developed and tested approaches to next-day stock price forecasting and contributed to individual-stock and overall performance report workflows.',
      ],
    },
  ],

  // ── Projects ──────────────────────────────────────────────
  projects: [
    {
      title: 'AI Portfolio Optimization Platform',
      description: 'Explored five portfolio optimization strategies including Markowitz, HRP, Risk Parity, minimum variance, and equal weight. Built a FastAPI service with 11 REST endpoints, three ML forecasting approaches, historical stress testing, an LLM co-pilot, and portfolio synchronization.',
      tech: ['Python', 'FastAPI', 'React', 'SciPy', 'scikit-learn', 'MongoDB', 'Groq'],
      github: null,
      live: null,
      period: '2025',
      featured: true,
    },
    {
      title: 'CareerPilot — AI Resume Analyzer',
      description: 'Created an AI-assisted resume analysis and interview practice tool with skill extraction, role matching, dynamic questions, and PDF feedback. Evaluated more than 100 resumes and optimized MongoDB queries.',
      tech: ['TypeScript', 'Next.js', 'MongoDB', 'LLM Integration', 'PDF'],
      github: 'https://github.com/SaiAryanS/CareerPilot-AI-Resume-Analyzer',
      live: null,
      period: 'Aug – Sep 2025',
      featured: true,
    },
    {
      title: 'TinyML on STM32 Microcontroller',
      description: 'Quantized a TensorFlow model for STM32H7 deployment, reducing size from 8 MB to 320 KB and enabling offline inference at approximately 50 ms within a 512 KB RAM constraint.',
      tech: ['TensorFlow', 'TFLite', 'Python', 'STM32H7', 'Embedded ML'],
      github: null,
      live: null,
      period: 'Feb – May 2025',
      featured: true,
    },
    {
      title: 'E-Commerce DevOps Pipeline',
      description: 'Automated builds and deployment with Jenkins and Docker, reducing deployment time from 15 to 4 minutes. Added commit-SHA image versioning, Cypress end-to-end coverage, and a rollback workflow.',
      tech: ['Docker', 'Jenkins', 'Kubernetes', 'Cypress', 'CI/CD'],
      github: 'https://github.com/SaiAryanS/E-Commerce-Website',
      live: null,
      period: 'Sep 2025',
      featured: true,
    },
    {
      title: 'AI Travel Planner',
      description: 'Built a personalized itinerary planner with React, Express, and the Gemini API, supporting trip suggestions and a responsive interface.',
      tech: ['React', 'Express.js', 'Gemini API', 'Tailwind CSS', 'Material UI'],
      github: 'https://github.com/SaiAryanS/Ai-Travel-Planner-App',
      live: null,
      period: 'Feb – Mar 2025',
      featured: false,
    },
    {
      title: 'Greyscale to Color — Deep Learning',
      description: 'Created an image colorization pipeline using a U-Net with a pretrained ResNet34 encoder and a Gradio interface for testing inference.',
      tech: ['Python', 'PyTorch', 'ResNet34', 'U-Net', 'Gradio'],
      github: 'https://github.com/SaiAryanS/Greyscale-to-Color',
      live: null,
      period: 'Nov 2025',
      featured: false,
    },
  ],

  // ── Skills ────────────────────────────────────────────────
  skills: [
    { category: 'Languages', items: ['Python', 'JavaScript', 'TypeScript', 'SQL', 'HTML', 'CSS'] },
    { category: 'AI / ML / GenAI', items: ['Machine Learning', 'Deep Learning', 'LLM Integration', 'TensorFlow', 'PyTorch', 'scikit-learn', 'TFLite', 'SciPy'] },
    { category: 'Web & Backend', items: ['FastAPI', 'React', 'Next.js', 'Node.js', 'Express.js', 'REST APIs', 'JWT'] },
    { category: 'Databases', items: ['MongoDB', 'MongoDB Atlas', 'MySQL', 'MinIO'] },
    { category: 'Cloud & DevOps', items: ['Git', 'Docker', 'Jenkins', 'Kubernetes', 'Minikube', 'AWS', 'Azure', 'CI/CD'] },
  ],

  // ── Education ─────────────────────────────────────────────
  education: [
    {
      degree: 'B.Tech — Computer Science (CORE CSE)',
      institution: 'Woxsen University',
      location: 'Hyderabad, India',
      period: '2022 – 2026',
      grade: 'CGPA 8.2 / 10',
      coursework: [
        'Data Structures & Algorithms',
        'Operating Systems',
        'Database Management Systems',
        'Computer Networks',
        'Machine Learning',
        'Embedded Systems',
      ],
    },
    {
      degree: 'Intermediate — MPC (Maths, Physics, Chemistry)',
      institution: 'Page Junior College',
      location: 'India',
      period: '2020 – 2022',
      grade: '87.4%',
      coursework: [],
    },
    {
      degree: 'Secondary School Certificate (Grade 10)',
      institution: "St Paul's High School",
      location: 'India',
      period: '2010 – 2020',
      grade: 'CGPA 10 / 10',
      coursework: [],
    },
  ],

  // ── Certifications ────────────────────────────────────────
  certifications: [
    { name: 'Generative AI for Everyone', issuer: 'DeepLearning.AI' },
    { name: 'Mathematics for ML: Linear Algebra', issuer: 'Imperial College London' },
    { name: 'Mathematics for ML: Multivariate Calculus', issuer: 'Imperial College London' },
    { name: 'Data Mining Methods', issuer: 'University of Colorado Boulder' },
    { name: 'Database Management Essentials', issuer: 'University of Colorado System' },
    { name: 'OS Fundamentals', issuer: 'Akamai Technologies' },
  ],

  // ── Achievements ──────────────────────────────────────────
  achievements: [
    'Top 10 — Inter-University Hackathon',
    'Class Representative — B.Tech CSE (CORE), 2023–2026',
    'Senior Executive — Utopia Esports Club, Woxsen University, 2024',
  ],
}
