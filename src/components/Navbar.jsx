import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { navLinks, profile, socials } from '../data/portfolioData'
import { useToast } from '../hooks/ToastProvider'
import { EASE } from './Reveal'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()
  const { copyEmail } = useToast()

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <header className="pointer-events-none fixed inset-x-3 top-[max(10px,env(safe-area-inset-top))] z-[90] flex justify-center md:top-5">
        <motion.nav
          aria-label="Primary"
          initial={{ y: -24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, ease: EASE, delay: 0.1 }}
          className={`pointer-events-auto flex w-full max-w-[1240px] items-center gap-2 rounded-full p-1.5 transition-[background-color,box-shadow] duration-300 md:w-auto md:max-w-none ${
            scrolled || open
              ? 'bg-white/85 shadow-[0_12px_32px_-18px_rgba(0,0,0,0.35)] ring-1 ring-black/[0.08] backdrop-blur-xl'
              : 'bg-white/70 ring-1 ring-black/[0.06] backdrop-blur-md'
          }`}
        >
          <Link to="/" className="flex min-w-0 flex-1 items-center gap-2.5 pl-0.5 md:flex-none md:pr-2" aria-label="Home">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink text-[13px] font-bold text-lime">
              {profile.initials}
            </span>
            <span className="min-w-0 leading-tight">
              <span className="block truncate whitespace-nowrap text-[14px] font-semibold">{profile.name}</span>
              <span className="block truncate whitespace-nowrap text-[11px] text-ink/45">Design Team Lead · Karachi</span>
            </span>
          </Link>

          <span className="hidden h-5 w-px bg-black/10 md:block" />

          <ul className="hidden items-center md:flex">
            {navLinks.map((l) => (
              <li key={l.to}>
                <NavLink
                  to={l.to}
                  className={({ isActive }) =>
                    `relative block whitespace-nowrap rounded-full px-3.5 py-2 text-[14px] font-medium transition-colors ${
                      isActive ? 'text-white' : 'text-ink/70 hover:bg-black/[0.04] hover:text-ink'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <motion.span
                          layoutId="nav-pill"
                          className="absolute inset-0 rounded-full bg-ink"
                          transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        />
                      )}
                      <span className="relative">{l.label}</span>
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={copyEmail}
            className="hidden h-9 shrink-0 items-center rounded-full bg-lime px-4 text-[14px] font-semibold text-ink transition-transform hover:-translate-y-px md:flex"
          >
            Say hi
          </button>

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="flex h-9 items-center gap-2 rounded-full bg-ink px-3.5 text-[13px] font-semibold text-white md:hidden"
          >
            <span className="relative block h-2.5 w-4">
              <span className={`absolute left-0 h-[1.5px] w-full bg-current transition-transform duration-300 ${open ? 'top-1 rotate-45' : 'top-0'}`} />
              <span className={`absolute left-0 h-[1.5px] w-full bg-current transition-transform duration-300 ${open ? 'top-1 -rotate-45' : 'bottom-0'}`} />
            </span>
            {open ? 'Close' : 'Menu'}
          </button>
        </motion.nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[80] flex flex-col overflow-y-auto bg-mint px-6 pb-10 pt-28 md:hidden"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <ul className="space-y-1">
              {[{ to: '/', label: 'Home' }, ...navLinks, { to: '/recruiter', label: 'Recruiter' }].map((l, i) => (
                <li key={l.to} className="overflow-hidden">
                  <motion.div
                    initial={{ y: '100%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.6, ease: EASE, delay: 0.12 + i * 0.05 }}
                  >
                    <NavLink
                      to={l.to}
                      end={l.to === '/'}
                      className={({ isActive }) =>
                        `font-display block text-[clamp(44px,13vw,64px)] leading-[1.05] ${isActive ? 'text-leaf' : 'text-ink'}`
                      }
                    >
                      {l.label}
                    </NavLink>
                  </motion.div>
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-10">
              <button onClick={copyEmail} className="w-full rounded-full bg-ink py-4 text-[16px] font-semibold text-white">
                Copy email
              </button>
              <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[15px] font-semibold">
                {socials.slice(0, 3).map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="link-wipe">{s.label}</a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
