import { FadeIn } from './FadeIn'
import { portfolio } from '@/content/portfolioData'

export function Experience() {
  return (
    <section id="experience" className="py-24 sm:py-32 px-6 border-t border-[var(--border)] bg-[var(--bg-secondary)]">
      <div className="max-w-5xl mx-auto">
        <FadeIn className="mb-12">
          <p className="text-xs font-medium tracking-widest uppercase text-[var(--accent)] mb-4">Experience</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text)]">Professional Experience</h2>
          <p className="text-base text-[var(--text-muted)] mt-3">Industry work across analytics, backend engineering, and machine learning.</p>
        </FadeIn>
        <div className="space-y-5">
          {portfolio.experience.map((job) => (
            <FadeIn key={job.company}>
              <article className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 sm:p-8">
                <div className="flex flex-col sm:flex-row sm:justify-between gap-2">
                  <div>
                    <h3 className="font-semibold text-lg text-[var(--text)]">{job.company}</h3>
                    <p className="text-[var(--accent)] text-sm mt-1">{job.role}</p>
                  </div>
                  <p className="text-sm text-[var(--text-muted)]">{job.period}</p>
                </div>
                <ul className="mt-5 space-y-3 list-disc pl-5 text-sm leading-relaxed text-[var(--text-muted)]">
                  {job.points.map(point => <li key={point}>{point}</li>)}
                </ul>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
