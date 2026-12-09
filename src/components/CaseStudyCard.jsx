import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import ProjectCover from './ProjectCover'

/**
 * Two layouts:
 *  - "feature": full-bleed coloured banner, copy left / art right
 *  - default:   cover image on top, meta underneath
 */
export default function CaseStudyCard({ project, index = 0, variant = 'default' }) {
  const n = String(index + 1).padStart(2, '0')

  if (variant === 'feature') {
    return (
      <Link
        to={`/work/${project.slug}`}
        className="group relative grid min-h-[min(78vh,640px)] items-end overflow-hidden rounded-[28px] md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] md:items-center"
        style={{ background: project.theme.bg, color: project.theme.fg }}
      >
        <div className="relative z-10 order-2 px-6 pb-10 pt-6 md:order-none md:px-12 md:py-16">
          <p className="text-[13px] font-semibold opacity-70">{n} · {project.kicker}</p>
          <h3 className="mt-3 font-display text-[clamp(40px,6vw,88px)] leading-[0.98] tracking-[-0.02em]">{project.title}</h3>
          <p className="mt-4 max-w-[42ch] text-[16px] leading-relaxed opacity-75">{project.summary}</p>
          <span
            className="mt-8 inline-flex items-center gap-2 rounded-full px-5 py-3 text-[15px] font-semibold transition-transform duration-300 group-hover:-translate-y-0.5"
            style={{ background: project.theme.fg, color: project.theme.bg }}
          >
            Read the case study
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </span>
        </div>
        <div className="relative order-1 aspect-[4/3] w-full overflow-hidden md:order-none md:h-full md:aspect-auto">
          <div className="absolute inset-0 transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]">
            <ProjectCover project={project} />
          </div>
        </div>
      </Link>
    )
  }

  return (
    <Link to={`/work/${project.slug}`} className="group block w-full text-left">
      <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] ring-1 ring-black/[0.06]">
        <div className="absolute inset-0 transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]">
          <ProjectCover project={project} />
        </div>
        <span className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white text-ink opacity-0 shadow-lg transition-all duration-300 group-hover:rotate-0 group-hover:opacity-100 -rotate-45">
          <ArrowUpRight className="h-5 w-5" />
        </span>
      </div>
      <div className="mt-4 flex items-baseline gap-2">
        <span className="text-[13px] tabular-nums text-ink/40">{n}</span>
        <h3 className="text-[clamp(20px,2vw,24px)] font-semibold tracking-[-0.02em]">{project.title}</h3>
        <span className="ml-auto shrink-0 text-[13px] tabular-nums text-ink/40">{project.year}</span>
      </div>
      <p className="mt-1 max-w-[52ch] text-[15px] leading-snug text-ink/60">{project.tagline}</p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {project.tags.map((t) => (
          <span key={t} className="rounded-full bg-ink/[0.045] px-2.5 py-1 text-[12px] font-medium text-ink/70">{t}</span>
        ))}
      </div>
    </Link>
  )
}
