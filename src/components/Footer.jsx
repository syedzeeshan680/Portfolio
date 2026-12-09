import { Link } from 'react-router-dom'
import { Copy, ArrowUp } from 'lucide-react'
import { profile, socials, navLinks } from '../data/portfolioData'
import { useToast } from '../hooks/ToastProvider'
import Reveal from './Reveal'

export default function Footer() {
  const { copyEmail } = useToast()
  return (
    <footer className="container-site pb-10 pt-24">
      <Reveal className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-ink/[0.04] p-6 md:flex-row md:items-center md:p-8">
        <div>
          <p className="text-[clamp(22px,2.4vw,30px)] font-semibold leading-tight tracking-[-0.02em]">Got a product that needs to make sense?</p>
          <p className="mt-1 text-[15px] text-ink/60">I reply to every message — usually within a day.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={copyEmail}
            className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-[15px] font-semibold text-white transition-transform hover:-translate-y-0.5"
          >
            <Copy className="h-4 w-4" /> Copy email
          </button>
          <Link
            to="/work"
            className="rounded-full bg-white px-5 py-3 text-[15px] font-semibold ring-1 ring-ink/15 transition-transform hover:-translate-y-0.5"
          >
            See the work
          </Link>
        </div>
      </Reveal>

      <div className="mt-16 grid gap-10 border-t border-ink/10 pt-8 md:grid-cols-[1.4fr_1fr_1fr_auto]">
        <div>
          <p className="text-[14px] text-ink/50">Write to me</p>
          <button onClick={copyEmail} className="mt-1 text-left text-[clamp(18px,2vw,24px)] font-semibold underline decoration-ink/20 underline-offset-4 hover:decoration-ink">
            {profile.email}
          </button>
          <a href={profile.whatsapp} target="_blank" rel="noreferrer" className="mt-2 block text-[15px] text-ink/60 hover:text-ink">
            WhatsApp · {profile.phone}
          </a>
        </div>
        <nav aria-label="Footer">
          <p className="text-[13px] font-medium text-ink/50">Pages</p>
          <ul className="mt-3 space-y-2 text-[15px] font-medium">
            {[{ to: '/', label: 'Home' }, ...navLinks, { to: '/recruiter', label: 'Recruiter' }].map((l) => (
              <li key={l.to}><Link to={l.to} className="text-ink/70 hover:text-ink">{l.label}</Link></li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="text-[13px] font-medium text-ink/50">Elsewhere</p>
          <ul className="mt-3 space-y-2 text-[15px] font-medium">
            {socials.map((s) => (
              <li key={s.label}><a href={s.href} target="_blank" rel="noreferrer" className="text-ink/70 hover:text-ink">{s.label} ↗</a></li>
            ))}
          </ul>
        </div>
        <div className="md:text-right">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 px-4 py-2 text-[13px] font-semibold text-ink/70 hover:border-ink hover:text-ink"
          >
            <ArrowUp className="h-3.5 w-3.5" /> Back to top
          </button>
        </div>
      </div>

      <p className="mt-12 text-center text-[13px] text-ink/40">
        Designed &amp; built by {profile.name} · {profile.location} · © {new Date().getFullYear()}
      </p>
    </footer>
  )
}
