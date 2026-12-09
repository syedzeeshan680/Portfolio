import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import PageTransition from '../components/PageTransition'
import Reveal, { EASE } from '../components/Reveal'
import CaseStudyCard from '../components/CaseStudyCard'
import { caseStudies, categories } from '../data/portfolioData'

export default function WorkPage() {
  const [filter, setFilter] = useState('all')
  const list = useMemo(
    () => (filter === 'all' ? caseStudies : caseStudies.filter((c) => c.categories.includes(filter))),
    [filter],
  )

  return (
    <PageTransition className="bg-white">
      <section className="mx-auto max-w-[1240px] px-4 pb-10 pt-28 md:px-14 md:pt-36">
        <Reveal className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
          <div>
            <p className="inline-flex items-center gap-1.5 text-[13px] font-medium text-ink/55">
              <span className="text-[19px] font-light leading-none">{'{'}</span> Work <span className="text-[19px] font-light leading-none">{'}'}</span>
            </p>
            <h1 className="mt-3 text-[clamp(30px,4vw,48px)] font-medium leading-[1.05] tracking-[-0.02em]">
              Case studies, <span className="text-leaf">from brief to shipped.</span>
            </h1>
            <p className="mt-2 text-[16px] text-ink/55">Filter by platform or craft.</p>
          </div>
        </Reveal>

        <div className="mt-7 -mx-4 overflow-x-auto px-4 no-scrollbar md:mx-0 md:px-0">
          <div role="tablist" aria-label="Filter case studies" className="flex w-max gap-0.5 rounded-full bg-ink/[0.045] p-1">
            {categories.map((c) => {
              const active = filter === c.id
              const count = c.id === 'all' ? caseStudies.length : caseStudies.filter((p) => p.categories.includes(c.id)).length
              return (
                <button
                  key={c.id}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(c.id)}
                  className={`relative inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 text-[14px] font-medium transition-colors ${active ? 'text-white' : 'text-ink/70 hover:text-ink'}`}
                >
                  {active && (
                    <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-ink" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />
                  )}
                  <span className="relative">{c.label}</span>
                  <span className={`relative flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] font-semibold ${active ? 'bg-lime text-ink' : 'bg-ink/[0.07]'}`}>{count}</span>
                </button>
              )
            })}
          </div>
        </div>

        <motion.div layout className="mt-10 grid gap-x-6 gap-y-14 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {list.map((p) => (
              <motion.div
                key={p.slug}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.5, ease: EASE }}
              >
                <CaseStudyCard project={p} index={caseStudies.indexOf(p)} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-24 flex flex-wrap items-end justify-between gap-6 border-t border-ink/10 pt-8">
          <div>
            <p className="text-[14px] text-ink/50">Thanks for looking!</p>
            <a href="https://behance.net/syedzeeshan680" target="_blank" rel="noreferrer" className="mt-1 inline-block text-[clamp(18px,2vw,24px)] font-semibold underline decoration-ink/20 underline-offset-4 hover:decoration-ink">
              More visuals on Behance ↗
            </a>
          </div>
        </div>
      </section>
    </PageTransition>
  )
}
