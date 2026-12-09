import { motion } from 'framer-motion'
import PageTransition from '../components/PageTransition'
import Reveal, { EASE } from '../components/Reveal'
import { explorations, palette, socials } from '../data/portfolioData'
import { useToast } from '../hooks/ToastProvider'

function Art({ kind, fg }) {
  switch (kind) {
    case 'city':
      return (
        <div className="absolute inset-x-0 bottom-0 flex h-[60%] items-end gap-[1%] px-[3%]">
          {[40, 70, 52, 88, 60, 76, 45, 92, 58, 68, 50, 80, 62].map((h, i) => (
            <motion.div key={i} className="flex-1 bg-black/60" style={{ height: `${h}%` }} whileHover={{ height: `${Math.min(h + 10, 100)}%` }}>
              {i % 3 === 0 && <div className="ml-[30%] mt-[20%] h-2 w-2" style={{ background: fg }} />}
            </motion.div>
          ))}
        </div>
      )
    case 'bingo':
      return (
        <div className="absolute right-6 top-6 grid grid-cols-3 gap-1.5">
          {[7, 22, 41, 13, '★', 58, 30, 64, 9].map((n, i) => (
            <span key={i} className={`flex h-10 w-10 items-center justify-center rounded-full text-[14px] font-bold ${n === '★' ? 'bg-ink text-amber-400' : 'bg-white/80'}`}>{n}</span>
          ))}
        </div>
      )
    case 'leaf':
      return <motion.div className="absolute -right-10 -top-10 h-48 w-48 rounded-[0_100%_0_100%]" style={{ background: fg }} animate={{ rotate: [0, 8, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }} />
    case 'bars':
      return (
        <div className="absolute right-6 top-6 w-32 space-y-2">
          {['Stock', 'Staff', 'Vibe'].map((l, i) => (
            <div key={l}>
              <p className="text-[11px] font-bold uppercase tracking-[0.1em] opacity-70">{l}</p>
              <div className="mt-1 h-2 rounded-full bg-black/25"><div className="h-full rounded-full bg-current" style={{ width: `${[80, 55, 92][i]}%` }} /></div>
            </div>
          ))}
        </div>
      )
    case 'motion':
      return (
        <motion.div
          className="absolute right-8 top-8 h-16 w-16 rounded-2xl bg-ink"
          animate={{ rotate: [0, 90, 180, 270, 360], borderRadius: ['16px', '50%', '16px', '50%', '16px'] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        />
      )
    case 'code':
      return (
        <pre className="absolute right-6 top-6 hidden rounded-2xl bg-forest p-4 font-mono text-[12px] leading-relaxed text-lime sm:block">
{`<Button
  variant="primary"
  size="lg">
  Ship it
</Button>`}
        </pre>
      )
    default:
      return null
  }
}

export default function PlaygroundPage() {
  const { show } = useToast()
  const copy = async (hex) => {
    try {
      await navigator.clipboard.writeText(hex)
      show(`${hex} copied`)
    } catch {
      show(hex)
    }
  }

  return (
    <PageTransition>
      <section className="container-site pt-28 md:pt-40">
        <Reveal>
          <p className="inline-flex items-center gap-1.5 text-[13px] font-medium text-ink/55">
            <span className="text-[19px] font-light leading-none">{'{'}</span> Playground <span className="text-[19px] font-light leading-none">{'}'}</span>
          </p>
          <h1 className="mt-3 max-w-[18ch] text-[clamp(36px,5vw,64px)] font-medium leading-[1.02] tracking-[-0.02em]">
            Side quests, game worlds <span className="text-leaf">& motion experiments.</span>
          </h1>
          <p className="mt-3 max-w-[52ch] text-[16px] text-ink/55">Things I make when nobody’s asked yet — explorations across game UI, 3D and AI-assisted prototyping.</p>
        </Reveal>

        <div className="mt-12 grid auto-rows-[280px] gap-4 md:grid-cols-3">
          {explorations.map((e, i) => (
            <motion.div
              key={e.title}
              className={`group relative overflow-hidden rounded-[28px] p-6 ${e.span ?? ''}`}
              style={{ background: e.bg, color: e.fg }}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: EASE, delay: (i % 3) * 0.06 }}
              whileHover={{ y: -4 }}
            >
              <Art kind={e.art} fg={e.fg} />
              <div className="absolute inset-x-6 bottom-6">
                <p className="text-[12px] font-bold uppercase tracking-[0.12em] opacity-70">{e.kind}</p>
                <p className="mt-1 font-display text-[clamp(26px,2.6vw,36px)] leading-none">{e.title}</p>
                <p className="mt-2 text-[13px] font-medium opacity-60">{e.tools}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <Reveal className="mt-20">
          <h2 className="text-[clamp(24px,2.6vw,32px)] font-medium tracking-[-0.02em]">This site’s palette — click to copy.</h2>
          <div className="mt-6 grid grid-cols-3 gap-3 md:grid-cols-6">
            {palette.map((c) => (
              <button
                key={c.hex}
                onClick={() => copy(c.hex)}
                className="group overflow-hidden rounded-2xl text-left ring-1 ring-black/[0.08] transition-transform hover:-translate-y-1"
              >
                <span className="block h-24 transition-[height] duration-300 group-hover:h-28" style={{ background: c.hex }} />
                <span className="block bg-white px-3 py-2">
                  <span className="block text-[13px] font-semibold">{c.name}</span>
                  <span className="block font-mono text-[11px] text-ink/50">{c.hex}</span>
                </span>
              </button>
            ))}
          </div>
        </Reveal>

        <Reveal className="mt-14">
          <a href={socials[0].href} target="_blank" rel="noreferrer" className="link-wipe text-[17px] font-semibold">
            Full visual archive on Behance ↗
          </a>
        </Reveal>
      </section>
    </PageTransition>
  )
}
