import { useLayoutEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { Label, Sticker, TONES, clamp01 } from './ui'

const toText = (parts) =>
  parts.map((p) => (typeof p === 'string' ? p : 's' in p ? p.s : 'wobble' in p ? p.wobble : '')).filter(Boolean).join(' ')

/** 0→1 as this element travels from the right edge to ~60% of the viewport. */
function useReveal(ref, x) {
  const left = useRef(0)
  useLayoutEffect(() => {
    const m = () => ref.current && (left.current = ref.current.offsetLeft)
    m()
    window.addEventListener('resize', m)
    return () => window.removeEventListener('resize', m)
  }, [ref])
  return useTransform(x, (v) => {
    const vw = typeof window === 'undefined' ? 1440 : window.innerWidth
    return clamp01((vw * 0.92 - (left.current + v)) / (vw * 0.3))
  })
}

function Word({ s, x }) {
  const ref = useRef(null)
  const t = useReveal(ref, x)
  const opacity = useTransform(t, [0, 1], [0.15, 1])
  return <motion.span ref={ref} className="inline-block" style={{ opacity }}>{s}</motion.span>
}

function Pop({ p, x }) {
  const ref = useRef(null)
  const t = useReveal(ref, x)
  const scale = useTransform(t, [0, 0.35, 0.55, 0.7], [0.3, 1.08, 0.97, 1])
  const rotate = useTransform(t, [0, 0.6], [p.rot * 6, p.rot])
  const opacity = useTransform(t, [0, 0.2], [0, 1])
  const subScale = useTransform(t, [0.4, 0.7, 0.85], [0.3, 1.1, 1])
  const subOpacity = useTransform(t, [0.4, 0.55], [0, 1])
  return (
    <span ref={ref} className="relative inline-block">
      <motion.span className={`inline-block rounded-[0.12em] px-[0.2em] pb-[0.08em] shadow-[0_16px_34px_-18px_rgba(15,46,34,0.5)] ${TONES[p.tone]}`} style={{ scale, rotate, opacity }}>
        {p.s}
      </motion.span>
      {p.sub && (
        <motion.span
          className={`absolute -right-[0.4em] -top-[0.42em] inline-block rounded-[0.18em] px-[0.35em] py-[0.12em] text-[0.32em] shadow-[0_10px_20px_-10px_rgba(15,46,34,0.5)] ${TONES[p.sub.tone]}`}
          style={{ scale: subScale, opacity: subOpacity, rotate: p.sub.rot }}
        >
          {p.sub.s}
        </motion.span>
      )}
    </span>
  )
}

function Curve({ x }) {
  const ref = useRef(null)
  const t = useReveal(ref, x)
  const pathLength = useTransform(t, [0.1, 0.9], [0, 1])
  const opacity = useTransform(t, [0, 0.15], [0, 1])
  return (
    <span ref={ref} className="inline-block align-middle" aria-hidden>
      <svg viewBox="0 0 120 90" className="h-[0.9em] w-[1.2em] overflow-visible">
        <motion.g style={{ opacity }} stroke="#0B6B45" strokeWidth="1.2" strokeDasharray="3 3" fill="none">
          <path d="M10 78 H60" />
          <path d="M110 12 H60" />
        </motion.g>
        <motion.path d="M10 78 C60 78 60 12 110 12" fill="none" stroke="#1D1D1F" strokeWidth="4" strokeLinecap="round" style={{ pathLength }} />
        <motion.g style={{ opacity }} fill="#0B6B45">
          <rect x="4" y="72" width="12" height="12" rx="2" />
          <rect x="104" y="6" width="12" height="12" rx="2" />
        </motion.g>
      </svg>
    </span>
  )
}

function Letter({ ch, i, t }) {
  const y = useTransform(t, [0, 1], [`${Math.sin(i * 1.3) * 0.35}em`, '0em'])
  const rotate = useTransform(t, [0, 1], [i % 2 ? 14 : -14, 0])
  return <motion.span className="inline-block" style={{ y, rotate }}>{ch}</motion.span>
}
function Wobble({ s, x }) {
  const ref = useRef(null)
  const t = useReveal(ref, x)
  return (
    <span ref={ref} className="inline-block text-leaf">
      {s.split('').map((ch, i) => <Letter key={i} ch={ch} i={i} t={t} />)}
    </span>
  )
}

export default function PathSentence({ label, parts }) {
  const reduce = useReducedMotion()
  const section = useRef(null)
  const track = useRef(null)
  const [m, setM] = useState({ start: 900, dist: 2000, vh: 900 })

  useLayoutEffect(() => {
    const measure = () => {
      const vw = window.innerWidth
      const w = track.current?.scrollWidth ?? 2000
      const start = vw * (vw < 768 ? 0.1 : 0.5)
      const end = -(w - vw * 0.55)
      setM({ start, dist: start - end, vh: window.innerHeight })
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] })
  const x = useTransform(scrollYProgress, (v) => m.start - v * m.dist)

  if (reduce) {
    return (
      <section className="mx-auto max-w-[1240px] px-4 py-16 md:px-14 md:py-24" aria-label={toText(parts)}>
        <Label label={label} />
        <p className="mt-6 font-display text-[clamp(34px,8vw,64px)] leading-[1.25]" aria-hidden>
          {parts.map((p, i) =>
            typeof p === 'string' ? <span key={i}>{p} </span> : 'curve' in p ? null : 'wobble' in p ? (
              <span key={i} className="text-leaf">{p.wobble} </span>
            ) : (
              <span key={i}><Sticker tone={p.tone} rot={p.rot}>{p.s}</Sticker> </span>
            ),
          )}
        </p>
      </section>
    )
  }

  return (
    <section ref={section} className="relative bg-white" style={{ height: m.dist + m.vh }} aria-label={toText(parts)}>
      <div className="sticky top-0 flex h-[100dvh] flex-col justify-center overflow-hidden">
        <div className="mx-auto w-full max-w-[1240px] px-4 md:px-14">
          <Label label={label} />
        </div>
        <motion.div
          ref={track}
          className="mt-8 flex w-max items-center gap-[0.32em] whitespace-nowrap font-display text-[clamp(52px,7.4vw,120px)] leading-[1.1] md:mt-10"
          style={{ x }}
          aria-hidden
        >
          {parts.map((p, i) =>
            typeof p === 'string' ? <Word key={i} s={p} x={x} /> : 'curve' in p ? <Curve key={i} x={x} /> : 'wobble' in p ? <Wobble key={i} s={p.wobble} x={x} /> : <Pop key={i} p={p} x={x} />,
          )}
        </motion.div>
      </div>
    </section>
  )
}
