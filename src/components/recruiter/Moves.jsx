import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { moves, movesLead, nextStep } from '../../data/recruiterData'
import Avatar from '../gate/Avatar'
import { Label, OrgMark } from './ui'

const EASE = [0.645, 0.045, 0.355, 1]
const isNum = (v) => /\d/.test(v)

/** Big sentence that lights up word by word as you scroll; one word gets a drawn lime underline. */
function RevealText({ text, accent, className = '' }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 45%'] })
  const words = text.split(' ')
  return (
    <p ref={ref} className={`max-w-[22ch] font-display text-[clamp(30px,4.2vw,58px)] leading-[1.12] ${className}`} aria-label={text}>
      <span aria-hidden>
        {words.map((w, i) => (
          <span key={i}>
            <RevealWord w={w} i={i} n={words.length} p={scrollYProgress} accent={w.replace(/[^\p{L}]/gu, '') === accent} />{' '}
          </span>
        ))}
      </span>
    </p>
  )
}
function RevealWord({ w, i, n, p, accent }) {
  const at = (i / n) * 0.75
  const opacity = useTransform(p, [at, at + 0.18], [0.14, 1])
  const pathLength = useTransform(p, [at, at + 0.22], [0, 1])
  return (
    <motion.span className={`relative inline-block ${accent ? 'text-leaf' : ''}`} style={{ opacity }}>
      <span className="relative z-10">{w}</span>
      {accent && (
        <svg viewBox="0 0 100 20" preserveAspectRatio="none" className="pointer-events-none absolute -bottom-[0.16em] left-[-4%] h-[0.24em] w-[108%] overflow-visible" aria-hidden>
          <motion.path d="M2 12 C 22 6, 48 4, 70 8 S 94 14, 98 9" fill="none" stroke="#D6FF3D" strokeWidth="7" strokeLinecap="round" vectorEffect="non-scaling-stroke" style={{ pathLength }} />
        </svg>
      )}
    </motion.span>
  )
}

function useTallDesktop() {
  const ok = () => typeof window !== 'undefined' && window.innerWidth >= 768 && window.innerHeight >= 560
  const [v, setV] = useState(ok)
  useEffect(() => {
    const on = () => setV(ok())
    window.addEventListener('resize', on)
    return () => window.removeEventListener('resize', on)
  }, [])
  return v
}

/** Pinned staircase: one step per move, the avatar climbs as you scroll. */
function Staircase() {
  const steps = moves.length + 1
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const [i, setI] = useState(0)
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const k = Math.min(steps - 1, Math.max(0, Math.floor(v * steps * 0.999)))
    if (k !== i) setI(k)
  })
  const jump = (k) => {
    const el = ref.current
    if (!el) return
    const top = el.getBoundingClientRect().top + window.scrollY
    const travel = el.offsetHeight - window.innerHeight
    window.scrollTo({ top: top + travel * ((k + 0.5) / steps), behavior: 'smooth' })
  }
  const mv = i < moves.length ? moves[i] : null
  const height = (k) => 27 + (k / (steps - 1)) * 55

  return (
    <div ref={ref} className="relative" style={{ height: `${steps * 55 + 60}vh` }}>
      <div className="sticky top-0 flex h-[100dvh] flex-col pb-10 pt-24">
        <div className="relative min-h-0 flex-1">
          <div className="absolute left-0 top-0 z-10 w-full md:w-[min(46%,520px)]">
            <p className="flex items-center gap-2 text-[13px] font-medium text-ink/50">
              <span className="tabular-nums text-leaf">Step {i + 1} of {steps}</span>
              <span className="flex gap-1" aria-hidden>
                {Array.from({ length: steps }, (_, k) => (
                  <span key={k} className="h-1.5 rounded-full transition-all duration-300" style={{ width: k === i ? 16 : 6, background: k <= i ? '#0B6B45' : 'rgba(29,29,31,0.15)' }} />
                ))}
              </span>
            </p>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={i} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3, ease: EASE }}>
                {mv ? (
                  <>
                    <p className="mt-4 text-[13px] font-medium text-ink/45">{i === 0 ? 'Where it started' : 'Why I moved'}</p>
                    <p className="mt-1 font-display text-[clamp(26px,2.6vw,38px)] leading-[1.1] tracking-[-0.02em]">{mv.why}</p>
                    <div className="mt-6 flex items-baseline gap-3">
                      <span className="flex items-baseline gap-1 text-[clamp(40px,4.2vw,60px)] font-semibold leading-none tabular-nums tracking-[-0.03em]">
                        {isNum(mv.impact[0]) && <span className="text-[0.55em] text-leaf" aria-hidden>↑</span>}
                        {mv.impact[0]}
                      </span>
                      <span className="max-w-[24ch] text-[15px] leading-snug text-ink/60">{mv.impact[1]}</span>
                    </div>
                    <p className="mt-5 flex flex-wrap gap-1.5">
                      {mv.skills.map((s) => <span key={s} className="rounded-full bg-mint px-3 py-1 text-[13px] font-medium text-ink/75">{s}</span>)}
                    </p>
                  </>
                ) : (
                  <>
                    <p className="mt-4 text-[13px] font-medium text-ink/45">What I’m looking for</p>
                    <p className="mt-1 font-display text-[clamp(26px,2.6vw,38px)] leading-[1.1] tracking-[-0.02em]">{nextStep}</p>
                  </>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          <ol className="absolute inset-x-0 bottom-0 top-[46%] flex items-end gap-1 border-b-2 border-ink/80 md:top-[30%] md:gap-2" aria-label="Career steps">
            {[...moves.map((m) => ({ key: m.at, m })), { key: 'next', m: null }].map(({ key, m }, k) => {
              const here = k === i
              const past = k < i
              const isNext = !m
              return (
                <li key={key} className="relative flex h-full min-w-0 flex-1 flex-col justify-end">
                  {here && (
                    <motion.span
                      layoutId="climber"
                      className="mx-auto mb-2 block h-9 w-9 overflow-hidden rounded-full bg-lime shadow-[0_10px_20px_-10px_rgba(15,46,34,0.6)] ring-[3px] ring-white md:h-12 md:w-12"
                      transition={{ type: 'spring', stiffness: 380, damping: 22 }}
                      aria-hidden
                    >
                      <Avatar />
                    </motion.span>
                  )}
                  <button
                    type="button"
                    onClick={() => jump(k)}
                    aria-current={here ? 'step' : undefined}
                    aria-label={m ? `${m.at}, ${m.when}` : 'Next step'}
                    className={`group relative flex w-full flex-col items-center overflow-hidden rounded-t-[12px] p-1.5 pt-2 text-left outline-none transition-[background-color,color,box-shadow] duration-300 focus-visible:ring-2 focus-visible:ring-ink md:items-start md:rounded-t-[18px] md:p-3 xl:p-4 ${
                      isNext
                        ? `border-2 border-b-0 border-dashed ${here ? 'border-leaf bg-lime' : 'border-ink/25 bg-lime/40 hover:bg-lime/70'}`
                        : here
                          ? 'bg-forest text-white shadow-[0_30px_50px_-30px_rgba(15,46,34,0.8)]'
                          : past
                            ? 'bg-[#CFE3D7] hover:bg-[#C2DBCB]'
                            : 'bg-mint hover:bg-[#DCEADF]'
                    }`}
                    style={{ height: `${height(k)}%` }}
                  >
                    {m ? (
                      <>
                        <OrgMark initials={m.initials} color={m.color} size={32} radius={9} />
                        <span className="mt-2 hidden w-full truncate text-[15px] font-semibold leading-tight md:block">{m.at}</span>
                        <span className={`hidden w-full truncate text-[12px] tabular-nums md:block ${here ? 'text-white/55' : 'text-ink/45'}`}>{m.when}</span>
                        <span className={`mt-auto truncate pt-2 text-[12px] font-semibold leading-none tabular-nums md:text-[22px] ${here ? 'text-lime' : 'text-ink/70'}`}>{m.impact[0]}</span>
                      </>
                    ) : (
                      <>
                        <span className="text-[12px] font-semibold md:text-[15px]">Next</span>
                        <span className="mt-0.5 hidden text-[12px] leading-snug text-ink/60 md:block">Long-term team</span>
                      </>
                    )}
                  </button>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </div>
  )
}

/** Mobile / reduced motion: an indented list, newest at the top. */
function StepList() {
  const reduce = useReducedMotion()
  const STEP = 26
  return (
    <div className="mt-6">
      <motion.div className="md:ml-[var(--step)]" style={{ '--step': `${moves.length * STEP}px` }} initial={reduce ? false : { opacity: 0, y: -10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease: EASE }}>
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 rounded-2xl border-2 border-dashed border-ink/25 bg-lime/60 px-5 py-4">
          <b className="text-[15px] font-semibold">Next step</b>
          <span className="text-[15px]">{nextStep}</span>
        </div>
        <p className="flex items-center gap-2 py-2.5 pl-5 text-[13px] text-ink/55">
          <span className="h-5 w-px bg-ink/20" aria-hidden />
          <span className="text-ink/35" aria-hidden>↑</span>
          <span>Where I’m heading</span>
        </p>
      </motion.div>
      {[...moves].reverse().map((m) => {
        const k = moves.indexOf(m)
        const current = m.kind === 'Current'
        return (
          <motion.div key={m.at} className="md:ml-[var(--step)]" style={{ '--step': `${k * STEP}px` }} initial={reduce ? false : { opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.6, ease: EASE }}>
            <div className={`grid gap-4 rounded-2xl p-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:gap-6 sm:p-5 ${current ? 'bg-forest text-white' : 'bg-mint'}`}>
              <div className="min-w-0">
                <div className="flex items-center gap-3">
                  <OrgMark initials={m.initials} color={m.color} />
                  <span className="min-w-0">
                    <b className="block text-[17px] font-semibold leading-tight">{m.at}</b>
                    <span className={`block text-[13px] tabular-nums ${current ? 'text-white/55' : 'text-ink/50'}`}>{m.kind} · {m.when}</span>
                  </span>
                </div>
                <p className="mt-3 flex flex-wrap gap-1.5">
                  {m.skills.map((s) => (
                    <span key={s} className={`rounded-full px-2.5 py-1 text-[12px] font-semibold ${current ? 'bg-white/10 text-white/80' : 'bg-white text-ink/70 ring-1 ring-ink/[0.06]'}`}>{s}</span>
                  ))}
                </p>
              </div>
              <div className={`flex items-baseline gap-2 border-t pt-3 sm:block sm:border-t-0 sm:pt-0 sm:text-right ${current ? 'border-white/15' : 'border-ink/10'}`}>
                <p className={`flex items-baseline gap-1 text-[30px] font-semibold leading-none tabular-nums sm:justify-end sm:text-[36px] ${current ? 'text-lime' : 'text-ink'}`}>
                  {isNum(m.impact[0]) && <span className={`text-[0.6em] ${current ? 'text-lime/80' : 'text-leaf'}`} aria-hidden>↑</span>}
                  {m.impact[0]}
                </p>
                <p className={`text-[13px] leading-snug sm:mt-1.5 sm:max-w-[230px] ${current ? 'text-white/65' : 'text-ink/55'}`}>{m.impact[1]}</p>
              </div>
            </div>
            <p className="flex items-center gap-2 py-2.5 pl-5 text-[13px] text-ink/55">
              <span className="h-5 w-px bg-ink/20" aria-hidden />
              <span className="text-ink/35" aria-hidden>{k === 0 ? '◦' : '↑'}</span>
              <span>{k === 0 ? 'Start · ' : ''}{m.why}</span>
            </p>
          </motion.div>
        )
      })}
    </div>
  )
}

export default function Moves() {
  const reduce = useReducedMotion()
  const tall = useTallDesktop()
  return (
    <section className="mx-auto max-w-[1240px] bg-white px-4 pb-14 md:px-14 md:pb-20">
      <Label label="Why the moves" />
      <RevealText text={movesLead} accent="why" className="mt-6" />
      <div className="mt-10">{tall && !reduce ? <Staircase /> : <StepList />}</div>
    </section>
  )
}
