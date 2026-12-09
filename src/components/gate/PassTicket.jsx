import { motion } from 'framer-motion'
import { Clock, ArrowRight, Paperclip } from 'lucide-react'
import { gate, profile } from '../../data/portfolioData'
import Avatar from './Avatar'

const TONES = {
  dark: {
    card: 'bg-[#222423] text-white',
    tag: 'text-neutral-400',
    title: 'text-white',
    desc: 'text-neutral-300',
    meta: 'text-neutral-400',
    line: 'border-white/25',
    stub: 'text-white',
  },
  lime: {
    card: 'bg-[#C8F53B] text-[#181A19]',
    tag: 'text-neutral-700',
    title: 'text-[#181A19]',
    desc: 'text-neutral-800',
    meta: 'text-neutral-700',
    line: 'border-[#181A19]/30',
    stub: 'text-[#181A19]',
  },
}

const ease = [0.16, 1, 0.3, 1]

export default function PassTicket({ pass, index, lastPass, onHover, onLeave, onSelect }) {
  const t = TONES[pass.tone]
  // The founder pass uses lime type on charcoal, as in the reference.
  const titleClass = pass.id === 'client' ? 'text-[#C8F53B]' : t.title
  const descClass = pass.id === 'client' ? 'text-[#C8F53B]/80' : t.desc

  return (
    <motion.a
      href={pass.to}
      onClick={(e) => {
        e.preventDefault()
        onSelect(pass)
      }}
      onMouseEnter={() => onHover(pass)}
      onFocus={() => onHover(pass)}
      onMouseLeave={onLeave}
      onBlur={onLeave}
      aria-label={`I'm a ${pass.label}. ${pass.desc} ${pass.time}.`}
      className={`group relative grid min-h-[138px] cursor-pointer grid-cols-[1fr_84px] overflow-hidden rounded-[18px] shadow-[0_10px_24px_-14px_rgba(0,0,0,0.35)] outline-none transition-shadow duration-300 hover:shadow-[0_22px_40px_-16px_rgba(0,0,0,0.45)] focus-visible:ring-2 focus-visible:ring-[#181A19] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--gate-bg)] ${t.card}`}
      initial={{ opacity: 0, x: 36 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, ease, delay: 0.3 + index * 0.1 }}
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.99 }}
    >
      {/* main body */}
      <div className="relative min-w-0 px-5 py-4">
        <div className="relative z-10 flex h-full flex-col">
          <span className={`font-jakarta text-[11px] font-medium ${t.tag}`}>I’m a</span>
          <h3 className={`mt-1 font-jakarta text-[26px] font-semibold leading-[1.05] tracking-[-0.03em] sm:text-[28px] ${titleClass}`}>{pass.label}</h3>
          <p className={`mt-1.5 max-w-[200px] font-jakarta text-[12px] font-medium leading-snug sm:max-w-[270px] md:max-w-[200px] lg:max-w-[210px] xl:max-w-[270px] ${descClass}`}>{pass.desc}</p>
          <div className={`mt-auto flex items-center gap-2 pt-3 font-jakarta text-[11px] font-medium ${t.meta}`}>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3 w-3" strokeWidth={2.4} /> {pass.time}
            </span>
            {lastPass && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#353A26] px-2 py-0.5 text-[10px] font-semibold text-[#C8F53B]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C8F53B]" /> Your last pass
              </span>
            )}
          </div>
        </div>

        {/* mini graphic */}
        <div className="pointer-events-none absolute bottom-0 right-3 top-0 hidden w-[150px] sm:block lg:w-[130px] xl:w-[160px]" aria-hidden>
          <div className="absolute inset-0 transition-transform duration-500 ease-out-expo group-hover:-translate-y-1 group-hover:rotate-[-2deg] group-hover:scale-[1.06]">
            {pass.id === 'recruiter' && <MiniBadge />}
            {pass.id === 'design-lead' && <MiniDeck />}
            {pass.id === 'client' && <MiniPricing />}
          </div>
        </div>
      </div>

      {/* stub */}
      <div className={`relative flex flex-col items-center justify-center gap-1.5 ${t.stub}`}>
        <span className={`absolute bottom-3 left-0 top-3 border-l-2 border-dashed ${t.line}`} />
        {/* perforation notches — punched in the canvas colour */}
        <span className="absolute -left-[11px] -top-[10px] h-5 w-5 rounded-full bg-[var(--gate-bg)] transition-colors duration-500" />
        <span className="absolute -bottom-[10px] -left-[11px] h-5 w-5 rounded-full bg-[var(--gate-bg)] transition-colors duration-500" />
        <span className="font-jakarta text-[20px] font-bold tabular-nums tracking-[-0.02em]">{pass.n}</span>
        <ArrowRight className="h-3.5 w-3.5 opacity-70 transition-transform duration-300 ease-out-expo group-hover:translate-x-1 group-hover:opacity-100" strokeWidth={2.4} />
      </div>
    </motion.a>
  )
}

/* -------------------------------------------------------------------------- */
/*  Mini graphics                                                              */
/* -------------------------------------------------------------------------- */

const TOOLS = [
  { k: 'F', bg: '#1E1E1E', fg: '#F24E1E' },
  { k: 'Ae', bg: '#00005B', fg: '#9999FF' },
  { k: 'B', bg: '#E8613F', fg: '#FFFFFF' },
  { k: 'Fr', bg: '#111111', fg: '#FFFFFF' },
]

function MiniBadge() {
  return (
    <div className="absolute right-1 top-1/2 w-[112px] -translate-y-1/2 rotate-[5deg] rounded-[8px] bg-white p-2 text-[#181A19] shadow-[0_12px_22px_-8px_rgba(0,0,0,0.6)]">
      <Paperclip className="absolute -left-1.5 -top-2 h-4 w-4 -rotate-12 text-neutral-400" strokeWidth={2.2} />
      <div className="flex items-center gap-1.5">
        <span className="h-[26px] w-[26px] shrink-0 overflow-hidden rounded-[5px] ring-1 ring-black/10">
          <Avatar />
        </span>
        <span className="min-w-0 leading-tight">
          <span className="block truncate font-jakarta text-[8px] font-bold">{profile.name}</span>
          <span className="block truncate font-jakarta text-[6px] text-neutral-500">Product &amp; UI Lead</span>
        </span>
      </div>
      <span className="absolute right-1.5 top-[30px] -rotate-[10deg] rounded-[3px] border border-[#181A19] px-1 py-[1px] font-mono text-[5.5px] font-bold uppercase tracking-[0.08em] text-[#181A19]">
        Open to roles
      </span>
      <div className="mt-[18px] flex gap-1">
        {TOOLS.map((tl) => (
          <span key={tl.k} className="flex h-[14px] w-[14px] items-center justify-center rounded-[3px] font-jakarta text-[6px] font-bold" style={{ background: tl.bg, color: tl.fg }}>
            {tl.k}
          </span>
        ))}
      </div>
      <div className="mt-1.5 flex justify-between border-t border-dashed border-neutral-300 pt-1 font-mono text-[5.5px] font-semibold uppercase tracking-[0.06em] text-neutral-500">
        <span>5+ yrs</span>
        <span>15+ shipped</span>
      </div>
    </div>
  )
}

function Screen({ variant }) {
  return (
    <div className="space-y-[3px] p-[5px]">
      <div className="mx-auto mb-[3px] h-[2px] w-3 rounded-full bg-neutral-300" />
      {variant === 0 && (
        <>
          <div className="h-[14px] rounded-[3px] bg-neutral-200" />
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="flex items-center gap-[3px]">
              <div className="h-[6px] w-[6px] rounded-full bg-neutral-300" />
              <div className="h-[2px] flex-1 rounded-full bg-neutral-200" />
            </div>
          ))}
        </>
      )}
      {variant === 1 && (
        <>
          <div className="h-[3px] w-2/3 rounded-full bg-neutral-800" />
          <div className="grid grid-cols-2 gap-[3px]">
            {[0, 1, 2, 3].map((i) => <div key={i} className={`h-[13px] rounded-[2px] ${i === 0 ? 'bg-[#C8F53B]' : 'bg-neutral-200'}`} />)}
          </div>
          <div className="h-[2px] w-full rounded-full bg-neutral-200" />
          <div className="h-[2px] w-3/4 rounded-full bg-neutral-200" />
          <div className="mt-[3px] h-[6px] rounded-full bg-neutral-800" />
        </>
      )}
      {variant === 2 && (
        <>
          <div className="flex items-end gap-[2px] rounded-[3px] bg-neutral-100 p-[3px]" style={{ height: 22 }}>
            {[40, 70, 55, 90, 65].map((h, i) => <div key={i} className="flex-1 rounded-[1px] bg-neutral-300" style={{ height: `${h}%` }} />)}
          </div>
          {[0, 1, 2].map((i) => <div key={i} className="h-[2px] rounded-full bg-neutral-200" style={{ width: `${90 - i * 15}%` }} />)}
        </>
      )}
    </div>
  )
}

function MiniDeck() {
  const phones = [
    { r: -13, x: -34, y: 6, v: 0 },
    { r: 9, x: 34, y: 6, v: 2 },
    { r: 0, x: 0, y: -2, v: 1 },
  ]
  return (
    <div className="absolute inset-0">
      {/* sheets behind */}
      <div className="absolute left-1/2 top-1/2 h-[78px] w-[118px] -translate-x-1/2 -translate-y-[44%] -rotate-[8deg] rounded-[6px] bg-white/80 shadow-[0_8px_16px_-8px_rgba(0,0,0,0.35)]">
        <div className="grid h-full grid-cols-6 gap-[3px] p-[6px] opacity-60">
          {Array.from({ length: 24 }).map((_, i) => <div key={i} className="rounded-[1px] bg-neutral-200" />)}
        </div>
      </div>
      <div className="absolute left-1/2 top-1/2 h-[78px] w-[118px] -translate-x-1/2 -translate-y-[56%] rotate-[6deg] rounded-[6px] bg-white shadow-[0_8px_16px_-8px_rgba(0,0,0,0.35)]" />
      {phones.map((p, i) => (
        <div
          key={i}
          className={`absolute left-1/2 top-1/2 h-[92px] w-[48px] overflow-hidden rounded-[9px] bg-white shadow-[0_10px_18px_-8px_rgba(0,0,0,0.45)] ${i === 2 ? 'ring-[1.5px] ring-[#181A19]' : 'ring-1 ring-black/10'}`}
          style={{ transform: `translate(calc(-50% + ${p.x}px), calc(-50% + ${p.y}px)) rotate(${p.r}deg)`, zIndex: i === 2 ? 3 : 2 }}
        >
          <Screen variant={p.v} />
        </div>
      ))}
    </div>
  )
}

function MiniPricing() {
  return (
    <div className="absolute inset-0">
      <div className="absolute left-[4px] top-1/2 h-[82px] w-[80px] -translate-y-[58%] -rotate-[7deg] bg-[#C8F53B] p-2 text-[#181A19] shadow-[0_12px_20px_-10px_rgba(0,0,0,0.6)]">
        <p className="font-hand text-[16px] font-bold leading-none">let’s build</p>
        {/* hand-drawn rocket */}
        <svg viewBox="0 0 40 40" className="absolute bottom-1.5 left-2.5 h-[34px] w-[34px]" fill="none" stroke="#181A19" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M27 6c-6 1-11 6-14 13l7 7c7-3 12-8 13-14 0-3-1-5-6-6z" />
          <circle cx="24" cy="14" r="2.4" />
          <path d="M13 19l-5 1-3 5 6-1M20 26l-1 5-5 3 1-6" />
          <path d="M10 28c-2 1-3 3-3 6 3 0 5-1 6-3" />
        </svg>
      </div>
      <div className="absolute right-[2px] top-1/2 w-[78px] -translate-y-[22%] rotate-[5deg] rounded-[8px] bg-white px-2 py-1.5 text-[#181A19] shadow-[0_14px_24px_-10px_rgba(0,0,0,0.65)]">
        <p className="font-mono text-[6px] font-bold uppercase tracking-[0.14em] text-neutral-500">Plans from</p>
        <p className="mt-0.5 font-jakarta text-[17px] font-extrabold leading-none tracking-[-0.04em]">{gate.plansFrom}</p>
      </div>
    </div>
  )
}
