import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, animate, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { caseStudies, profile, socials } from '../../data/portfolioData'
import { certs, education, orgs, rc, skills, teams, thinking } from '../../data/recruiterData'
import { useToast } from '../../hooks/ToastProvider'
import ProjectCover from '../ProjectCover'
import { EASE, OrgMark, useResume } from './ui'

const study = (slug) => caseStudies.find((c) => c.slug === slug)

/* ------------------------------------------------------------------ */
/*  At a glance                                                        */
/* ------------------------------------------------------------------ */
function GlanceItem({ i, n, p, children }) {
  const at = (i / n) * 0.6
  const opacity = useTransform(p, [at, at + 0.4], [0, 1])
  const y = useTransform(p, [at, at + 0.4], [16, 0])
  return <motion.div style={{ opacity, y }}>{children}</motion.div>
}
export function Glance() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 95%', 'start 55%'] })
  const line = useTransform(scrollYProgress, [0, 0.7], [0, 1])
  return (
    <section className="bg-mint">
      <div className="mx-auto max-w-[1240px] px-4 md:px-14">
        <div ref={ref} className="relative">
          <motion.span aria-hidden className="absolute inset-x-0 top-0 h-px origin-left bg-ink/15" style={reduce ? undefined : { scaleX: line }} />
          <dl className="grid grid-cols-2 gap-x-6 gap-y-5 pb-12 pt-6 md:grid-cols-5">
            {rc.glance.map((g, i) => {
              const body = (
                <>
                  <dt className="font-display text-[13px] uppercase tracking-[0.05em] text-ink/45">{g.label}</dt>
                  <dd className="mt-1 text-[15px] font-bold leading-snug">{g.value}</dd>
                </>
              )
              return (
                <div key={g.label} className={i === rc.glance.length - 1 ? 'col-span-2 md:col-span-1' : ''}>
                  {reduce ? body : <GlanceItem i={i} n={rc.glance.length} p={scrollYProgress}>{body}</GlanceItem>}
                </div>
              )
            })}
          </dl>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  Experience accordion                                               */
/* ------------------------------------------------------------------ */
export function Experience() {
  const reduce = useReducedMotion()
  const [open, setOpen] = useState(orgs[0].org)
  return (
    <ol className="relative">
      <span className="absolute bottom-6 left-[7px] top-6 w-px bg-ink/[0.12] md:left-[9px]" aria-hidden />
      {orgs.map((o, idx) => {
        const isOpen = open === o.org
        const id = `exp-${o.org.replace(/\W+/g, '-').toLowerCase()}`
        const n = o.projects.length
        return (
          <motion.li
            key={o.org}
            className="relative pl-7 md:pl-9"
            initial={reduce ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.45, delay: Math.min(idx, 4) * 0.04, ease: EASE }}
          >
            <span className="absolute left-0 top-[34px] flex h-[15px] w-[15px] items-center justify-center md:left-[2px]" aria-hidden>
              {o.current && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime/70" />}
              <span className={`relative h-[11px] w-[11px] rounded-full ring-[3px] ring-white ${o.current ? 'bg-ink' : isOpen ? 'bg-ink' : 'bg-ink/25'}`} />
            </span>
            <div className={`rounded-3xl transition-colors duration-300 ${isOpen ? 'bg-mint/60 ring-1 ring-leaf/[0.08]' : '[@media(hover:hover)]:hover:bg-ink/[0.025]'}`}>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={id}
                onClick={() => setOpen(isOpen ? null : o.org)}
                className="group flex w-full items-center gap-4 rounded-3xl px-3 py-4 text-left outline-none focus-visible:ring-2 focus-visible:ring-ink md:px-4"
              >
                <OrgMark initials={o.initials} color={o.color} size={44} radius={12} />
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-2">
                    <span className="truncate text-[19px] font-semibold leading-tight md:text-[21px]">{o.org}</span>
                    {o.current && <span className="hidden shrink-0 rounded-full bg-lime px-2 py-0.5 text-[11px] font-semibold sm:inline">Current</span>}
                  </span>
                  <span className="mt-0.5 block truncate text-[14px] text-ink/55">
                    <span className="font-medium text-ink/75">{o.role}</span>
                    <span className="hidden sm:inline"> · {o.location}</span>
                  </span>
                  <span className="mt-0.5 block truncate text-[12px] tabular-nums text-ink/45 sm:hidden">{[o.current && 'Current', o.years].filter(Boolean).join(' · ')}</span>
                </span>
                <span className="hidden w-[150px] shrink-0 text-right sm:block">
                  <span className="block text-[14px] font-semibold tabular-nums text-ink/80">{o.years}</span>
                  {n > 0 && <span className="block text-[12.5px] text-ink/45">{n} {n === 1 ? 'project' : 'projects'}</span>}
                </span>
                <span
                  className={`flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-full px-3 text-[13px] font-semibold transition-[background-color,color] duration-300 ${
                    isOpen ? 'bg-ink text-white' : 'bg-white text-ink/65 ring-1 ring-ink/10 [@media(hover:hover)]:group-hover:bg-ink [@media(hover:hover)]:group-hover:text-white'
                  }`}
                  aria-hidden
                >
                  <span className="hidden md:inline">{isOpen ? 'Close' : n ? 'Projects' : 'More'}</span>
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
                    <path d="M2.5 4.5 6 8l3.5-3.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={id}
                    initial={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                    animate={reduce ? { opacity: 1 } : { height: 'auto', opacity: 1 }}
                    exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: EASE }}
                    className="overflow-hidden"
                  >
                    <div className="px-3 pb-5 md:px-4 md:pl-[76px]">
                      <ul className="space-y-3">
                        {o.roles.map((r) => (
                          <li key={r.title + r.when}>
                            <p className="flex flex-wrap items-baseline gap-x-2 text-[15px] font-semibold">
                              {r.title} <span className="text-[13px] font-medium tabular-nums text-ink/45">{r.when}</span>
                            </p>
                            <p className="mt-1 max-w-[70ch] text-[14.5px] leading-relaxed text-ink/65">{r.body}</p>
                          </li>
                        ))}
                      </ul>
                      {n > 0 && (
                        <div className="mt-5 divide-y divide-ink/[0.06] overflow-hidden rounded-2xl bg-white shadow-[0_1px_2px_rgba(15,46,34,0.05),0_12px_28px_-22px_rgba(15,46,34,0.3)] ring-1 ring-ink/[0.06]">
                          {o.projects.map((slug) => {
                            const c = study(slug)
                            return (
                              <Link key={slug} to={`/work/${slug}`} className="group flex items-center gap-3 px-3 py-3 hover:bg-ink/[0.025]">
                                <span className="relative block aspect-[16/11] w-16 shrink-0 overflow-hidden rounded-lg ring-1 ring-ink/10">
                                  <ProjectCover project={c} />
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block truncate text-[15px] font-semibold">{c.title}</span>
                                  <span className="block truncate text-[13px] text-ink/50">{c.tagline}</span>
                                </span>
                                <span className="text-ink/40 transition-transform group-hover:translate-x-1" aria-hidden>→</span>
                              </Link>
                            )
                          })}
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.li>
        )
      })}
    </ol>
  )
}

/* ------------------------------------------------------------------ */
/*  Product thinking                                                   */
/* ------------------------------------------------------------------ */
export function Thinking() {
  const [active, setActive] = useState(0)
  return (
    <section className="bg-forest text-white">
      <div className="mx-auto max-w-[1240px] px-4 py-14 md:px-14 md:py-20">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="font-display text-[15px] uppercase tracking-[0.05em] text-lime">Product thinking</p>
            <p className="mt-2 font-display text-[clamp(36px,5vw,64px)] leading-[0.95]">
              Beyond the <span className="text-lime">happy path</span>
            </p>
          </div>
          <Link to="/about" className="link-wipe text-[17px] font-bold text-lime">See how I think →</Link>
        </div>
        <p className="mt-5 max-w-[58ch] text-[17px] leading-relaxed text-white/70">{thinking.lead}</p>
        <div className="mt-10 grid gap-4 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.6fr)] md:gap-8">
          <ul className="flex gap-2 overflow-x-auto no-scrollbar md:flex-col md:justify-center">
            {thinking.cards.map((c, i) => (
              <li key={c.k}>
                <button
                  type="button"
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  className={`flex w-full items-center gap-3 whitespace-nowrap rounded-full px-4 py-2.5 text-left text-[15px] font-semibold transition-colors ${
                    active === i ? 'bg-lime text-forest' : 'bg-white/[0.06] text-white/75 hover:bg-white/10'
                  }`}
                >
                  <span className="font-mono text-[12px] opacity-60">0{i + 1}</span> {c.title}
                </button>
              </li>
            ))}
          </ul>
          <div className="relative min-h-[240px] overflow-hidden rounded-3xl bg-white/[0.06] p-7 ring-1 ring-white/10 md:p-10">
            <AnimatePresence mode="wait">
              <motion.div key={active} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35, ease: EASE }}>
                <p className="font-display text-[clamp(64px,9vw,128px)] leading-none text-lime/90">{thinking.cards[active].k}</p>
                <p className="mt-4 text-[clamp(22px,2.4vw,30px)] font-semibold">{thinking.cards[active].title}</p>
                <p className="mt-2 max-w-[44ch] text-[17px] leading-relaxed text-white/70">{thinking.cards[active].body}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  Skills                                                             */
/* ------------------------------------------------------------------ */
const ICONS = {
  product: <><rect x="4" y="3" width="16" height="18" rx="3" /><path d="M8 8h8M8 12h5" /></>,
  system: <><rect x="3" y="3" width="8" height="8" rx="2" /><rect x="13" y="3" width="8" height="8" rx="2" /><rect x="3" y="13" width="8" height="8" rx="2" /><circle cx="17" cy="17" r="4" /></>,
  lead: <><circle cx="9" cy="8" r="3" /><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" /><path d="M16 5.5a3 3 0 0 1 0 5.5M18 14c2 .7 3 2.6 3 6" /></>,
  motion: <><path d="M4 12c3-6 6-6 8 0s5 6 8 0" /><circle cx="4" cy="12" r="1.5" /></>,
  code: <><path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" /></>,
}
function SkillCount({ icon, n }) {
  const reduce = useReducedMotion()
  const [v, setV] = useState(reduce ? n : 0)
  return (
    <motion.span
      className="mt-1 flex aspect-square w-full flex-col justify-between rounded-[18px] bg-mint p-3 ring-1 ring-leaf/10 md:rounded-[26px] md:p-5"
      initial={reduce ? false : { opacity: 0, scale: 0.9, y: 16 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.6, ease: EASE }}
      onViewportEnter={() => {
        if (reduce) return
        animate(0, n, { duration: 0.9, delay: 0.2, ease: 'easeOut', onUpdate: (x) => setV(Math.round(x)) })
      }}
      aria-hidden
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5 md:h-7 md:w-7" fill="none" stroke="#0B6B45" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        {ICONS[icon]}
      </svg>
      <span className="flex items-baseline gap-1.5">
        <span className="font-display text-[26px] leading-none tabular-nums text-leaf md:text-[48px]">{v}</span>
        <span className="hidden text-[13px] font-medium text-ink/45 md:inline">skills</span>
      </span>
    </motion.span>
  )
}
export function Skills() {
  const reduce = useReducedMotion()
  return (
    <div>
      {skills.map((g, i) => (
        <div key={g.group} className="grid grid-cols-[72px_1fr] items-start gap-5 border-t border-ink/10 py-8 first:border-t-0 md:grid-cols-[148px_1fr] md:gap-12 md:py-12">
          <SkillCount icon={g.icon} n={g.items.length} />
          <div className="min-w-0">
            <h3 className={`font-display text-[clamp(22px,2.4vw,32px)] leading-tight ${i % 2 ? 'text-ink' : 'text-leaf'}`}>{g.group}</h3>
            <ul className="mt-4 flex flex-wrap gap-1.5">
              {g.items.map((it, k) => (
                <motion.li
                  key={it}
                  className="rounded-full px-3 py-1.5 text-[13px] font-medium text-ink/75 ring-1 ring-ink/15"
                  initial={reduce ? false : { opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: 0.1 + k * 0.03, ease: EASE }}
                >
                  {it}
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Education                                                          */
/* ------------------------------------------------------------------ */
export function Education() {
  const reduce = useReducedMotion()
  const r = 30
  const c = 2 * Math.PI * r
  return (
    <div className="relative overflow-hidden rounded-3xl bg-mint p-5 md:p-8">
      <div className="flex flex-wrap items-start justify-between gap-6">
        <div className="min-w-0">
          <p className="text-[13px] font-medium text-leaf">{education.years}</p>
          <p className="mt-1.5 text-[clamp(24px,2.6vw,32px)] font-medium leading-tight tracking-[-0.02em]">{education.degree}</p>
          <p className="mt-1.5 text-[15px] text-ink/70">
            {education.school} <span className="text-ink/35">·</span> <span className="text-ink/55">{education.note}</span>
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="relative block h-[76px] w-[76px] shrink-0">
            <svg viewBox="0 0 72 72" className="h-full w-full -rotate-90" aria-hidden>
              <circle cx="36" cy="36" r={r} fill="none" stroke="rgba(11,107,69,0.14)" strokeWidth="5" />
              <motion.circle
                cx="36" cy="36" r={r} fill="none" stroke="#0B6B45" strokeWidth="5" strokeLinecap="round" strokeDasharray={c}
                initial={reduce ? false : { strokeDashoffset: c }}
                whileInView={{ strokeDashoffset: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
              />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center text-[19px] font-semibold tabular-nums tracking-[-0.02em]">4/4</span>
          </span>
          <span className="text-[13px] leading-tight text-ink/55">
            <b className="block text-[15px] font-semibold text-ink">Years</b>completed
          </span>
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Certifications                                                     */
/* ------------------------------------------------------------------ */
function CertList({ title, items, mark }) {
  const reduce = useReducedMotion()
  const sorted = [...items].sort((a, b) => b.year.localeCompare(a.year))
  return (
    <section className="rounded-3xl bg-mint p-5 md:p-7">
      <h3 className="flex items-center gap-2.5 text-[15px] font-semibold">
        <span className={`flex h-7 w-7 items-center justify-center rounded-lg text-[13px] ${mark === '★' ? 'bg-forest text-lime' : 'bg-white text-leaf ring-1 ring-ink/[0.06]'}`} aria-hidden>{mark}</span>
        {title}
        <span className="text-[13px] font-medium text-ink/40">{items.length}</span>
      </h3>
      <ol className="mt-4 divide-y divide-ink/[0.08]">
        {sorted.map((o, k) => (
          <motion.li
            key={o.title}
            className="grid grid-cols-[44px_minmax(0,1fr)] items-baseline gap-x-3 py-3"
            initial={reduce ? false : { opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ delay: 0.08 + k * 0.07, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="text-[13px] font-medium tabular-nums text-ink/40">{o.year}</span>
            <span className="min-w-0">
              <span className="block text-[15px] font-medium leading-snug">{o.title}</span>
              <span className="mt-0.5 block text-[13px] text-ink/50">{o.issuer}</span>
            </span>
          </motion.li>
        ))}
      </ol>
    </section>
  )
}
export function Certifications() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <CertList title="Google UX Design" items={certs.ux} mark="✓" />
      <CertList title="Google Project Management" items={certs.pm} mark="★" />
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Impact — teams → projects                                          */
/* ------------------------------------------------------------------ */
export function ImpactWork() {
  const total = teams.reduce((n, t) => n + t.slugs.length, 0)
  const [ti, setTi] = useState(0)
  const team = teams[ti]
  const [sel, setSel] = useState(team.slugs[0])
  const current = study(team.slugs.includes(sel) ? sel : team.slugs[0])
  const pick = (k) => {
    if (k === ti) return
    setTi(k)
    setSel(teams[k].slugs[0])
  }
  return (
    <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
      <p className="text-[15px] text-ink/60">
        <b className="font-semibold text-ink">{total} projects</b> across <b className="font-semibold text-ink">{teams.length} teams</b> — newest first.
      </p>
      <div className="-mx-4 mt-4 overflow-x-auto px-4 no-scrollbar md:mx-0 md:px-0">
        <ul className="flex w-max gap-1.5 md:w-auto md:flex-wrap" role="tablist" aria-label="Teams">
          {teams.map((t, k) => {
            const on = k === ti
            return (
              <li key={t.name}>
                <button
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => pick(k)}
                  className={`flex min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded-full py-1.5 pl-1.5 pr-3 text-[13.5px] font-semibold outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 ${
                    on ? 'bg-ink text-white' : 'bg-ink/[0.05] text-ink/70 hover:bg-ink/[0.09] hover:text-ink'
                  }`}
                >
                  <OrgMark initials={t.initials} color={t.color} size={26} radius={13} />
                  {t.name}
                  <span className={`text-[12px] tabular-nums ${on ? 'text-white/55' : 'text-ink/40'}`}>{t.slugs.length}</span>
                </button>
              </li>
            )
          })}
        </ul>
      </div>
      <div className="mt-6 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-ink/15 pb-3">
        <p className="text-[14px] text-ink/55">{team.role}</p>
        <Link to={`/work/${team.slugs[0]}`} className="text-[14px] font-semibold text-ink/70 hover:text-ink">About my work at {team.name} →</Link>
      </div>
      <div className="md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] md:gap-10">
        <AnimatePresence mode="wait" initial={false}>
          <motion.ol key={team.name} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
            {team.slugs.map((slug, g) => {
              const c = study(slug)
              const on = slug === current.slug
              return (
                <motion.li key={slug} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(g, 8) * 0.03, duration: 0.35 }}>
                  <Link
                    to={`/work/${slug}`}
                    onMouseEnter={() => setSel(slug)}
                    onFocus={() => setSel(slug)}
                    className="group relative isolate grid grid-cols-[64px_minmax(0,1fr)_auto] items-center gap-3 border-b border-ink/10 py-3 outline-none focus-visible:bg-ink/[0.04] md:grid-cols-[28px_minmax(0,1fr)_auto] md:py-3.5"
                  >
                    {on && (
                      <motion.span layoutId={`work-on-${team.name}`} className="pointer-events-none absolute -inset-x-3 inset-y-0 -z-10 hidden rounded-xl bg-ink/[0.045] md:block" transition={{ type: 'spring', stiffness: 420, damping: 36 }} aria-hidden>
                        <span className="absolute inset-y-3 left-0 w-[3px] rounded-full bg-ink" />
                      </motion.span>
                    )}
                    <span className="relative block aspect-[16/11] overflow-hidden rounded-lg ring-1 ring-ink/10 md:hidden">
                      <ProjectCover project={c} />
                    </span>
                    <span className={`hidden text-[13px] tabular-nums transition-colors md:block ${on ? 'text-ink' : 'text-ink/35'}`}>{String(g + 1).padStart(2, '0')}</span>
                    <span className="min-w-0">
                      <span className={`block truncate text-[16px] font-semibold leading-snug transition-colors md:text-[17px] ${on ? 'text-ink' : 'md:text-ink/70'}`}>{c.title}</span>
                      <span className="block truncate text-[13px] text-ink/50">{c.tagline}</span>
                    </span>
                    <span className={`text-[12px] transition-[transform,opacity] duration-200 ${on ? 'translate-x-0 text-ink md:opacity-100' : 'text-ink/40 md:-translate-x-1 md:opacity-0'}`} aria-hidden>→</span>
                  </Link>
                </motion.li>
              )
            })}
          </motion.ol>
        </AnimatePresence>
        <div className="hidden self-start pt-4 md:sticky md:top-24 md:block">
          <Link to={`/work/${current.slug}`} className="group block outline-none" tabIndex={-1}>
            <span className="relative block aspect-[16/11] overflow-hidden rounded-2xl ring-1 ring-ink/10">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span key={current.slug} className="absolute inset-0" initial={{ opacity: 0, scale: 1.03 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
                  <ProjectCover project={current} />
                </motion.span>
              </AnimatePresence>
            </span>
            <span className="mt-3 block text-[15px] font-semibold">{current.title}</span>
            <span className="mt-0.5 block text-[14px] leading-snug text-ink/55">{current.impact}</span>
            <span className="mt-2 inline-flex items-center gap-1 text-[14px] font-semibold text-leaf">Read the case study <span className="transition-transform group-hover:translate-x-1">→</span></span>
          </Link>
        </div>
      </div>
    </motion.div>
  )
}

/* ------------------------------------------------------------------ */
/*  Playground — "Leave your mark" doodle board                        */
/* ------------------------------------------------------------------ */
const INKS = ['#1D1D1F', '#0B6B45', '#F9452D', '#B79A34']
function DoodleBoard() {
  const cv = useRef(null)
  const [color, setColor] = useState(INKS[0])
  const [strokes, setStrokes] = useState(0)
  const draw = useRef({ on: false, last: null })
  const { show } = useToast()

  useEffect(() => {
    const c = cv.current
    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const r = c.getBoundingClientRect()
      const snapshot = c.width ? c.toDataURL() : null
      c.width = r.width * dpr
      c.height = r.height * dpr
      const ctx = c.getContext('2d')
      ctx.scale(dpr, dpr)
      if (snapshot) {
        const img = new Image()
        img.onload = () => ctx.drawImage(img, 0, 0, r.width, r.height)
        img.src = snapshot
      }
    }
    size()
    const ro = new ResizeObserver(size)
    ro.observe(c)
    return () => ro.disconnect()
  }, [])

  const pt = (e) => {
    const r = cv.current.getBoundingClientRect()
    return { x: e.clientX - r.left, y: e.clientY - r.top }
  }
  const down = (e) => {
    cv.current.setPointerCapture(e.pointerId)
    draw.current = { on: true, last: pt(e) }
    setStrokes((s) => s + 1)
  }
  const move = (e) => {
    if (!draw.current.on) return
    const p = pt(e)
    const ctx = cv.current.getContext('2d')
    ctx.strokeStyle = color
    ctx.lineWidth = 4
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.beginPath()
    ctx.moveTo(draw.current.last.x, draw.current.last.y)
    ctx.lineTo(p.x, p.y)
    ctx.stroke()
    draw.current.last = p
  }
  const up = () => (draw.current.on = false)
  const clear = () => {
    const c = cv.current
    c.getContext('2d').clearRect(0, 0, c.width, c.height)
    setStrokes(0)
  }
  const save = () => {
    const a = document.createElement('a')
    a.href = cv.current.toDataURL('image/png')
    a.download = 'doodle-for-zeeshan.png'
    a.click()
    show('Saved! Email it to me — I’d love to see it')
  }

  return (
    <div className="overflow-hidden rounded-[26px] bg-white shadow-[0_30px_60px_-36px_rgba(0,0,0,0.35)] ring-1 ring-ink/[0.08]">
      <div className="flex flex-wrap items-center gap-2 border-b border-ink/[0.06] px-4 py-3">
        <span className="text-[13px] font-semibold text-ink/60">✎ hold & drag to sketch</span>
        <span className="ml-auto flex items-center gap-1.5">
          {INKS.map((k) => (
            <button key={k} type="button" onClick={() => setColor(k)} aria-label={`Ink ${k}`} className={`h-6 w-6 rounded-full transition-transform ${color === k ? 'scale-110 ring-2 ring-ink ring-offset-2' : 'hover:scale-110'}`} style={{ background: k }} />
          ))}
        </span>
        <button type="button" onClick={clear} className="rounded-full border border-ink/15 px-3 py-1 text-[12px] font-bold text-ink/70 hover:bg-ink/[0.04]">Clear</button>
        <button type="button" onClick={save} disabled={!strokes} className="rounded-full bg-ink px-3 py-1 text-[12px] font-bold text-white disabled:opacity-30">Save PNG</button>
      </div>
      <div className="relative h-[420px] md:h-[520px]" style={{ backgroundImage: 'radial-gradient(rgba(29,29,31,0.12) 1px, transparent 1.2px)', backgroundSize: '22px 22px' }}>
        <canvas ref={cv} className="absolute inset-0 h-full w-full cursor-crosshair touch-none" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} aria-label="Doodle board" />
        {!strokes && <p className="pointer-events-none absolute inset-0 flex items-center justify-center font-hand text-[clamp(28px,3vw,40px)] text-ink/25">draw me a product idea…</p>}
      </div>
    </div>
  )
}
export function Playground() {
  const { copyEmail } = useToast()
  return (
    <section id="playground" className="bg-white px-4 pb-20 pt-10 md:px-10">
      <div className="mx-auto max-w-[1240px]">
        <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,420px)] md:items-end">
          <div>
            <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-ink/40">Before you go</p>
            <p className="mt-2 text-[clamp(36px,5vw,64px)] font-semibold leading-[1.02] tracking-[-0.03em]">Leave your mark</p>
            <p className="mt-4 max-w-[46ch] text-[17px] leading-relaxed text-ink/60">Most portfolios end with a contact form. This one ends with a sketchbook.</p>
          </div>
          <div className="rounded-2xl bg-ink/[0.03] p-2 ring-1 ring-ink/[0.06]">
            <div className="flex items-center gap-3 rounded-xl px-3 py-2.5">
              <span className="text-[20px]" aria-hidden>🎨</span>
              <span className="text-[14px] font-semibold">Sketch, save, send it over</span>
              <span className="ml-auto hidden text-[12px] text-ink/40 sm:inline">PNG</span>
            </div>
          </div>
        </div>
        <div className="mt-10">
          <DoodleBoard />
        </div>
        <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-3xl bg-ink/[0.04] p-6 md:flex-row md:items-center md:p-8">
          <div>
            <p className="text-[clamp(22px,2.4vw,30px)] font-semibold leading-tight">Done playing?</p>
            <p className="mt-1 text-[15px] text-ink/60">I reply to every message — usually within a day.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={copyEmail} className="rounded-full bg-ink px-5 py-3 text-[15px] font-semibold text-white transition-transform hover:-translate-y-0.5">Say hi</button>
            <Link to="/work" className="rounded-full bg-white px-5 py-3 text-[15px] font-semibold ring-1 ring-ink/15 transition-transform hover:-translate-y-0.5">See the work</Link>
          </div>
        </div>
        <p className="mt-8 text-center text-[13px] text-ink/40">Designed &amp; built by {profile.name}</p>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  Let's talk                                                         */
/* ------------------------------------------------------------------ */
export function Contact() {
  const { copyEmail } = useToast()
  const resume = useResume()
  const link = (l) => socials.find((s) => s.label === l)?.href
  return (
    <footer id="contact" className="bg-ink text-white">
      <div className="mx-auto max-w-[1240px] px-4 py-16 md:px-14 md:py-24">
        <p className="font-display text-[clamp(40px,6vw,88px)] leading-[0.95]">Hiring? Let’s talk.</p>
        <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-[18px] font-semibold md:text-[21px]">
          <button type="button" onClick={copyEmail} className="link-wipe">{profile.email}</button>
          <a href={profile.phoneHref} className="link-wipe">{profile.phone}</a>
          <a href={link('LinkedIn')} target="_blank" rel="noreferrer" className="link-wipe">LinkedIn</a>
          <a href={link('Behance')} target="_blank" rel="noreferrer" className="link-wipe">Behance</a>
          <a href={rc.resume} onClick={resume} className="link-wipe">Résumé (PDF)</a>
        </div>
      </div>
    </footer>
  )
}
