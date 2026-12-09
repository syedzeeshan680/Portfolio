import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { caseStudies } from '../../data/portfolioData'
import { rc, teams } from '../../data/recruiterData'
import ProjectCover from '../ProjectCover'
import Avatar from '../gate/Avatar'
import { Label, OrgMark, useResume } from './ui'

const LEAF = '#0B6B45'
const teamOf = (slug) => teams.find((t) => t.slugs.includes(slug))
const reel = ['kamel-pay', 'american-mahjong', 'wedisphere', 'qiklyst', 'game-ui-worlds'].map((s) => caseStudies.find((c) => c.slug === s))
const featured = ['wedisphere', 'kamel-pay', 'american-mahjong', 'qiklyst', 'game-ui-worlds'].map((s) => caseStudies.find((c) => c.slug === s))

function useDesktopReel() {
  const ok = () => typeof window !== 'undefined' && window.innerHeight >= 480 && window.innerWidth >= 768
  const [v, setV] = useState(ok)
  useEffect(() => {
    const on = () => setV(ok())
    window.addEventListener('resize', on)
    return () => window.removeEventListener('resize', on)
  }, [])
  return v
}

export default function Reel() {
  const reduce = useReducedMotion()
  return useDesktopReel() && !reduce ? <PinnedReel /> : <StackedReel still={reduce} />
}

/* -------------------------------------------------------------------------- */

/** "Map it (every state / every edge case)" — the small two-line aside. */
function Aside({ a, b }) {
  return (
    <span className="inline-flex items-center align-middle">
      <span className="font-light opacity-80">(</span>
      <span className="mx-[0.06em] inline-flex flex-col text-[0.24em] font-semibold leading-[1.1] tracking-normal">
        <span>{a}</span>
        <span>{b}</span>
      </span>
      <span className="font-light opacity-80">)</span>
    </span>
  )
}

function TeamPop({ team, p, at }) {
  const scale = useTransform(p, [at, at + 0.03], [0, 1])
  const rotate = useTransform(p, [at, at + 0.05], [-30, 0])
  return (
    <motion.span className="inline-block" style={{ scale, rotate }}>
      <span className="flex h-[0.86em] w-[0.86em] items-center justify-center overflow-hidden rounded-[0.16em] ring-1 ring-black/[0.08]" style={{ background: team.color }}>
        <span className="font-display text-[0.32em] text-white">{team.initials}</span>
      </span>
    </motion.span>
  )
}

function OpenSentence() {
  const thumbs = reel.slice(1, 4)
  const pop = (delay) => ({
    initial: { scale: 0.3, opacity: 0 },
    whileInView: { scale: 1, opacity: 1 },
    viewport: { once: true },
    transition: { type: 'spring', stiffness: 320, damping: 18, delay },
  })
  return (
    <div role="heading" aria-level="2" className="mx-auto mt-4 max-w-[19ch] text-[clamp(36px,4.6vw,72px)] font-medium leading-[1.08] tracking-[-0.03em]">
      Open{' '}
      <motion.span className="relative mx-[0.06em] inline-block h-[0.74em] w-[1.25em] align-[-0.06em]" {...pop(0.15)} aria-hidden>
        {thumbs.map((c, i) => (
          <motion.span
            key={c.slug}
            className="absolute left-[0.2em] top-0 h-full w-[0.86em] overflow-hidden rounded-[0.1em] shadow-[0_6px_14px_-8px_rgba(0,0,0,0.45)] ring-[0.035em] ring-white"
            initial={{ rotate: 0, x: 0 }}
            whileInView={{ rotate: (i - 1) * 11, x: `${(i - 1) * 0.2}em` }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 220, damping: 16, delay: 0.35 }}
            style={{ zIndex: i === 1 ? 2 : 1 }}
          >
            <span className="relative block h-full w-full">
              <ProjectCover project={c} />
            </span>
          </motion.span>
        ))}
      </motion.span>{' '}
      the work to meet{' '}
      <motion.span
        className="mx-[0.04em] inline-block h-[0.8em] w-[0.8em] overflow-hidden rounded-full bg-lime align-[-0.1em] shadow-[0_8px_18px_-10px_rgba(15,46,34,0.5)] ring-[0.04em] ring-white"
        {...pop(0.3)}
        aria-hidden
      >
        <Avatar />
      </motion.span>{' '}
      <span className="relative inline-block whitespace-nowrap text-leaf">
        <motion.span
          aria-hidden
          className="absolute -inset-x-[0.06em] bottom-[0.04em] h-[0.3em] origin-left rounded-[0.08em] bg-lime"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.55, duration: 0.7, ease: [0.645, 0.045, 0.355, 1] }}
        />
        <span className="relative">the designer.</span>
      </span>
    </div>
  )
}

function ReelCard({ c, i, n, p, hot, live, onHot }) {
  const l = i - (n - 1) / 2
  const side = l === 0 ? 0 : Math.sign(l)
  const isHot = hot === i
  const x = useTransform(p, [0, 0.22], [`${l * 15}vw`, `${l * 15 + side * 62}vw`])
  const y = useTransform(p, [0, 0.22], [`${l * l * 1.3}vh`, `${l * l * 1.3 + (side ? 6 : 70)}vh`])
  const rotate = useTransform(p, [0, 0.22], [l * 4.5, l * 4.5 + side * 18])
  const scale = useTransform(p, [0, 0.22], [1, 1.18])
  const opacity = useTransform(p, side ? [0.12, 0.22] : [0.05, 0.14], [1, 0])
  const nudge = hot === null || isHot ? 0 : Math.sign(i - hot) * (Math.abs(i - hot) === 1 ? 2.4 : 1.2)
  const team = teamOf(c.slug)

  return (
    <div className="pointer-events-none absolute inset-x-0 top-[44%] flex justify-center" style={{ zIndex: isHot ? 20 : 10 - Math.abs(l) }}>
      <motion.div style={{ x, y, rotate, scale, opacity }}>
        <motion.div
          initial={false}
          animate={{ x: `${nudge}vw`, y: isHot ? -34 : 0, rotate: isHot ? -l * 4.5 : 0, scale: isHot ? 1.1 : 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 24 }}
        >
          <Link
            to={`/work/${c.slug}`}
            tabIndex={live ? 0 : -1}
            aria-label={`${c.title} — ${team?.name}. Open the case study`}
            onMouseEnter={() => live && onHot(i)}
            onMouseLeave={() => onHot(null)}
            onFocus={() => live && onHot(i)}
            onBlur={() => onHot(null)}
            className={`relative block aspect-square w-[clamp(150px,13vw,224px)] overflow-hidden rounded-[14px] outline-none ring-1 focus-visible:ring-2 focus-visible:ring-ink ${
              live ? 'pointer-events-auto cursor-pointer' : ''
            } ${isHot ? 'shadow-[0_40px_70px_-34px_rgba(0,0,0,0.35)] ring-black/10' : 'shadow-[0_24px_44px_-30px_rgba(0,0,0,0.25)] ring-black/[0.06]'}`}
          >
            <ProjectCover project={c} />
            <span className="absolute left-2 top-2 z-10 flex items-center gap-1.5 rounded-full bg-white/90 py-0.5 pl-0.5 pr-2 text-[11px] font-semibold text-ink backdrop-blur">
              {team && <OrgMark initials={team.initials} color={team.color} size={18} radius={9} />}
              {c.title.split(' ')[0]}
            </span>
            <motion.span
              className="pointer-events-none absolute inset-x-0 bottom-3 z-20 mx-auto w-max rounded-full bg-ink px-3 py-1.5 text-[12px] font-semibold text-white"
              initial={false}
              animate={{ opacity: isHot ? 1 : 0, y: isHot ? 0 : 8 }}
              transition={{ duration: 0.2 }}
              aria-hidden
            >
              Open case study →
            </motion.span>
          </Link>
        </motion.div>
      </motion.div>
    </div>
  )
}

function PinnedReel() {
  const ref = useRef(null)
  const lineRef = useRef(null)
  const resume = useResume()
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const [dims, setDims] = useState({ w: 2400, vw: 1440 })
  const [featuredIdx, setFeaturedIdx] = useState(0)
  const [captionIdx, setCaptionIdx] = useState(0)
  const [hot, setHot] = useState(null)
  const [live, setLive] = useState(true)

  useEffect(() => {
    const el = lineRef.current
    if (!el) return
    const measure = () => setDims({ w: el.scrollWidth, vw: window.innerWidth })
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    window.addEventListener('resize', measure)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [])

  const lineX = useTransform(p, [0.26, 0.92], [dims.vw * 0.6, dims.vw * 0.94 - dims.w])
  const lineOpacity = useTransform(p, [0.24, 0.32], [0, 1])
  const arrowRotate = useTransform(p, [0.45, 0.6], [-45, 0])
  const featuredOpacity = useTransform(p, [0.34, 0.42], [0, 1])
  const hintOpacity = useTransform(p, [0, 0.05], [1, 0])
  const glow = useTransform(p, [0, 0.34, 1], [
    'radial-gradient(18% 22% at 50% 50%, rgba(205,234,215,1), transparent 70%)',
    'radial-gradient(48% 62% at 50% 42%, rgba(205,234,215,1), transparent 70%)',
    'radial-gradient(56% 70% at 50% 42%, rgba(205,234,215,1), transparent 70%)',
  ])
  const pathLength = useTransform(p, [0, 0.3], [0, 1])
  const pathOpacity = useTransform(p, [0.28, 0.36], [1, 0])
  const titleOpacity = useTransform(p, [0, 0.1], [1, 0])
  const titleY = useTransform(p, [0, 0.1], [0, -40])
  const titleBlur = useTransform(p, [0, 0.1], ['blur(0px)', 'blur(8px)'])
  const markScale = useTransform(p, [0, 0.34], [0.2, 0.8])
  const markY = useTransform(p, [0, 0.34], ['-8vh', '-18vh'])
  const markRotate = useTransform(p, (v) => (v < 0.34 ? Math.sin(v * 70) * 5 * (1 - v / 0.34) : 0))
  const markOpacity = useTransform(p, [0.08, 0.18], [0, 1])

  useMotionValueEvent(p, 'change', (v) => {
    setLive(v < 0.04)
    setFeaturedIdx(Math.min(featured.length - 1, Math.max(0, Math.floor(((v - 0.38) / 0.6) * featured.length))))
    setCaptionIdx(Math.min(rc.captions.length - 1, Math.max(0, Math.floor((v / 0.95) * rc.captions.length))))
  })

  const f = featured[featuredIdx]

  return (
    <section ref={ref} className="relative bg-white" style={{ height: '320vh' }} aria-label="Syed Zeeshan: map it, design it, ship it">
      <div className="sticky top-0 h-[100dvh] overflow-hidden text-ink">
        <motion.div className="pointer-events-none absolute inset-0" style={{ background: glow }} aria-hidden />
        <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
          <motion.path
            d="M50 46 C 49 60, 54 70, 50 100"
            fill="none"
            stroke="#1D1D1F"
            strokeOpacity="0.25"
            strokeWidth="0.25"
            strokeDasharray="1 1.2"
            vectorEffect="non-scaling-stroke"
            style={{ pathLength, opacity: pathOpacity }}
          />
        </svg>

        <motion.div className="pointer-events-none absolute inset-x-0 top-[12vh] text-center" style={{ opacity: titleOpacity, y: titleY, filter: titleBlur }}>
          <Label label="The one-minute reel" />
          <OpenSentence />
        </motion.div>

        {reel.map((c, i) => (
          <ReelCard key={c.slug} c={c} i={i} n={reel.length} p={p} hot={live ? hot : null} live={live} onHot={setHot} />
        ))}

        {/* giant avatar mark */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden>
          <motion.div className="h-[80vh] w-[80vh] overflow-hidden rounded-full bg-lime ring-[1.2vh] ring-white" style={{ scale: markScale, y: markY, rotate: markRotate, opacity: markOpacity }}>
            <Avatar />
          </motion.div>
        </div>

        {/* sideways line */}
        <motion.div ref={lineRef} className="absolute left-0 top-[68%] w-max text-[clamp(64px,8.4vw,150px)]" style={{ x: lineX, opacity: lineOpacity }}>
          <span className="flex items-center gap-[0.22em] whitespace-nowrap font-medium leading-none tracking-[-0.035em]">
            <span>Map it</span>
            <Aside a="every state" b="every edge case" />
            <span>design it</span>
            <motion.span className="inline-block text-[0.7em]" style={{ color: LEAF, rotate: arrowRotate }} aria-hidden>
              →
            </motion.span>
            <span>ship it</span>
            <span className="inline-flex items-center gap-[0.14em] pl-[0.1em] text-[0.82em]">
              {teams.map((t, i) => (
                <TeamPop key={t.name} team={t} p={p} at={0.62 + i * 0.04} />
              ))}
            </span>
          </span>
        </motion.div>

        {/* current project preview */}
        <motion.div className="absolute right-[4vw] top-[12vh] w-[min(22vw,320px)]" style={{ opacity: featuredOpacity }}>
          <Link
            to={`/work/${f.slug}`}
            className="block rotate-[2deg] overflow-hidden rounded-[10px] bg-white p-1.5 shadow-[0_20px_40px_-24px_rgba(0,0,0,0.3)] ring-1 ring-black/[0.06] transition-transform hover:rotate-0"
          >
            <motion.span
              key={f.slug}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="relative block aspect-[16/10] w-full overflow-hidden rounded-[6px]"
            >
              <ProjectCover project={f} />
            </motion.span>
            <span className="block truncate px-1.5 pb-0.5 pt-1.5 text-[12px] font-semibold text-ink">{f.title}</span>
          </Link>
        </motion.div>

        {/* rotating caption */}
        <div className="absolute inset-x-4 bottom-[84px] flex items-end justify-between gap-4 md:inset-x-auto md:bottom-8 md:left-[4vw] md:justify-start">
          <motion.p
            key={captionIdx}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="min-w-0 text-[clamp(20px,1.8vw,28px)] font-semibold"
          >
            {rc.captions[captionIdx]}
          </motion.p>
          <span className="mb-2 flex gap-1" aria-hidden>
            {rc.captions.map((c, i) => (
              <span
                key={c}
                className="h-1.5 rounded-full transition-all duration-300"
                style={{ width: i === captionIdx ? 18 : 6, background: i === captionIdx ? LEAF : 'rgba(0,0,0,0.15)' }}
              />
            ))}
          </span>
        </div>

        <a
          href={rc.resume}
          onClick={resume}
          className="absolute inset-x-4 bottom-5 flex h-12 items-center justify-center rounded-full bg-lime px-5 text-[15px] font-semibold text-ink transition-transform hover:-translate-y-0.5 active:scale-[0.98] md:inset-x-auto md:bottom-8 md:right-[4vw] md:h-auto md:py-3 md:text-[14px]"
        >
          Résumé (PDF) ↓
        </a>
        <motion.p className="absolute inset-x-0 bottom-[136px] text-center text-[13px] font-semibold text-ink/45 md:bottom-8" style={{ opacity: hintOpacity }}>
          Pick a card, or scroll ↓
        </motion.p>
      </div>
    </section>
  )
}

/* -------------------------------------------------------------------------- */

function StackedReel({ still }) {
  const ref = useRef(null)
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const scale = useTransform(p, [0, 0.35], still ? [1, 1] : [0.7, 1])
  const x1 = useTransform(p, [0.08, 0.36], still ? ['0%', '0%'] : ['-24%', '0%'])
  const x2 = useTransform(p, [0.12, 0.4], still ? ['0%', '0%'] : ['24%', '0%'])
  const x3 = useTransform(p, [0.16, 0.44], still ? ['0%', '0%'] : ['-24%', '0%'])
  const arrow = useTransform(p, [0.3, 0.6], still ? [0, 0] : [-45, 0])
  return (
    <section ref={ref} className="relative overflow-hidden bg-white py-14 text-ink" aria-label="Syed Zeeshan: map it, design it, ship it">
      <motion.div className="mx-auto h-[38vw] max-h-[200px] w-[38vw] max-w-[200px] overflow-hidden rounded-full bg-lime ring-4 ring-white" style={{ scale }} aria-hidden>
        <Avatar />
      </motion.div>
      <div className="mx-auto mt-8 max-w-[640px] px-5 text-[clamp(44px,13vw,88px)] font-medium leading-[1.02] tracking-[-0.035em]">
        <motion.p className="flex items-center gap-[0.16em] whitespace-nowrap" style={{ x: x1 }}>
          Map it <Aside a="every state" b="every edge case" />
        </motion.p>
        <motion.p className="flex items-center gap-[0.16em] whitespace-nowrap" style={{ x: x2 }}>
          design it <motion.span className="inline-block text-[0.7em] text-leaf" style={{ rotate: arrow }}>→</motion.span>
        </motion.p>
        <motion.p className="flex items-center gap-[0.16em] whitespace-nowrap" style={{ x: x3 }}>
          ship it
        </motion.p>
      </div>
      <div className="mx-auto mt-10 flex max-w-[640px] gap-3 overflow-x-auto px-5 pb-2 no-scrollbar">
        {reel.map((c) => (
          <Link key={c.slug} to={`/work/${c.slug}`} className="relative block aspect-square w-[44vw] max-w-[200px] shrink-0 overflow-hidden rounded-[14px] ring-1 ring-black/[0.06]">
            <ProjectCover project={c} />
            <span className="absolute bottom-2 left-2 rounded-full bg-white/90 px-2 py-0.5 text-[11px] font-semibold">{c.title}</span>
          </Link>
        ))}
      </div>
    </section>
  )
}
