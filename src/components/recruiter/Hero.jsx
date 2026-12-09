import { useEffect, useRef, useState } from 'react'
import { motion, useAnimate, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { profile } from '../../data/portfolioData'
import { place, rc } from '../../data/recruiterData'
import { useToast } from '../../hooks/ToastProvider'
import Avatar from '../gate/Avatar'
import { CountUp, useResume } from './ui'

const SERIF = "'Iowan Old Style', 'Palatino Linotype', Palatino, Georgia, serif"
const SCRIPT = "'Segoe Script', 'Bradley Hand', 'Snell Roundhand', Caveat, cursive"
const INK = '#1D1D1F'

/** Live Karachi time, temperature and a time-of-day line. */
function useLocalMoment() {
  const [now, setNow] = useState(() => new Date())
  const [temp, setTemp] = useState(null)
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 20_000)
    return () => clearInterval(id)
  }, [])
  useEffect(() => {
    let live = true
    fetch(`https://api.open-meteo.com/v1/forecast?latitude=${place.lat}&longitude=${place.lon}&current=temperature_2m`)
      .then((r) => r.json())
      .then((d) => live && d?.current?.temperature_2m != null && setTemp(Math.round(d.current.temperature_2m)))
      .catch(() => {})
    return () => {
      live = false
    }
  }, [])
  const time = new Intl.DateTimeFormat('en-GB', { timeZone: place.tz, hour: '2-digit', minute: '2-digit' }).format(now)
  const h = Number(new Intl.DateTimeFormat('en-GB', { timeZone: place.tz, hour: 'numeric', hourCycle: 'h23' }).format(now))
  const line =
    h >= 5 && h < 12
      ? 'Good morning — chai’s on me.'
      : h >= 12 && h < 17
        ? 'Good afternoon. Perfect time for a case study.'
        : h >= 17 && h < 22
          ? 'Good evening. Thanks for stopping by.'
          : 'Late-night browsing? Me too.'
  return { time, temp, line, night: h >= 19 || h < 6 }
}

/** Rainbow line that follows the cursor and fades. */
function CursorTrail() {
  const ref = useRef(null)
  useEffect(() => {
    const cv = ref.current
    const host = cv?.parentElement
    if (!cv || !host || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = cv.getContext('2d')
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const size = () => {
      cv.width = host.clientWidth * dpr
      cv.height = host.clientHeight * dpr
    }
    size()
    const ro = new ResizeObserver(size)
    ro.observe(host)
    let cur = null
    let prev = null
    let hue = 0
    let raf = 0
    const move = (e) => {
      const r = cv.getBoundingClientRect()
      const x = e.clientX - r.left
      const y = e.clientY - r.top
      cur = x < 0 || y < 0 || x > r.width || y > r.height ? null : { x: x * dpr, y: y * dpr }
    }
    window.addEventListener('pointermove', move)
    const frame = () => {
      ctx.globalCompositeOperation = 'destination-out'
      ctx.fillStyle = 'rgba(0,0,0,0.05)'
      ctx.fillRect(0, 0, cv.width, cv.height)
      ctx.globalCompositeOperation = 'source-over'
      if (cur && prev) {
        hue = (hue + 2.5) % 360
        ctx.strokeStyle = `hsl(${hue} 92% 56%)`
        ctx.lineWidth = 4 * dpr
        ctx.lineCap = 'round'
        ctx.beginPath()
        ctx.moveTo(prev.x, prev.y)
        ctx.lineTo(cur.x, cur.y)
        ctx.stroke()
      }
      prev = cur
      raf = requestAnimationFrame(frame)
    }
    frame()
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', move)
      ro.disconnect()
    }
  }, [])
  return <canvas ref={ref} className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-70" />
}

function FakeCursor({ name }) {
  return (
    <div className="flex items-start">
      <svg width="22" height="24" viewBox="0 0 22 24" aria-hidden>
        <path d="M2 2 L19 11 L11 13 L7.5 21 Z" fill={INK} stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
      </svg>
      <span className="-ml-1 mt-4 rounded-full px-2.5 py-1 text-[12px] font-bold text-white shadow-sm" style={{ background: INK }}>
        {name}
      </span>
    </div>
  )
}

function Polaroid({ caption, rest, out, progress, delay }) {
  const x = useTransform(progress, [0, 0.7], [rest.x, out.x])
  const y = useTransform(progress, [0, 0.7], [0, out.y])
  const rotate = useTransform(progress, [0, 0.7], [rest.rotate, out.rotate])
  return (
    <motion.div className="absolute inset-0" style={{ x, y, rotate }}>
      <motion.div
        className="h-full w-full bg-white p-3.5 pb-0 shadow-[0_24px_50px_-28px_rgba(0,0,0,0.45)] ring-1 ring-black/[0.06]"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="aspect-[4/5] w-full overflow-hidden bg-[#ECEAE4]">
          <Avatar variant="portrait" />
        </div>
        <p className="py-4 text-center text-[20px] text-ink/60" style={{ fontFamily: SCRIPT }}>{caption}</p>
      </motion.div>
    </motion.div>
  )
}

export default function Hero() {
  const reduce = useReducedMotion()
  const { time, temp, line, night } = useLocalMoment()
  const { copyEmail } = useToast()
  const resume = useResume()
  const [scope, animateCursor] = useAnimate()
  const roleRef = useRef(null)
  const actionsRef = useRef(null)
  const photoRef = useRef(null)
  const [select, setSelect] = useState(null)
  const [pressed, setPressed] = useState(false)

  const { scrollYProgress } = useScroll({ target: scope, offset: ['start start', 'end start'] })
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -90])
  const copyOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.15])
  const photoY = useTransform(scrollYProgress, [0, 1], [0, -40])

  // Scripted cursor: select the role line, "click" the résumé button, then rest on the photo.
  useEffect(() => {
    let cancelled = false
    const wait = (ms) => new Promise((r) => setTimeout(r, ms))
    const box = (el) => {
      const a = scope.current?.getBoundingClientRect()
      const b = el?.getBoundingClientRect()
      return a && b ? { x: b.left - a.left, y: b.top - a.top, w: b.width, h: b.height } : null
    }
    ;(async () => {
      await wait(reduce ? 300 : 1100)
      const role = box(roleRef.current)
      const btn = box(actionsRef.current?.querySelector('[data-cursor-target]'))
      const pic = box(photoRef.current)
      if (!role || !btn || !pic || cancelled) return
      const sel = { x: role.x - 4, y: role.y - 4, w: role.w + 8, h: role.h + 8 }
      const C = '[data-cursor]'
      if (reduce) {
        setSelect(sel)
        await animateCursor(C, { x: sel.x + sel.w - 6, y: sel.y + sel.h - 8, opacity: 1 }, { duration: 0 })
        return
      }
      const W = scope.current?.clientWidth ?? 1200
      const H = scope.current?.clientHeight ?? 800
      await animateCursor(C, { x: W * 0.62, y: H * 0.92, opacity: 0 }, { duration: 0 })
      await animateCursor(C, { x: sel.x - 10, y: sel.y + 4, opacity: 1 }, { duration: 1.1, ease: [0.4, 0, 0.2, 1] })
      if (cancelled) return
      setSelect({ ...sel, w: 0 })
      await wait(30)
      setSelect(sel)
      await animateCursor(C, { x: sel.x + sel.w - 6, y: sel.y + sel.h - 8 }, { duration: 0.7, ease: 'easeInOut' })
      await wait(1300)
      if (cancelled) return
      setSelect(null)
      await animateCursor(C, { x: btn.x + btn.w * 0.55, y: btn.y + btn.h * 0.45 }, { duration: 0.9, ease: [0.4, 0, 0.2, 1] })
      setPressed(true)
      await animateCursor(C, { scale: 0.85 }, { duration: 0.12 })
      await animateCursor(C, { scale: 1 }, { duration: 0.18 })
      setPressed(false)
      await wait(700)
      if (cancelled) return
      await animateCursor(C, { x: pic.x + pic.w * 0.12, y: pic.y + pic.h * 0.9 }, { duration: 1.2, ease: [0.4, 0, 0.2, 1] })
      if (!cancelled)
        animateCursor(
          C,
          { x: [null, pic.x + pic.w * 0.18, pic.x + pic.w * 0.1], y: [null, pic.y + pic.h * 0.86, pic.y + pic.h * 0.92] },
          { duration: 6, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' },
        )
    })()
    return () => {
      cancelled = true
    }
  }, [animateCursor, reduce, scope])

  return (
    <header ref={scope} className="relative overflow-hidden bg-mint text-ink">
      {!reduce && <CursorTrail />}

      <div className="relative z-10 mx-auto grid max-w-[1240px] items-center gap-12 px-4 pb-14 pt-28 md:grid-cols-[1.35fr_1fr] md:px-14 md:pb-20 md:pt-[18vh]">
        <motion.div style={reduce ? undefined : { y: copyY, opacity: copyOpacity }}>
          <p className="inline-flex items-center gap-x-2 text-[13px] font-semibold text-ink/60 md:gap-x-2.5 md:rounded-full md:bg-white md:px-3.5 md:py-2 md:text-ink md:shadow-[0_8px_24px_-16px_rgba(0,0,0,0.35)] md:ring-1 md:ring-black/[0.06]">
            <span className="font-bold tabular-nums md:rounded-full md:bg-mint md:px-2 md:py-0.5">
              {time} <span className="text-ink/45">{place.tzLabel}</span>
            </span>
            {temp !== null && (
              <span className="tabular-nums text-ink/70">
                <span className="md:hidden">· </span>
                {temp}°C
              </span>
            )}
            <span aria-hidden>{night ? '☾' : '☀'}</span>
            <span className="hidden text-ink/60 md:inline">{line}</span>
          </p>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="mt-8 text-[clamp(34px,4vw,52px)] italic leading-none text-ink/40"
            style={{ fontFamily: SERIF }}
          >
            {rc.greeting}
          </motion.p>
          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.7, ease: [0.645, 0.045, 0.355, 1] }}
            className="mt-1 font-display text-[clamp(44px,6.4vw,92px)] leading-[0.95]"
          >
            I’m {profile.name}{' '}
            <motion.span
              className="inline-block origin-[70%_80%]"
              animate={reduce ? undefined : { rotate: [0, 18, -8, 18, 0] }}
              transition={{ delay: 1, duration: 1.2 }}
              aria-hidden
            >
              👋
            </motion.span>
          </motion.h1>

          <p ref={roleRef} className="mt-4 inline-flex flex-wrap items-center gap-x-3 gap-y-2">
            <span className="text-[20px] font-medium text-ink md:text-[22px]">{rc.role}</span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-leaf/10 px-2.5 py-1 text-[13px] font-medium text-leaf">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute h-full w-full animate-ping rounded-full bg-leaf opacity-60" />
                <span className="relative h-1.5 w-1.5 rounded-full bg-leaf" />
              </span>
              Open to new roles
            </span>
          </p>

          <p className="mt-5 max-w-[52ch] text-[17px] leading-relaxed text-ink/65">{rc.oneLiner}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {rc.wins.map((w, i) => (
              <motion.li
                key={w.label}
                className="flex items-baseline gap-1.5 rounded-full bg-white px-3.5 py-2 text-[14px] ring-1 ring-black/[0.06]"
                initial={{ opacity: 0, y: 10, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 0.7 + i * 0.1, type: 'spring', stiffness: 260, damping: 22 }}
              >
                <b className="text-[16px] font-semibold text-ink">
                  <CountUp value={w.value} delay={0.8 + i * 0.1} />
                </b>
                <span className="text-ink/60">{w.label}</span>
                <span className="text-ink/35">· {w.at}</span>
              </motion.li>
            ))}
          </ul>

          <div ref={actionsRef} className="mt-8">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-[16px] font-bold ring-1 ring-black/10 transition-transform duration-300 hover:-translate-y-0.5"
              >
                Say hi 👋
              </button>
              <a
                href={rc.resume}
                onClick={resume}
                data-cursor-target
                className="inline-flex items-center gap-2.5 rounded-full bg-ink px-6 py-3.5 text-[16px] font-bold text-white transition-transform duration-150 hover:-translate-y-0.5"
                style={{ transform: pressed ? 'scale(0.94)' : undefined }}
              >
                Résumé (PDF) ↓
              </a>
            </div>
          </div>
          <a
            href="#playground"
            className="group mt-6 inline-flex items-center gap-2 rounded-full bg-black/[0.05] px-4 py-2 text-[13px] font-semibold text-ink/60 transition-colors hover:bg-black/[0.08] hover:text-ink"
          >
            <span className="text-base" aria-hidden>🎨</span>
            Move your cursor — this page is a canvas. Doodle something at the end
            <span className="transition-transform group-hover:translate-y-0.5" aria-hidden>↓</span>
          </a>
        </motion.div>

        {/* polaroid stack */}
        <motion.div className="relative mx-auto w-[min(340px,78vw)]" style={reduce ? undefined : { y: photoY }}>
          {!reduce && (
            <>
              <Polaroid caption="me_02.jpeg" rest={{ x: '-7%', rotate: -5 }} out={{ x: '-46%', y: 40, rotate: -14 }} progress={scrollYProgress} delay={1.2} />
              <Polaroid caption="me_03.jpeg" rest={{ x: '6%', rotate: 9 }} out={{ x: '44%', y: 70, rotate: 16 }} progress={scrollYProgress} delay={1.35} />
            </>
          )}
          <motion.div
            ref={photoRef}
            initial={reduce ? false : { opacity: 0, rotate: 12, y: 40 }}
            animate={{ opacity: 1, rotate: 4, y: 0 }}
            transition={{ delay: 0.4, type: 'spring', stiffness: 120, damping: 14 }}
            whileHover={reduce ? undefined : { rotate: 0, scale: 1.02 }}
            drag={!reduce}
            dragSnapToOrigin
            dragElastic={0.4}
            className="relative w-full cursor-grab touch-none bg-white p-3.5 pb-0 shadow-[0_40px_70px_-30px_rgba(0,0,0,0.45)] ring-1 ring-black/[0.06] active:cursor-grabbing"
          >
            <motion.div
              className="aspect-[4/5] w-full overflow-hidden bg-[#ECEAE4]"
              initial={reduce ? false : { filter: 'grayscale(1) brightness(1.55) contrast(0.55) blur(3px)' }}
              animate={{ filter: 'grayscale(0) brightness(1) contrast(1) blur(0px)' }}
              transition={{ delay: 0.7, duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <Avatar variant="portrait" />
            </motion.div>
            <motion.p
              className="py-4 text-center text-[20px] text-ink/70"
              style={{ fontFamily: SCRIPT }}
              initial={reduce ? false : { clipPath: 'inset(0 100% 0 0)' }}
              animate={{ clipPath: 'inset(0 0% 0 0)' }}
              transition={{ delay: 2.2, duration: 0.9, ease: 'easeInOut' }}
            >
              me_01.jpeg
            </motion.p>
          </motion.div>
        </motion.div>
      </div>

      {/* text-selection box drawn by the fake cursor */}
      {select && (
        <motion.div
          className="pointer-events-none absolute z-10 border-[1.5px]"
          style={{ left: select.x, top: select.y, height: select.h, borderColor: INK, background: 'rgba(107,122,47,0.08)' }}
          initial={false}
          animate={{ width: select.w }}
          transition={{ duration: reduce ? 0 : 0.7, ease: 'easeInOut' }}
        >
          <span className="absolute -top-[22px] left-[-1.5px] px-1.5 py-0.5 text-[11px] font-bold text-white" style={{ background: INK }}>
            Text
          </span>
        </motion.div>
      )}
      <div data-cursor className="pointer-events-none absolute left-0 top-0 z-20 opacity-0" aria-hidden>
        <FakeCursor name={profile.firstName} />
      </div>
    </header>
  )
}
