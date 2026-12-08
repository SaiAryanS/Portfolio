import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Resume | Sai Aryan Soma',
  description: 'Software engineering resume: AI/ML, Generative AI, backend development, and professional experience.',
}

const projects = [
  {
    title: 'AI Portfolio Optimization Platform',
    stack: 'Python, FastAPI, React, SciPy, scikit-learn, MongoDB, Groq',
    bullets: [
      'Built five portfolio optimization strategies and a FastAPI backend with 11 REST endpoints.',
      'Implemented three forecasting models with a 180-day horizon and an LLaMA 3.3 70B AI co-pilot.',
      'Developed backtesting and stress testing across three historical crises, JWT authentication, and Vercel/Railway deployment.',
    ],
  },
  {
    title: 'CareerPilot — AI Resume Analyzer',
    stack: 'Generative AI, LLM Integration, MongoDB, PDF Generation',
    bullets: [
      'Processed over 100 resumes using skill extraction and role-based matching in approximately 10 seconds each.',
      'Reduced MongoDB query latency by 40% through indexing and schema optimization.',
      'Generated AI interview questions and PDF feedback in approximately five seconds.',
    ],
  },
  {
    title: 'TinyML Deployment on STM32',
    stack: 'TensorFlow, TFLite, STM32H7',
    bullets: [
      'Quantized a model from 8 MB to 320 KB (96% reduction).',
      'Achieved approximately 50 ms offline inference within a 512 KB RAM constraint.',
    ],
  },
  {
    title: 'E-Commerce DevOps Pipeline',
    stack: 'Docker, Jenkins, Kubernetes, Cypress',
    bullets: [
      'Reduced deployment time from 15 minutes to four minutes using Jenkins CI/CD.',
      'Implemented Docker image versioning, Cypress testing with 80% critical-flow coverage, and a two-minute rollback strategy.',
    ],
  },
]

export default function ResumePage() {
  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--text)] px-6 py-16">
      <div className="max-w-3xl mx-auto">
        <Link href="/" className="text-sm text-[var(--accent)] hover:underline">← Back to portfolio</Link>
        <header className="mt-10 mb-10 border-b border-[var(--border)] pb-8">
          <h1 className="text-4xl font-bold">Sai Aryan S</h1>
          <p className="text-[var(--text-muted)] mt-3">Software Engineer | AI/ML | Generative AI | Backend Development</p>
          <p className="text-sm mt-3">Hyderabad, India · <a href="mailto:aryanskoheda@gmail.com" className="hover:underline">aryanskoheda@gmail.com</a> · +91 79899 64323</p>
          <p className="text-sm mt-2"><a href="https://github.com/SaiAryanS" className="text-[var(--accent)]">GitHub</a> · <a href="https://www.linkedin.com/in/sai-aryan-soma-97a653351" className="text-[var(--accent)]">LinkedIn</a></p>
        </header>
        <section className="mb-10">
          <h2 className="font-bold text-xl mb-3">Professional Summary</h2>
          <p className="text-[var(--text-muted)] leading-relaxed">Software engineer with experience in financial analytics, machine learning, full-stack application development, Generative AI, REST APIs, databases, cloud deployment, and CI/CD pipelines.</p>
        </section>
        <section className="mb-10">
          <h2 className="font-bold text-xl mb-3">Professional Experience</h2>
          <div className="flex justify-between flex-wrap gap-2"><h3 className="font-semibold">BlueScouts Group</h3><span className="text-sm text-[var(--text-muted)]">September – December</span></div>
          <ul className="mt-3 list-disc pl-5 space-y-2 text-sm text-[var(--text-muted)]">
            <li>Worked on eight financial analytics modules with FastAPI, React, MongoDB Atlas, and Financial Modeling Prep APIs.</li>
            <li>Developed technical, fundamental, valuation, risk, trends, events, charting, and stock prediction features.</li>
            <li>Explored and evaluated stock forecasting models, including next-day prediction.</li>
            <li>Integrated financial market data and contributed to two PDF reporting workflows.</li>
          </ul>
        </section>
        <section className="mb-10">
          <h2 className="font-bold text-xl mb-3">Technical Skills</h2>
          <p className="text-sm text-[var(--text-muted)] leading-relaxed">Python, JavaScript, SQL, HTML, CSS, FastAPI, Node.js, Express, React, REST APIs, TensorFlow, PyTorch, scikit-learn, TFLite, SciPy, LLM Integration, MongoDB, PostgreSQL, MySQL, Docker, Jenkins, Kubernetes, AWS, Azure, Git, CI/CD.</p>
        </section>
        <section className="mb-10">
          <h2 className="font-bold text-xl mb-5">Projects</h2>
          <div className="space-y-6">
            {projects.map(project => (
              <article key={project.title}>
                <h3 className="font-semibold">{project.title}</h3>
                <p className="text-xs text-[var(--text-muted)] mt-1">{project.stack}</p>
                <ul className="mt-2 list-disc pl-5 space-y-1 text-sm text-[var(--text-muted)]">{project.bullets.map(b => <li key={b}>{b}</li>)}</ul>
              </article>
            ))}
          </div>
        </section>
        <section className="mb-10">
          <h2 className="font-bold text-xl mb-3">Education</h2>
          <p className="font-semibold">Woxsen University, Hyderabad</p>
          <p className="text-sm text-[var(--text-muted)]">B.Tech in Computer Science and Engineering (Core) · 2022–2026 · CGPA: 8.2/10</p>
        </section>
        <section className="mb-10">
          <h2 className="font-bold text-xl mb-3">Certifications</h2>
          <p className="text-sm text-[var(--text-muted)] leading-relaxed">Generative AI for Everyone (DeepLearning.AI); Data Mining Methods (University of Colorado Boulder); Mathematics for Machine Learning: Linear Algebra and Multivariate Calculus (Imperial College London); Operating System Fundamentals (Akamai Technologies); Database Management Essentials (University of Colorado System).</p>
        </section>
        <section>
          <h2 className="font-bold text-xl mb-3">Leadership & Achievements</h2>
          <p className="text-sm text-[var(--text-muted)]">Class Representative (2023–2026) · Senior Executive, Utopia Esports Club (2024) · Top 10, Inter-University Hackathon</p>
        </section>
      </div>
    </main>
  )
}
