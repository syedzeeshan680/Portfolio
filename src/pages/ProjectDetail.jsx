import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion, useScroll, useSpring } from 'framer-motion'
import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import Reveal, { EASE } from '../components/Reveal'
import ProjectCover from '../components/ProjectCover'
import NotFound from './NotFound'
import { caseStudies, getCaseStudy } from '../data/portfolioData'

const TOC = [
  { id: 'overview', label: 'Overview' },
  { id: 'problem', label: 'Problem' },
  { id: 'research', label: 'Research & architecture' },
  { id: 'system', label: 'Design system & UI' },
  { id: 'outcomes', label: 'Outcomes' },
]

export default function ProjectDetail() {
  const { slug } = useParams()
  const project = getCaseStudy(slug)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 40, mass: 0.3 })
  const [active, setActive] = useState('overview')

  useEffect(() => {
    if (!project) return
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    TOC.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [project])

  if (!project) return <NotFound />

  const { theme, sections: s } = project
  const idx = caseStudies.indexOf(project)
  const next = caseStudies[(idx + 1) % caseStudies.length]

  return (
    <PageTransition>
      <motion.div className="fixed inset-x-0 top-0 z-[95] h-[3px] origin-left bg-leaf" style={{ scaleX: progress }} />

      {/* ------------------------------------------------------------ HERO */}
      <header className="container-site pt-28 md:pt-36">
        <Link to="/work" className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-ink/55 hover:text-ink">
          <ArrowLeft className="h-4 w-4" /> All work
        </Link>
        <motion.p className="mt-8 text-[13px] font-bold uppercase tracking-[0.14em] text-ink/50" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }}>
          {String(idx + 1).padStart(2, '0')} · {project.kicker}
        </motion.p>
        <motion.h1
          className="mt-3 max-w-[14ch] break-words font-display text-[clamp(48px,8.5vw,120px)] leading-[0.95] tracking-[-0.03em]"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
        >
          {project.title}
        </motion.h1>
        <motion.p
          className="mt-5 max-w-[34ch] text-[clamp(20px,2.2vw,28px)] font-medium leading-snug tracking-[-0.01em] text-ink/65"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
        >
          {project.tagline}
        </motion.p>

        <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-ink/10 pt-6 md:grid-cols-4">
          {[
            ['Role', project.role],
            ['Platform', project.platform],
            ['Timeline', project.year],
            ['Focus', project.tags.join(' · ')],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="text-[13px] font-medium text-ink/45">{k}</dt>
              <dd className="mt-1 text-[15px] font-semibold leading-snug">{v}</dd>
            </div>
          ))}
        </dl>
      </header>

      <motion.div
        className="container-site mt-12"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: EASE, delay: 0.3 }}
      >
        <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] md:aspect-[16/9]">
          <ProjectCover project={project} />
        </div>
      </motion.div>

      {/* ------------------------------------------------------------ BODY */}
      <div className="container-site mt-20 grid gap-12 md:mt-28 md:grid-cols-[220px_minmax(0,1fr)] md:gap-16">
        <aside className="hidden md:block">
          <nav aria-label="Case study sections" className="sticky top-28">
            <p className="text-[13px] font-medium text-ink/45">Chapters</p>
            <ul className="mt-3 space-y-1">
              {TOC.map((t, i) => (
                <li key={t.id}>
                  <a
                    href={`#${t.id}`}
                    className={`flex items-center gap-3 rounded-full py-1.5 text-[14px] font-medium transition-colors ${active === t.id ? 'text-ink' : 'text-ink/40 hover:text-ink/70'}`}
                  >
                    <span className={`h-[2px] transition-all duration-300 ${active === t.id ? 'w-6 bg-leaf' : 'w-3 bg-ink/20'}`} />
                    <span className="tabular-nums">0{i + 1}</span> {t.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        <article className="min-w-0 max-w-[760px] space-y-24 md:space-y-32">
          <Section id="overview" n="01" title="Overview">
            <p className="text-[clamp(19px,1.8vw,22px)] font-medium leading-[1.6] text-ink/80">{s.overview}</p>
            <div className="mt-8 rounded-3xl bg-mint p-6 md:p-7">
              <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-leaf">In one line</p>
              <p className="mt-2 text-[17px] font-medium leading-relaxed">{project.summary}</p>
            </div>
          </Section>

          <Section id="problem" n="02" title="The problem">
            <blockquote className="border-l-[3px] border-lime pl-5 font-display text-[clamp(24px,2.8vw,34px)] leading-[1.2]">
              {s.problem[0]}
            </blockquote>
            {s.problem.slice(1).map((p) => (
              <p key={p} className="mt-6 text-[17px] leading-[1.7] text-ink/70">{p}</p>
            ))}
          </Section>

          <Section id="research" n="03" title="User research & architecture">
            <p className="text-[17px] leading-[1.7] text-ink/70">{s.research.intro}</p>
            <ol className="mt-8 grid gap-3 sm:grid-cols-2">
              {s.research.points.map((p, i) => (
                <Reveal as="li" key={p} delay={i * 0.05} className="rounded-3xl bg-ink/[0.04] p-5">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ink text-[12px] font-semibold text-lime">{i + 1}</span>
                  <p className="mt-4 text-[15px] leading-relaxed">{p}</p>
                </Reveal>
              ))}
            </ol>
          </Section>

          <Section id="system" n="04" title="Design system & UI execution">
            <p className="text-[17px] leading-[1.7] text-ink/70">{s.system.intro}</p>
            <ul className="mt-6 space-y-3">
              {s.system.points.map((p) => (
                <li key={p} className="flex gap-3 text-[16px] leading-relaxed">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-lime">
                    <Check className="h-3.5 w-3.5" strokeWidth={3} />
                  </span>
                  {p}
                </li>
              ))}
            </ul>

            <div className="mt-10">
              <p className="text-[13px] font-medium text-ink/45">Built from the tokens</p>
              <div className="mt-3 grid grid-cols-4 gap-2">
                {[['Surface', theme.bg], ['Accent', theme.accent], ['Soft', theme.soft], ['Ink', theme.fg]].map(([n, c]) => (
                  <div key={n} className="overflow-hidden rounded-2xl ring-1 ring-black/[0.08]">
                    <div className="h-16" style={{ background: c }} />
                    <div className="bg-white px-3 py-2">
                      <p className="text-[12px] font-semibold">{n}</p>
                      <p className="font-mono text-[11px] uppercase text-ink/50">{c}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {project.worlds && (
              <div className="mt-10 grid gap-3 sm:grid-cols-2">
                {project.worlds.map((w) => (
                  <div key={w.name} className="rounded-3xl p-6" style={{ background: theme.bg, color: theme.fg }}>
                    <p className="text-[12px] font-semibold uppercase tracking-[0.12em]" style={{ color: theme.accent }}>{w.genre}</p>
                    <p className="mt-2 font-display text-[26px]">{w.name}</p>
                    <p className="mt-2 text-[14px] leading-relaxed opacity-70">{w.note}</p>
                  </div>
                ))}
              </div>
            )}
          </Section>
        </article>
      </div>

      {/* ------------------------------------------------------------ OUTCOMES */}
      <section id="outcomes" className="mt-24 scroll-mt-24 bg-forest px-4 py-24 text-mint md:mt-32 md:px-14 md:py-32">
        <div className="mx-auto max-w-[1100px]">
          <Reveal>
            <p className="font-display text-[15px] uppercase tracking-[0.06em] text-lime">05 · Outcomes & impact</p>
            <h2 className="mt-5 max-w-[22ch] font-display text-[clamp(32px,4.4vw,60px)] leading-[1.05]">{project.impact}</h2>
          </Reveal>
          <ul className="mt-12 grid gap-4 md:grid-cols-3">
            {s.outcomes.map((o, i) => (
              <Reveal as="li" key={o} delay={i * 0.08} className="rounded-3xl bg-olive p-7">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-lime text-ink">
                  <Check className="h-4 w-4" strokeWidth={3} />
                </span>
                <p className="mt-5 text-[17px] font-medium leading-relaxed text-mint/90">{o}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ------------------------------------------------------------ NEXT */}
      <section className="container-site pt-20">
        <p className="text-[13px] font-medium text-ink/50">Next case study</p>
        <Link
          to={`/work/${next.slug}`}
          className="group mt-4 grid overflow-hidden rounded-[28px] md:grid-cols-[1fr_1fr]"
          style={{ background: next.theme.bg, color: next.theme.fg }}
        >
          <div className="p-8 md:p-12">
            <p className="text-[13px] font-semibold opacity-60">{next.kicker}</p>
            <p className="mt-3 font-display text-[clamp(36px,5vw,72px)] leading-[0.98]">{next.title}</p>
            <span className="mt-8 inline-flex items-center gap-2 text-[16px] font-semibold">
              Keep reading <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden md:aspect-auto">
            <div className="absolute inset-0 transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]">
              <ProjectCover project={next} />
            </div>
          </div>
        </Link>
      </section>
    </PageTransition>
  )
}

function Section({ id, n, title, children }) {
  return (
    <section id={id} className="scroll-mt-28">
      <Reveal>
        <p className="text-[13px] font-semibold tabular-nums text-leaf">{n}</p>
        <h2 className="mt-2 text-[clamp(28px,3.4vw,42px)] font-medium leading-[1.08] tracking-[-0.02em]">{title}</h2>
      </Reveal>
      <Reveal className="mt-6" delay={0.05}>
        {children}
      </Reveal>
    </section>
  )
}
