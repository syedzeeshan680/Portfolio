import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Search, CornerDownLeft } from 'lucide-react'
import { caseStudies } from '../../data/portfolioData'

const PAGES = [
  { label: 'All work', hint: 'Page', to: '/work' },
  { label: 'Recruiter view', hint: 'Page', to: '/recruiter' },
  { label: 'Hire me', hint: 'Page', to: '/hire' },
  { label: 'About', hint: 'Page', to: '/about' },
  { label: 'Playground', hint: 'Page', to: '/playground' },
]

export default function QuickJump({ open, onClose, onGo }) {
  const [q, setQ] = useState('')
  const [i, setI] = useState(0)
  const input = useRef(null)

  const items = useMemo(() => {
    const all = [...caseStudies.map((c) => ({ label: c.title, hint: 'Case study', to: `/work/${c.slug}` })), ...PAGES]
    const n = q.trim().toLowerCase()
    return n ? all.filter((x) => `${x.label} ${x.hint}`.toLowerCase().includes(n)) : all
  }, [q])

  useEffect(() => {
    if (open) {
      setQ('')
      setI(0)
      setTimeout(() => input.current?.focus(), 30)
    }
  }, [open])

  const onKey = (e) => {
    if (e.key === 'Escape') onClose()
    if (e.key === 'ArrowDown') { e.preventDefault(); setI((v) => Math.min(v + 1, items.length - 1)) }
    if (e.key === 'ArrowUp') { e.preventDefault(); setI((v) => Math.max(v - 1, 0)) }
    if (e.key === 'Enter' && items[i]) onGo(items[i].to)
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[120] flex items-start justify-center bg-[#141615]/40 px-4 pt-[14vh] backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(e) => e.target === e.currentTarget && onClose()}
        >
          <motion.div
            role="dialog"
            aria-label="Quick jump"
            className="w-full max-w-[520px] overflow-hidden rounded-[22px] bg-white font-jakarta text-[#141615] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.5)]"
            initial={{ y: 16, scale: 0.97 }}
            animate={{ y: 0, scale: 1 }}
            exit={{ y: 8, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center gap-3 border-b border-black/[0.07] px-5 py-4">
              <Search className="h-4 w-4 text-[#4A524D]" />
              <input
                ref={input}
                value={q}
                onChange={(e) => { setQ(e.target.value); setI(0) }}
                onKeyDown={onKey}
                placeholder="Jump to a case study or page…"
                className="flex-1 bg-transparent text-[15px] font-medium outline-none placeholder:text-[#4A524D]/60"
              />
              <kbd className="rounded-md bg-[#F2F4F3] px-1.5 py-0.5 text-[11px] font-semibold text-[#4A524D]">esc</kbd>
            </div>
            <ul className="max-h-[50vh] overflow-y-auto p-2">
              {items.length === 0 && <li className="px-3 py-6 text-center text-[14px] text-[#4A524D]">Nothing matches “{q}”.</li>}
              {items.map((x, k) => (
                <li key={x.to}>
                  <button
                    onMouseEnter={() => setI(k)}
                    onClick={() => onGo(x.to)}
                    className={`flex w-full items-center justify-between rounded-[12px] px-3 py-2.5 text-left text-[14px] font-semibold ${k === i ? 'bg-[#C6F432]' : ''}`}
                  >
                    {x.label}
                    <span className="flex items-center gap-2 text-[12px] font-medium text-[#4A524D]">
                      {x.hint}
                      {k === i && <CornerDownLeft className="h-3.5 w-3.5" />}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
