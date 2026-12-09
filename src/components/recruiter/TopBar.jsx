import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from 'framer-motion'
import { navLinks, profile } from '../../data/portfolioData'
import { rc } from '../../data/recruiterData'
import { useToast } from '../../hooks/ToastProvider'
import Avatar from '../gate/Avatar'
import { EASE, useResume } from './ui'

/** Top bar that sits over the hero (not fixed). */
export function TopBar() {
  const { copyEmail } = useToast()
  const resume = useResume()
  const [open, setOpen] = useState(false)
  return (
    <header className="absolute inset-x-0 top-0 z-40">
      <div className="mx-auto flex max-w-[1240px] items-center gap-3 px-4 py-4 md:px-14 md:py-6">
        <Link to="/who" className="group flex items-center gap-2.5 rounded-full bg-white/70 py-1.5 pl-1.5 pr-3.5 text-[13px] font-semibold ring-1 ring-ink/[0.08] backdrop-blur" aria-label="Switch pass">
          <span className="relative flex h-7 w-9" aria-hidden>
            <span className="absolute left-0 top-1 h-5 w-7 rotate-[-8deg] rounded-[5px] bg-ink/15 transition-transform group-hover:-rotate-[14deg]" />
            <span className="absolute left-1 top-0.5 h-5 w-7 rotate-[4deg] rounded-[5px] bg-leaf/50 transition-transform group-hover:rotate-[10deg]" />
            <span className="absolute left-2 top-1 flex h-5 w-7 items-center justify-center rounded-[5px] bg-lime text-[9px] font-black">R</span>
          </span>
          <span className="text-ink/45">Viewing as</span> Recruiter
        </Link>
        <nav className="ml-auto hidden items-center gap-1 md:flex" aria-label="Main">
          {navLinks.map((l) => (
            <Link key={l.to} to={l.to} className="rounded-full px-3 py-2 text-[14px] font-semibold text-ink/70 transition-colors hover:bg-ink/[0.05] hover:text-ink">{l.label}</Link>
          ))}
          <span className="mx-2 h-5 w-px bg-ink/15" aria-hidden />
          <a href={rc.resume} onClick={resume} className="rounded-full px-3 py-2 text-[14px] font-semibold text-ink/70 hover:text-ink">Résumé</a>
          <button type="button" onClick={copyEmail} className="rounded-full bg-ink px-4 py-2 text-[14px] font-semibold text-white transition-transform hover:-translate-y-0.5">Say hi</button>
        </nav>
        <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label="Menu" className="ml-auto flex h-10 w-10 items-center justify-center rounded-full bg-white/80 ring-1 ring-ink/10 md:hidden">
          <span className="relative block h-3 w-4" aria-hidden>
            <span className={`absolute left-0 h-[2px] w-4 rounded bg-ink transition-transform ${open ? 'top-[5px] rotate-45' : 'top-0'}`} />
            <span className={`absolute left-0 h-[2px] w-4 rounded bg-ink transition-transform ${open ? 'top-[5px] -rotate-45' : 'top-[10px]'}`} />
          </span>
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25, ease: EASE }}
            className="mx-4 rounded-3xl bg-white p-3 shadow-[0_24px_48px_-24px_rgba(0,0,0,0.3)] ring-1 ring-ink/[0.08] md:hidden"
          >
            {navLinks.map((l) => (
              <Link key={l.to} to={l.to} className="block rounded-2xl px-4 py-3 text-[16px] font-semibold hover:bg-ink/[0.04]">{l.label}</Link>
            ))}
            <div className="mt-2 flex gap-2 border-t border-ink/[0.06] pt-3">
              <a href={rc.resume} onClick={resume} className="flex-1 rounded-full py-3 text-center text-[15px] font-semibold ring-1 ring-ink/15">Résumé</a>
              <button type="button" onClick={copyEmail} className="flex-1 rounded-full bg-ink py-3 text-[15px] font-semibold text-white">Say hi</button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}

const SECTIONS = [
  ['reel', 'The reel'],
  ['experience', 'Experience'],
  ['moves', 'Why the moves'],
  ['skills', 'Skills'],
  ['education', 'Education'],
  ['certifications', 'Certifications'],
  ['impact', 'The work'],
  ['playground', 'Leave your mark'],
  ['contact', 'Let’s talk'],
]

/** Floating pill that appears once the hero is scrolled past. */
export function FloatingBar() {
  const { copyEmail } = useToast()
  const resume = useResume()
  const { scrollY, scrollYProgress } = useScroll()
  const ring = useSpring(scrollYProgress, { stiffness: 200, damping: 30 })
  const [shown, setShown] = useState(false)
  const [where, setWhere] = useState(rc.role)

  useMotionValueEvent(scrollY, 'change', (y) => setShown(y > window.innerHeight * 0.8))

  useEffect(() => {
    const els = SECTIONS.map(([id]) => document.getElementById(id)).filter(Boolean)
    if (!els.length) return
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (hit) setWhere(SECTIONS.find(([id]) => id === hit.target.id)?.[1] ?? rc.role)
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: [0, 0.25, 0.5] },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <AnimatePresence>
      {shown && (
        <motion.div
          initial={{ y: 90, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 90, opacity: 0 }} transition={{ type: 'spring', stiffness: 320, damping: 30 }}
          className="fixed inset-x-0 bottom-4 z-50 flex justify-center px-3 md:bottom-6"
        >
          <div className="flex w-full max-w-[460px] items-center gap-3 rounded-full bg-ink/90 py-1.5 pl-1.5 pr-1.5 text-white shadow-[0_20px_40px_-16px_rgba(0,0,0,0.5)] backdrop-blur">
            <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="relative h-11 w-11 shrink-0" aria-label="Back to top">
              <svg viewBox="0 0 44 44" className="absolute inset-0 -rotate-90" aria-hidden>
                <circle cx="22" cy="22" r="20" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="2.5" />
                <motion.circle cx="22" cy="22" r="20" fill="none" stroke="#D6FF3D" strokeWidth="2.5" strokeLinecap="round" style={{ pathLength: ring }} />
              </svg>
              <span className="absolute inset-[4px] overflow-hidden rounded-full bg-mint">
                <Avatar variant="face" className="h-full w-full" />
              </span>
            </button>
            <span className="min-w-0 flex-1 leading-tight">
              <span className="block truncate text-[14px] font-semibold">{profile.name}</span>
              <AnimatePresence mode="wait" initial={false}>
                <motion.span key={where} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.2 }} className="block truncate text-[12px] text-white/55">
                  {where}
                </motion.span>
              </AnimatePresence>
            </span>
            <a href={rc.resume} onClick={resume} className="hidden rounded-full px-3 py-2.5 text-[13px] font-semibold text-white/80 hover:text-white sm:block">Résumé ↓</a>
            <button type="button" onClick={copyEmail} className="rounded-full bg-lime px-4 py-2.5 text-[13px] font-bold text-ink">Say hi</button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
