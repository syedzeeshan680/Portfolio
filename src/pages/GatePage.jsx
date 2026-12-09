import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Search, Contrast, LayoutGrid, Play, Pause, Volume2, VolumeX, Copy, MessageCircle, ArrowUpRight } from 'lucide-react'
import IdBadge from '../components/gate/IdBadge'
import PassTicket from '../components/gate/PassTicket'
import QuickJump from '../components/gate/QuickJump'
import Avatar from '../components/gate/Avatar'
import { gate, profile, socials } from '../data/portfolioData'
import { useToast } from '../hooks/ToastProvider'

const EASE = [0.16, 1, 0.3, 1]
const LAST_PASS_KEY = 'sz.last-pass'

function useKarachiClock() {
  const fmt = () =>
    new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Karachi' }).format(new Date()) + ' PKT'
  const [time, setTime] = useState(fmt)
  useEffect(() => {
    const id = setInterval(() => setTime(fmt()), 15_000)
    return () => clearInterval(id)
  }, [])
  return time
}

/** Tiny WebAudio blips — only played after the visitor turns sound on. */
function useBlip(enabled) {
  const ctx = useRef(null)
  return useCallback(
    (freq = 660, dur = 0.06) => {
      if (!enabled) return
      ctx.current ??= new (window.AudioContext || window.webkitAudioContext)()
      const c = ctx.current
      const o = c.createOscillator()
      const g = c.createGain()
      o.type = 'sine'
      o.frequency.value = freq
      g.gain.setValueAtTime(0.0001, c.currentTime)
      g.gain.exponentialRampToValueAtTime(0.06, c.currentTime + 0.01)
      g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + dur)
      o.connect(g).connect(c.destination)
      o.start()
      o.stop(c.currentTime + dur + 0.02)
    },
    [enabled],
  )
}

export default function GatePage() {
  const navigate = useNavigate()
  const clock = useKarachiClock()
  const { copyEmail } = useToast()
  const [access, setAccess] = useState({ state: 'idle' })
  const [dark, setDark] = useState(false)
  const [grid, setGrid] = useState(false)
  const [motionOn, setMotionOn] = useState(true)
  const [sound, setSound] = useState(false)
  const [jump, setJump] = useState(false)
  const [contact, setContact] = useState(false)
  const [swing, setSwing] = useState(0)
  const [lastPass] = useState(() => {
    try {
      return localStorage.getItem(LAST_PASS_KEY) || 'client'
    } catch {
      return 'client'
    }
  })
  const blip = useBlip(sound)
  const busy = useRef(false)

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setJump((v) => !v)
      }
      if (e.key === 'Escape') setContact(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const onHover = (p) => {
    if (busy.current) return
    setAccess({ state: 'ready', label: p.short })
    blip(520, 0.05)
  }
  const onLeave = () => !busy.current && setAccess({ state: 'idle' })
  const onSelect = (p) => {
    if (busy.current) return
    busy.current = true
    try {
      localStorage.setItem(LAST_PASS_KEY, p.id)
    } catch {
      /* private mode */
    }
    setAccess({ state: 'granted', label: p.short })
    blip(660, 0.07)
    setTimeout(() => blip(990, 0.12), 110)
    setTimeout(() => navigate(p.to), 750)
  }

  const ringPass = () => {
    setSwing((n) => n + 1)
    setContact((v) => !v)
    blip(780, 0.08)
  }

  const canvas = dark ? '#121413' : '#E5ECE7'
  const ink = dark ? 'text-[#EEF2EF]' : 'text-[#181A19]'
  const muted = dark ? 'text-[#EEF2EF]/60' : 'text-[#4A524D]'
  const sub = dark ? 'text-[#EEF2EF]/60' : 'text-[#555E58]'

  return (
    <main
      style={{ '--gate-bg': canvas, backgroundColor: canvas }}
      className={`relative flex min-h-screen w-full items-center justify-center overflow-x-hidden font-jakarta transition-colors duration-500 ${ink} ${motionOn ? '' : '[&_*]:!animate-none'}`}
    >
      {/* ---------------------------------------------- floating avatar */}
      <div className="fixed left-6 top-6 z-40">
        <motion.button
          type="button"
          onClick={ringPass}
          aria-label="Ring the pass and show contact options"
          aria-expanded={contact}
          className="block h-[38px] w-[38px] overflow-hidden rounded-full border-2 border-white shadow-md"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: EASE, delay: 0.6 }}
        >
          <Avatar />
        </motion.button>
        <AnimatePresence>
          {contact && (
            <motion.div
              className="absolute left-0 top-12 w-[250px] rounded-[18px] bg-white p-3 text-[#181A19] shadow-[0_24px_50px_-16px_rgba(0,0,0,0.35)] ring-1 ring-black/5"
              initial={{ opacity: 0, y: -6, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -4, scale: 0.98 }}
              transition={{ duration: 0.3, ease: EASE }}
            >
              <p className="px-1 text-[13px] font-semibold">{profile.name}</p>
              <p className="px-1 text-[11px] text-[#6B726E]">{profile.location} · replies within a day</p>
              <div className="mt-2.5 space-y-1">
                <ContactRow icon={Copy} label="Copy email" onClick={() => { copyEmail(); setContact(false) }} />
                <ContactRow icon={MessageCircle} label={`WhatsApp ${profile.phone}`} href={profile.whatsapp} />
                <ContactRow icon={ArrowUpRight} label="LinkedIn" href={socials.find((s) => s.label === 'LinkedIn')?.href} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ---------------------------------------------- grid overlay */}
      <AnimatePresence>
        {grid && (
          <motion.div className="pointer-events-none fixed inset-0 z-30" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} aria-hidden>
            <div className="mx-auto grid h-full max-w-[1160px] grid-cols-4 gap-6 px-6 lg:grid-cols-12 lg:px-10">
              {Array.from({ length: 12 }).map((_, i) => (
                <div key={i} className={`h-full bg-[#F9452D]/[0.07] ring-1 ring-inset ring-[#F9452D]/20 ${i >= 4 ? 'hidden lg:block' : ''}`} />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ---------------------------------------------- layout */}
      <div className="relative mx-auto grid w-full max-w-[1160px] grid-cols-1 items-center gap-12 px-6 lg:min-h-screen lg:grid-cols-[340px_1fr] lg:gap-16 lg:px-10">
        {/* left — lanyard (hangs from the top of the viewport) */}
        <div className="order-2 pb-10 lg:order-none lg:flex lg:min-h-screen lg:flex-col lg:self-stretch lg:pb-[7vh]">
          <IdBadge access={access} swingSignal={swing} motionOn={motionOn} />
        </div>

        {/* right */}
        <div className="order-1 min-w-0 pt-20 lg:order-none lg:py-10">
          <motion.div
            className="mb-4 flex flex-wrap items-center justify-between gap-3"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <p className={`text-[13px] font-medium ${muted}`}>{gate.statusTitle}</p>
            <span className="flex items-center gap-2 rounded-full bg-[#1E201F] px-3.5 py-1.5 text-[11px] font-semibold text-white shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22C55E] opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#22C55E]" />
              </span>
              Open to new roles
              <span className="h-3 w-px bg-white/25" />
              <span className="tabular-nums text-white/75">{clock}</span>
            </span>
          </motion.div>

          <div className="mb-6">
            <motion.h1
              className="text-[clamp(48px,6.2vw,72px)] font-semibold leading-[1.02] tracking-[-0.03em]"
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.08 }}
            >
              Who’s{' '}
              <span className="relative inline-block px-1.5">
                <motion.span
                  className="absolute inset-x-0 bottom-1 z-0 h-[42%] origin-left -rotate-1 rounded-sm bg-[#C8F53B]"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.7, ease: EASE, delay: 0.55 }}
                />
                <span className="relative z-10">visiting?</span>
              </span>
            </motion.h1>
            <motion.p
              className={`mt-1 text-[14px] ${sub}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              Choose the one that’s you to begin. Switch anytime.
            </motion.p>
          </div>

          <div className="flex flex-col gap-3.5">
            {gate.passes.map((p, i) => (
              <PassTicket key={p.id} pass={p} index={i} lastPass={lastPass === p.id} onHover={onHover} onLeave={onLeave} onSelect={onSelect} />
            ))}
          </div>

          <motion.div
            className="mt-5 flex flex-wrap items-center justify-between gap-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.75 }}
          >
            <Link
              to="/work"
              className={`border-b-[1.5px] border-current pb-0.5 text-[13px] font-medium transition-opacity hover:opacity-70 ${ink}`}
            >
              Just looking? Guest pass →
            </Link>

            <div
              role="toolbar"
              aria-label="Page tools"
              className="flex items-center gap-1 rounded-full border border-black/5 bg-white/90 px-2 py-1 text-neutral-600 shadow-sm backdrop-blur"
            >
              <Tool label="Quick jump  ⌘K" onClick={() => setJump(true)}>
                <Search className="h-3.5 w-3.5" />
              </Tool>
              <Tool label={dark ? 'Light canvas' : 'Dark canvas'} onClick={() => setDark((v) => !v)} active={dark}>
                <Contrast className="h-3.5 w-3.5" />
              </Tool>
              <Tool label={grid ? 'Hide layout grid' : 'Show layout grid'} onClick={() => setGrid((v) => !v)} active={grid}>
                <LayoutGrid className="h-3.5 w-3.5" />
              </Tool>
              <Tool label={motionOn ? 'Pause motion' : 'Play motion'} onClick={() => setMotionOn((v) => !v)} active={!motionOn}>
                {motionOn ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              </Tool>
              <Tool label={sound ? 'Sound off' : 'Sound on'} onClick={() => setSound((v) => !v)} active={sound}>
                {sound ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
              </Tool>
            </div>
          </motion.div>
        </div>
      </div>

      <QuickJump open={jump} onClose={() => setJump(false)} onGo={(to) => { setJump(false); navigate(to) }} />
    </main>
  )
}

function Tool({ label, onClick, children, active }) {
  return (
    <span className="group/tip relative">
      <button
        type="button"
        onClick={onClick}
        aria-label={label}
        aria-pressed={active}
        className={`flex h-7 w-7 items-center justify-center rounded-full transition-colors ${
          active ? 'bg-[#181A19] text-[#C8F53B]' : 'hover:bg-black/[0.06] hover:text-[#181A19]'
        }`}
      >
        <span className="transition-transform duration-300 group-hover/tip:scale-110">{children}</span>
      </button>
      <span className="pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-md bg-[#181A19] px-2 py-1 text-[11px] font-semibold text-white opacity-0 shadow-lg transition-all duration-200 group-hover/tip:translate-y-0 group-hover/tip:opacity-100 group-focus-within/tip:translate-y-0 group-focus-within/tip:opacity-100">
        {label}
      </span>
    </span>
  )
}

function ContactRow({ icon: Icon, label, href, onClick }) {
  const cls = 'flex w-full items-center gap-2.5 rounded-[12px] px-2.5 py-2 text-left text-[13px] font-medium hover:bg-[#F2F4F3]'
  const inner = (
    <>
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#C8F53B]">
        <Icon className="h-3.5 w-3.5" />
      </span>
      {label}
    </>
  )
  return href ? (
    <a href={href} target="_blank" rel="noreferrer" className={cls}>{inner}</a>
  ) : (
    <button type="button" onClick={onClick} className={cls}>{inner}</button>
  )
}
