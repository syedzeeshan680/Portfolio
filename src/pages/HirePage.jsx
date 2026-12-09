import PageTransition from '../components/PageTransition'
import Reveal from '../components/Reveal'
import { services, process, profile } from '../data/portfolioData'
import { useToast } from '../hooks/ToastProvider'

export default function HirePage() {
  const { copyEmail } = useToast()
  return (
    <PageTransition>
      <section className="bg-forest px-4 pb-20 pt-28 text-mint md:px-14 md:pb-28 md:pt-40">
        <Reveal className="mx-auto max-w-[1240px]">
          <p className="font-display text-[15px] uppercase tracking-[0.06em] text-lime">For founders & clients</p>
          <h1 className="mt-5 max-w-[16ch] font-display text-[clamp(44px,7vw,104px)] leading-[0.94]">
            Need something <span className="text-lime">designed?</span>
          </h1>
          <p className="mt-6 max-w-[52ch] text-[18px] leading-relaxed text-mint/70">
            Mobile apps, SaaS dashboards, design systems, Framer & Webflow sites and game UI — designed end-to-end and handed off ready to build.
          </p>
          <button onClick={copyEmail} className="mt-8 rounded-full bg-lime px-6 py-3.5 text-[16px] font-semibold text-ink transition-transform hover:-translate-y-0.5">
            Start a project — copy email
          </button>
        </Reveal>
      </section>

      <section className="container-site pt-20 md:pt-28">
        <Reveal>
          <h2 className="text-[clamp(30px,4vw,48px)] font-medium leading-[1.05] tracking-[-0.02em]">
            Services, <span className="text-leaf">end to end.</span>
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={(i % 3) * 0.06} className="rounded-3xl bg-ink/[0.04] p-7 transition-colors hover:bg-mint">
              <p className="text-[13px] font-semibold tabular-nums text-ink/40">0{i + 1}</p>
              <h3 className="mt-4 text-[22px] font-semibold tracking-[-0.02em]">{s.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink/65">{s.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-site pt-24 md:pt-32">
        <Reveal>
          <h2 className="text-[clamp(30px,4vw,48px)] font-medium leading-[1.05] tracking-[-0.02em]">
            How a project <span className="text-leaf">runs.</span>
          </h2>
        </Reveal>
        <ol className="mt-10 grid gap-px overflow-hidden rounded-3xl bg-ink/10 md:grid-cols-4">
          {process.map((p, i) => (
            <Reveal as="li" key={p.step} delay={i * 0.06} className="bg-white p-7">
              <p className="font-display text-[56px] font-light leading-none text-leaf">{p.step}</p>
              <h3 className="mt-6 text-[20px] font-semibold">{p.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink/65">{p.body}</p>
            </Reveal>
          ))}
        </ol>
        <Reveal className="mt-10 rounded-3xl bg-lime p-7 md:flex md:items-center md:justify-between md:p-8">
          <p className="text-[clamp(20px,2.2vw,28px)] font-semibold tracking-[-0.02em]">Based in {profile.location}, working worldwide.</p>
          <a href={profile.whatsapp} target="_blank" rel="noreferrer" className="link-wipe mt-4 text-[17px] font-bold md:mt-0">Message on WhatsApp →</a>
        </Reveal>
      </section>
    </PageTransition>
  )
}
