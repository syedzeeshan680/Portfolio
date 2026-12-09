import { motion } from 'framer-motion'
import { MapPin, Globe2, Copy } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import Reveal, { EASE } from '../components/Reveal'
import { profile, experience, education, certifications, certIssuer, stack, socials } from '../data/portfolioData'
import { useToast } from '../hooks/ToastProvider'

export default function WhoPage() {
  const { copyEmail } = useToast()

  return (
    <PageTransition>
      {/* ------------------------------------------------------------ INTRO */}
      <section className="container-site pt-28 md:pt-40">
        <p className="inline-flex items-center gap-1.5 text-[13px] font-medium text-ink/55">
          <span className="text-[19px] font-light leading-none">{'{'}</span> Who <span className="text-[19px] font-light leading-none">{'}'}</span>
        </p>
        <motion.h1
          className="mt-4 max-w-[17ch] font-display text-[clamp(40px,6.4vw,92px)] leading-[0.98]"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
        >
          Hi, I’m Zeeshan. I lead designers and build{' '}
          <span className="relative inline-block">
            <motion.span
              className="absolute -inset-x-[0.06em] -bottom-[0.04em] top-[0.2em] origin-left rounded-[0.1em] bg-lime"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.7 }}
            />
            <span className="relative">systems that ship.</span>
          </span>
        </motion.h1>

        <div className="mt-14 grid gap-10 md:mt-20 md:grid-cols-[minmax(0,380px)_minmax(0,1fr)] md:gap-16">
          {/* ID card */}
          <Reveal>
            <div className="relative rounded-[28px] bg-mint p-6 md:p-7">
              <div className="flex aspect-[4/3] items-center justify-center rounded-[20px] bg-ink">
                <span className="font-display text-[clamp(72px,10vw,120px)] leading-none text-lime">{profile.initials}</span>
              </div>
              <p className="mt-5 text-[22px] font-semibold tracking-[-0.02em]">{profile.legalName}</p>
              <p className="mt-0.5 text-[15px] text-ink/60">{profile.title}</p>
              <p className="text-[15px] text-ink/60">also {profile.secondaryTitle}</p>
              <ul className="mt-5 space-y-2 border-t border-ink/10 pt-5 text-[14px] font-medium">
                <li className="flex items-center gap-2"><MapPin className="h-4 w-4 text-leaf" /> {profile.location}</li>
                <li className="flex items-center gap-2"><Globe2 className="h-4 w-4 text-leaf" /> {profile.availability}</li>
              </ul>
              <p className="absolute -right-2 -top-5 rotate-[5deg] rounded-full bg-lime px-3 py-1 font-hand text-[22px] font-bold leading-none ring-[1.5px] ring-ink">
                that’s me!
              </p>
            </div>
          </Reveal>

          <div className="min-w-0">
            <Reveal>
              <p className="text-[clamp(20px,2vw,26px)] font-medium leading-[1.5] tracking-[-0.01em]">{profile.intro}</p>
              <p className="mt-6 text-[17px] leading-[1.7] text-ink/65">{profile.focus}</p>
            </Reveal>
            <Reveal delay={0.1}>
              <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-ink/10 pt-6 sm:grid-cols-3">
                {[
                  ['Experience', `${profile.years}+ years`],
                  ['Team', `Leading ${profile.mentees} designers`],
                  ['Portfolio', `${profile.products}+ products directed`],
                  ['Based in', 'Karachi, PK (GMT+5)'],
                  ['Works', 'Remote, worldwide'],
                  ['Craft', 'Product · Systems · Game UI'],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-[13px] font-medium text-ink/45">{k}</dt>
                    <dd className="mt-1 text-[15px] font-semibold">{v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------ NOTE */}
      <section className="mt-24 bg-forest px-6 py-24 text-mint md:mt-32 md:py-32">
        <Reveal className="mx-auto max-w-[680px]">
          <p className="font-display text-[15px] uppercase tracking-[0.06em] text-lime">A note on the journey</p>
          <div className="mt-6 space-y-6 text-[19px] font-medium leading-[1.7] text-mint/85 md:text-[21px]">
            <p>
              I trained in Communication Design at the Karachi School of Art, and my first job was as a graphic designer — brand
              identities, marketing visuals, the occasional UI asset. That last part became the whole thing.
            </p>
            <p>
              FinTech taught me that trust is a design material: on Kamel Pay, every confirmation screen mattered. Freelancing taught
              me range — SaaS dashboards one week, a pirate-themed bingo lobby the next. Game UI taught me that delight and clarity are
              not opposites.
            </p>
            <p>
              Today I lead the UI design team at Cubix: assigning work, mentoring designers, and making sure what we design in Figma
              survives the trip to production. I still open React and Tailwind myself, because the best hand-off is the one where
              nothing gets lost.
            </p>
          </div>
          <p className="mt-10 font-hand text-[44px] leading-none text-mint">Zeeshan</p>
          <p className="mt-2 text-[13px] font-semibold text-mint/50">{profile.location}</p>
        </Reveal>
      </section>

      {/* ------------------------------------------------------------ EXPERIENCE */}
      <TwoCol label="Experience" sub="Where I’ve led, designed and shipped.">
        <ol>
          {experience.map((e, i) => (
            <Reveal as="li" key={`${e.company}-${e.role}`} delay={i * 0.04} className="grid gap-2 border-t border-ink/10 py-7 sm:grid-cols-[200px_minmax(0,1fr)] sm:gap-8">
              <div>
                <p className="text-[14px] font-semibold tabular-nums text-ink/50">{e.period}</p>
                <p className="mt-1 text-[15px] font-semibold">{e.company}</p>
              </div>
              <div>
                <h3 className="flex flex-wrap items-center gap-2 text-[clamp(19px,1.8vw,22px)] font-semibold tracking-[-0.02em]">
                  {e.role}
                  {e.current && <span className="rounded-full bg-lime px-2 py-0.5 text-[11px] font-bold uppercase tracking-[0.08em]">Now</span>}
                </h3>
                <p className="mt-2 text-[16px] leading-relaxed text-ink/65">{e.description}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </TwoCol>

      {/* ------------------------------------------------------------ EDUCATION */}
      <TwoCol label="Education & certifications" sub="Formal training, then continuous learning.">
        <Reveal className="grid gap-2 border-t border-ink/10 py-7 sm:grid-cols-[200px_minmax(0,1fr)] sm:gap-8">
          <p className="text-[14px] font-semibold text-ink/50">Diploma · 4 years</p>
          <div>
            <h3 className="text-[clamp(19px,1.8vw,22px)] font-semibold tracking-[-0.02em]">{education.degree}</h3>
            <p className="mt-1 text-[16px] text-ink/65">{education.school}</p>
            <p className="text-[14px] text-ink/45">{education.note}</p>
          </div>
        </Reveal>
        <Reveal className="grid gap-2 border-t border-ink/10 py-7 sm:grid-cols-[200px_minmax(0,1fr)] sm:gap-8">
          <p className="text-[14px] font-semibold text-ink/50">{certIssuer}</p>
          <div>
            <h3 className="text-[clamp(19px,1.8vw,22px)] font-semibold tracking-[-0.02em]">Google UX Design & Project Management</h3>
            <ul className="mt-4 space-y-2.5">
              {certifications.map((c) => (
                <li key={c.name} className="flex items-baseline justify-between gap-4 border-b border-dashed border-ink/10 pb-2.5 text-[15px]">
                  <span className="text-ink/80">{c.name}</span>
                  <span className="shrink-0 tabular-nums text-ink/45">{c.year}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </TwoCol>

      {/* ------------------------------------------------------------ STACK */}
      <section className="container-site pt-24 md:pt-32">
        <Reveal>
          <h2 className="text-[clamp(30px,4vw,48px)] font-medium leading-[1.05] tracking-[-0.02em]">
            Design stack <span className="text-leaf">& capabilities.</span>
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {stack.map((g, i) => (
            <Reveal key={g.group} delay={i * 0.08} className={`rounded-3xl p-7 ${i === 1 ? 'bg-ink text-white' : i === 2 ? 'bg-lime' : 'bg-ink/[0.04]'}`}>
              <p className="text-[13px] font-semibold uppercase tracking-[0.12em] opacity-60">0{i + 1}</p>
              <h3 className="mt-3 text-[22px] font-semibold tracking-[-0.02em]">{g.group}</h3>
              <ul className="mt-5 space-y-2.5">
                {g.items.map((it) => (
                  <li key={it} className="flex gap-2.5 text-[15px] leading-snug">
                    <span className="mt-[0.45em] h-1.5 w-1.5 shrink-0 rounded-full bg-current opacity-50" />
                    {it}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ------------------------------------------------------------ CTA */}
      <section className="mt-24 bg-lime px-6 py-20 text-ink md:mt-32">
        <Reveal className="mx-auto max-w-[1100px]">
          <h2 className="font-display text-[clamp(44px,7vw,104px)] leading-[0.92]">Let’s build what’s next.</h2>
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-[18px] font-bold md:text-[21px]">
            <button onClick={copyEmail} className="link-wipe inline-flex items-center gap-2">
              <Copy className="h-5 w-5" /> {profile.email}
            </button>
            <a href={profile.whatsapp} target="_blank" rel="noreferrer" className="link-wipe">WhatsApp</a>
            {socials.slice(0, 3).map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="link-wipe">{s.label}</a>
            ))}
          </div>
        </Reveal>
      </section>
    </PageTransition>
  )
}

function TwoCol({ label, sub, children }) {
  return (
    <section className="container-site grid gap-6 pt-24 md:grid-cols-[minmax(0,300px)_minmax(0,1fr)] md:gap-16 md:pt-32">
      <Reveal className="md:sticky md:top-28 md:self-start">
        <h2 className="text-[clamp(28px,3.4vw,42px)] font-medium leading-[1.05] tracking-[-0.02em]">{label}</h2>
        <p className="mt-2 text-[15px] text-ink/55">{sub}</p>
      </Reveal>
      <div className="min-w-0 border-b border-ink/10">{children}</div>
    </section>
  )
}
