import { useEffect, useRef, useState } from 'react'
import { animate, motion, useReducedMotion } from 'framer-motion'
import { rc } from '../../data/recruiterData'
import { useToast } from '../../hooks/ToastProvider'

export const EASE = [0.645, 0.045, 0.355, 1]
export const EASE_OUT = [0.22, 1, 0.36, 1]
export const clamp01 = (v) => Math.min(1, Math.max(0, v))

export const TONES = {
  lime: 'bg-lime text-ink',
  leaf: 'bg-leaf text-white',
  mint: 'bg-mint text-ink ring-1 ring-inset ring-leaf/15',
  forest: 'bg-forest text-lime',
}

/** `{ Label }` with the braces sliding in from the sides. */
export function Label({ label, dark }) {
  const reduce = useReducedMotion()
  const brace = (x) => (reduce ? false : { x, opacity: 0 })
  return (
    <p className={`inline-flex items-center gap-1.5 text-[13px] font-medium ${dark ? 'text-white/70' : 'text-ink/60'}`}>
      <motion.span className="text-[20px] font-light leading-none" initial={brace(18)} whileInView={{ x: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, ease: EASE }} aria-hidden>
        {'{'}
      </motion.span>
      <motion.span initial={reduce ? false : { opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: 0.2 }}>
        {label}
      </motion.span>
      <motion.span className="text-[20px] font-light leading-none" initial={brace(-18)} whileInView={{ x: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, ease: EASE }} aria-hidden>
        {'}'}
      </motion.span>
    </p>
  )
}

/** A tilted, coloured "sticker" word that springs in. */
export function Sticker({ tone = 'lime', rot = 0, delay = 0, className = '', children }) {
  const reduce = useReducedMotion()
  return (
    <motion.span
      className={`inline-block whitespace-nowrap rounded-[0.14em] px-[0.22em] pb-[0.08em] pt-[0.02em] shadow-[0_10px_24px_-14px_rgba(15,46,34,0.45)] ${TONES[tone]} ${className}`}
      initial={reduce ? false : { scale: 0.4, rotate: rot * 5, opacity: 0 }}
      whileInView={{ scale: 1, rotate: rot, opacity: 1 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ type: 'spring', stiffness: 380, damping: 18, delay }}
      style={reduce ? { rotate: rot } : undefined}
    >
      {children}
    </motion.span>
  )
}

/** Section with a drawn hairline, `{label}`, sticker title + tag, and a fade-up body. */
export function Section({ id, label, title, tag, tone = 'lime', tagTone = 'leaf', children }) {
  const reduce = useReducedMotion()
  return (
    <section id={id} className="mx-auto max-w-[1240px] px-4 py-14 md:px-14 md:py-20">
      <motion.span
        className="mb-10 block h-px origin-left bg-ink/10 md:mb-14"
        initial={reduce ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.1, ease: EASE }}
        aria-hidden
      />
      <header className="flex flex-col items-start">
        <Label label={label} />
        <div className="relative mt-4 pb-[0.42em] pr-[0.45em] font-display text-[clamp(34px,5vw,64px)] leading-none">
          <h2>
            <Sticker tone={tone} rot={-1.5}>{title}</Sticker>
          </h2>
          {tag && (
            <span className="absolute bottom-0 right-0 text-[clamp(17px,2vw,24px)]">
              <Sticker tone={tagTone} rot={3} delay={0.18}>{tag}</Sticker>
            </span>
          )}
        </div>
      </header>
      <motion.div
        className="mt-8 md:mt-12"
        initial={reduce ? false : { opacity: 0, y: 48 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.08 }}
        transition={{ duration: 0.9, ease: EASE }}
      >
        {children}
      </motion.div>
    </section>
  )
}

/**
 * Invisible marker between two sections. As it scrolls past, the section above
 * shrinks/rounds away and the one below rises into place (see [data-flowing] in index.css).
 */
const smooth = (e) => e * e * (3 - 2 * e)
function setFlow(el, prop, v) {
  if (!el) return
  el.style.setProperty(prop, v.toFixed(4))
  const fin = parseFloat(el.style.getPropertyValue('--fin') || '1')
  const fout = parseFloat(el.style.getPropertyValue('--fout') || '0')
  const on = fin < 0.999 || fout > 0.001
  el.toggleAttribute('data-flowing', on)
  if (on) el.style.transformOrigin = fout > 0.001 ? '50% 100%' : '50% 0%'
}
export function FlowDivider() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  useEffect(() => {
    if (reduce) return
    const marker = ref.current
    const prev = marker?.previousElementSibling
    const next = marker?.nextElementSibling
    let raf = 0
    const tick = () => {
      raf = 0
      const vh = window.innerHeight
      const top = marker.getBoundingClientRect().top
      setFlow(prev, '--fout', smooth(clamp01((0.62 * vh - top) / (0.62 * vh))))
      const h = next?.offsetHeight ?? vh
      const start = Math.max(0.5 * vh, vh - h * 0.7)
      let fin = clamp01((vh - top) / (vh - start))
      const se = document.scrollingElement
      if (se.scrollTop + se.clientHeight >= se.scrollHeight - 2 && top < vh) fin = 1
      setFlow(next, '--fin', smooth(fin))
    }
    const onScroll = () => (raf ||= requestAnimationFrame(tick))
    tick()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      for (const el of [prev, next]) {
        if (!el) continue
        el.style.removeProperty('--fin')
        el.style.removeProperty('--fout')
        el.style.removeProperty('transform-origin')
        el.removeAttribute('data-flowing')
      }
    }
  }, [reduce])
  return <div ref={ref} aria-hidden />
}

/** Counts the number inside a string ("15+", "−30%") up from zero. */
export function CountUp({ value, delay = 0 }) {
  const m = value.match(/^([^\d]*)(\d+)(.*)$/)
  const target = m ? Number(m[2]) : 0
  const reduce = useReducedMotion()
  const [n, setN] = useState(reduce || !m ? target : 0)
  useEffect(() => {
    if (reduce || !m) return
    const c = animate(0, target, { duration: 1.2, delay, ease: EASE_OUT, onUpdate: (v) => setN(Math.round(v)) })
    return () => c.stop()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target, delay, reduce])
  return <span className="tabular-nums">{m ? `${m[1]}${n}${m[3]}` : value}</span>
}

/** Org "logo": a rounded initials tile. */
export function OrgMark({ initials, color, size = 36, radius = 10 }) {
  return (
    <span
      className="flex shrink-0 items-center justify-center font-display text-white ring-1 ring-ink/10"
      style={{ width: size, height: size, borderRadius: radius, background: color, fontSize: size * 0.36 }}
      aria-hidden
    >
      {initials}
    </span>
  )
}

/** Downloads the CV if it exists; otherwise says so instead of serving a 404. */
export function useResume() {
  const { show } = useToast()
  return async (e) => {
    e?.preventDefault()
    try {
      const res = await fetch(rc.resume, { method: 'HEAD' })
      if (!res.ok || !(res.headers.get('content-type') || '').includes('pdf')) throw new Error('missing')
      const a = document.createElement('a')
      a.href = rc.resume
      a.download = 'Syed-Zeeshan-CV.pdf'
      a.click()
      show('Résumé downloading…')
    } catch {
      show('Résumé on request — copy my email and I’ll send it')
    }
  }
}
