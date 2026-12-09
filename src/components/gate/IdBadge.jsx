import { useEffect, useRef } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion'
import { profile, gate } from '../../data/portfolioData'
import Avatar from './Avatar'

const clamp = (v, min, max) => Math.min(max, Math.max(min, v))

/**
 * Lanyard + ID card hanging from the top of the viewport, behaving like a pendulum.
 *  - swings in on load (and whenever `swingSignal` changes)
 *  - idles with a gentle sway while `motionOn`
 *  - leans toward the cursor on hover, tilts in 3D
 *  - can be grabbed and swung; springs back with a damped swing on release
 */
export default function IdBadge({ access, swingSignal = 0, motionOn = true }) {
  const rootRef = useRef(null)
  const dragging = useRef(false)
  const hovering = useRef(false)
  const angleTarget = useMotionValue(0)
  const rotate = useSpring(angleTarget, { stiffness: 42, damping: 4.2, mass: 1.2 })
  const tiltTarget = useMotionValue(0)
  const tiltY = useSpring(tiltTarget, { stiffness: 140, damping: 16 })

  // Swing in on load / when rung.
  useEffect(() => {
    rotate.jump(swingSignal ? -9 : 11)
    angleTarget.set(0)
  }, [swingSignal, rotate, angleTarget])

  // Gentle idle sway.
  useEffect(() => {
    if (!motionOn) return
    let dir = 1
    const id = setInterval(() => {
      if (dragging.current || hovering.current) return
      dir *= -1
      angleTarget.set(dir * 1.2)
    }, 2600)
    return () => {
      clearInterval(id)
      angleTarget.set(0)
    }
  }, [motionOn, angleTarget])

  const angleFromPointer = (e) => {
    const r = rootRef.current.getBoundingClientRect()
    const dx = e.clientX - (r.left + r.width / 2)
    const dy = Math.max(80, e.clientY - r.top)
    return (-Math.atan2(dx, dy) * 180) / Math.PI
  }

  useEffect(() => {
    const move = (e) => dragging.current && angleTarget.set(clamp(angleFromPointer(e), -32, 32))
    const up = () => {
      if (!dragging.current) return
      dragging.current = false
      document.body.style.cursor = ''
      angleTarget.set(0)
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    window.addEventListener('pointercancel', up)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
      window.removeEventListener('pointercancel', up)
    }
  }, [angleTarget])

  const onHover = (e) => {
    if (dragging.current || e.pointerType !== 'mouse') return
    hovering.current = true
    angleTarget.set(clamp(angleFromPointer(e) * 0.35, -4, 4))
    const r = e.currentTarget.getBoundingClientRect()
    tiltTarget.set(((e.clientX - r.left) / r.width - 0.5) * 16)
  }
  const onLeave = () => {
    hovering.current = false
    if (dragging.current) return
    angleTarget.set(0)
    tiltTarget.set(0)
  }
  const onDown = (e) => {
    dragging.current = true
    document.body.style.cursor = 'grabbing'
    tiltTarget.set(0)
    angleTarget.set(clamp(angleFromPointer(e), -32, 32))
  }

  return (
    <div ref={rootRef} className="relative flex flex-1 flex-col items-center [perspective:1400px]">
      <motion.div className="flex flex-1 flex-col items-center" style={{ rotate, transformOrigin: '50% 0%' }}>
        <Strap />
        <Clasp />
        <motion.div
          onPointerMove={onHover}
          onPointerLeave={onLeave}
          onPointerDown={onDown}
          style={{ rotateY: tiltY }}
          className="relative -mt-[18px] w-[300px] cursor-grab touch-none select-none sm:w-[325px]"
        >
          <Card access={access} />
        </motion.div>
      </motion.div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */

function Strap() {
  const text = Array.from({ length: 14 }, () => 'Syed Zeeshan • Design Lead • ').join('')
  return (
    <div className="relative min-h-[56px] w-[34px] flex-1 overflow-hidden bg-[#161817] shadow-[inset_-5px_0_8px_-5px_rgba(255,255,255,0.14),inset_5px_0_8px_-5px_rgba(0,0,0,0.7)]">
      <span
        className="absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap font-mono text-[10px] font-medium tracking-[0.18em] text-white/55 [writing-mode:vertical-rl]"
        aria-hidden
      >
        {text}
      </span>
    </div>
  )
}

/** Black plastic badge holder that grips the card's slot. */
function Clasp() {
  return (
    <div className="relative z-10 -mt-px flex flex-col items-center" aria-hidden>
      {/* strap loop */}
      <div className="h-[14px] w-[40px] rounded-b-[6px] bg-[#161817]" />
      {/* holder */}
      <div className="relative -mt-[3px] h-[46px] w-[78px] rounded-[12px] bg-gradient-to-b from-[#2A2C2B] to-[#121312] shadow-[0_8px_14px_-6px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.14)]">
        <div className="absolute inset-x-[12px] top-[10px] h-[9px] rounded-full bg-[#050505] shadow-[inset_0_1px_2px_rgba(0,0,0,0.9)]" />
        <div className="absolute inset-x-[18px] bottom-[8px] h-[8px] rounded-[3px] bg-[#0B0C0B] shadow-[inset_0_1px_1px_rgba(255,255,255,0.08)]" />
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */

const accessCopy = (access) => {
  if (access.state === 'granted') return { text: 'Access granted ✓', dots: ['#16A34A', '#22C55E'], tone: 'text-[#15803D]' }
  if (access.state === 'ready') return { text: `${access.label} pass ready`, dots: ['#181A19', '#22C55E'], tone: 'text-[#181A19]' }
  return { text: 'Awaiting scan', dots: ['#181A19', '#C8F53B'], tone: 'text-[#181A19]/70' }
}

function Card({ access }) {
  const a = accessCopy(access)
  return (
    <div className="rounded-[24px] bg-white/70 p-[3px] shadow-[0_24px_50px_-12px_rgba(0,0,0,0.16)] ring-1 ring-black/[0.07] backdrop-blur">
      <div className="rounded-[22px] bg-white p-4">
        {/* header + portrait as one block */}
        <div className="overflow-hidden rounded-[16px]">
          <div className="flex items-center justify-between bg-[#222423] px-4 py-3 text-white">
            <span className="font-jakarta text-[14px] font-medium tracking-[-0.01em]">Design pass</span>
            <span className="font-mono text-[11px] tracking-wider text-neutral-400">{gate.serial}</span>
          </div>
          <div className="relative aspect-[4/3.3] overflow-hidden bg-[#ECEAE4]">
            <Avatar variant="portrait" />
            {/* coral geometric accent */}
            <svg viewBox="0 0 100 100" className="pointer-events-none absolute bottom-0 left-0 h-[62%] w-[38%]" preserveAspectRatio="none" aria-hidden>
              <path d="M8 100 L58 6 Q62 0 66 6 L100 100 Z" fill="#E8613F" />
              <path d="M8 100 L58 6 Q62 0 66 6 L100 100 Z" fill="none" stroke="#141615" strokeWidth="5" strokeLinejoin="round" />
            </svg>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/10 to-transparent" />
          </div>
        </div>

        {/* name & role */}
        <div className="mt-4 px-1">
          <h2 className="font-serif text-[30px] italic leading-tight text-[#181A19]">{profile.name}</h2>
          <p className="mt-1 flex items-center gap-1.5 font-jakarta text-[12px] text-[#6B726E]">
            UI/UX Design Team Lead
            <span className="text-[#6B726E]/50">•</span>
            <span className="relative inline-flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
              <span className="relative inline-block h-1.5 w-1.5 rounded-full bg-emerald-500" />
            </span>
            <span className="text-[#2F7A4F]">Open to new roles</span>
          </p>
        </div>

        {/* stats */}
        <div className="mt-4 grid grid-cols-3 border-y border-neutral-200/80 px-1 py-3 text-left">
          {gate.metrics.map((m, i) => (
            <div key={m.label} className={i ? 'border-l border-neutral-200/80 pl-4' : ''}>
              <p className="font-jakarta text-[18px] font-bold leading-none tracking-[-0.02em] text-[#181A19]">{m.value}</p>
              <p className="mt-1 font-jakarta text-[11px] text-[#6B726E]">{m.label}</p>
            </div>
          ))}
        </div>

        {/* access */}
        <motion.div
          className="mt-3.5 flex items-center justify-between rounded-full px-3.5 py-2 font-jakarta text-[11px]"
          animate={{ backgroundColor: access.state === 'granted' ? '#DCFCE7' : '#F2F4F3' }}
          transition={{ duration: 0.3 }}
        >
          <span className="text-neutral-400">Access</span>
          <span className={`flex min-w-0 items-center gap-1.5 font-semibold ${a.tone}`}>
            {a.dots.map((c, i) => (
              <motion.span key={i} className="h-2 w-2 shrink-0 rounded-full" animate={{ backgroundColor: c }} transition={{ duration: 0.3 }} />
            ))}
            <span className="relative inline-flex h-[14px] min-w-[120px] items-center justify-end overflow-hidden">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={a.text}
                  className="whitespace-nowrap"
                  initial={{ y: 10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -10, opacity: 0 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                >
                  {a.text}
                </motion.span>
              </AnimatePresence>
            </span>
          </span>
        </motion.div>

        {/* signature + barcode */}
        <div className="mt-4 flex items-end justify-between px-1 pb-1">
          <div>
            <p className="font-serif text-[18px] italic leading-none text-[#181A19]">{profile.name}</p>
            <p className="mt-1.5 font-jakarta text-[10px] text-neutral-400">Karachi • Open to remote</p>
          </div>
          <Barcode />
        </div>
      </div>
    </div>
  )
}

const BARS = [2, 1, 1, 1, 3, 1, 1, 2, 2, 1, 1, 1, 3, 2, 1, 1, 2, 1, 1, 3, 1, 1, 2, 1, 1, 2, 3, 1, 1, 1, 2, 1]
function Barcode() {
  let x = 0
  const rects = BARS.map((w, i) => {
    const r = i % 2 === 0 ? <rect key={i} x={x} y="0" width={w} height="26" fill="#181A19" /> : null
    x += w
    return r
  })
  return (
    <svg viewBox={`0 0 ${x} 26`} preserveAspectRatio="none" className="h-[26px] w-[64px] shrink-0" aria-label="Barcode">
      {rects}
    </svg>
  )
}
