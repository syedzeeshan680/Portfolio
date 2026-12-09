import { Sparkles, Heart, Send, ArrowDownLeft, Plus, Coins, Shield, Crosshair, Search, Bell } from 'lucide-react'

/**
 * Illustrated, code-drawn cover art for each case study.
 * Fills its (relatively positioned) parent; scales with container-query units.
 */
export default function ProjectCover({ project, className = '' }) {
  const { theme, cover } = project
  const Art = ARTS[cover] ?? Wedisphere
  return (
    <div
      className={`@container absolute inset-0 overflow-hidden ${className}`}
      style={{ background: theme.bg, color: theme.fg }}
      aria-hidden
    >
      <Art t={theme} />
    </div>
  )
}

/* -------------------------------------------------------------------------- */

function Phone({ children, className = '', style, dark }) {
  return (
    <div
      className={`absolute aspect-[9/18.5] overflow-hidden rounded-[4.5cqw] border-[0.7cqw] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.55)] ${className}`}
      style={{ borderColor: dark ? '#0A0A0B' : '#1D1D1F', background: dark ? '#0A1F17' : '#FFFFFF', ...style }}
    >
      <div className="mx-auto mt-[1.2cqw] h-[1.4cqw] w-[30%] rounded-full bg-black/90" />
      {children}
    </div>
  )
}

function Wedisphere({ t }) {
  const vendors = [
    { name: 'Bloom & Vine', type: 'Florist', c: '#C46A52' },
    { name: 'Golden Hour', type: 'Photography', c: '#B79A34' },
    { name: 'Mehfil Hall', type: 'Venue', c: '#0B6B45' },
  ]
  return (
    <>
      <div className="absolute -right-[10%] -top-[25%] h-[80%] aspect-square rounded-full" style={{ background: t.soft }} />
      <Phone className="left-[14%] top-[16%] w-[28%] rotate-[-8deg] opacity-90">
        <div className="space-y-[1.2cqw] p-[2cqw]">
          <div className="h-[9cqw] rounded-[2cqw]" style={{ background: t.soft }} />
          <div className="h-[1.2cqw] w-2/3 rounded-full bg-ink/15" />
          <div className="h-[1.2cqw] w-1/2 rounded-full bg-ink/10" />
          <div className="grid grid-cols-2 gap-[1cqw] pt-[1cqw]">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="aspect-square rounded-[1.5cqw]" style={{ background: i % 2 ? t.soft : '#F6F6F4' }} />
            ))}
          </div>
        </div>
      </Phone>
      <Phone className="left-[42%] top-[9%] w-[32%] rotate-[4deg]">
        <div className="p-[2.2cqw] text-ink">
          <p className="text-[1.6cqw] font-semibold opacity-50">Good evening, Ayesha</p>
          <p className="mt-[0.4cqw] text-[2.8cqw] font-bold leading-tight tracking-tight">Matches for you</p>
          <div className="mt-[1.6cqw] space-y-[1.2cqw]">
            {vendors.map((v, i) => (
              <div key={v.name} className="flex items-center gap-[1.2cqw] rounded-[1.8cqw] bg-[#F6F6F4] p-[1.2cqw]">
                <div className="h-[5cqw] w-[5cqw] shrink-0 rounded-[1.2cqw]" style={{ background: v.c }} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[1.7cqw] font-bold">{v.name}</p>
                  <p className="text-[1.4cqw] opacity-50">{v.type}</p>
                </div>
                <Heart className="h-[2.2cqw] w-[2.2cqw]" fill={i === 0 ? t.accent : 'none'} stroke={t.accent} />
              </div>
            ))}
          </div>
          <div className="mt-[1.6cqw] rounded-full py-[1.2cqw] text-center text-[1.6cqw] font-bold text-white" style={{ background: t.accent }}>
            Book a call
          </div>
        </div>
      </Phone>
      <div className="absolute left-[60%] top-[66%] flex items-center gap-[0.8cqw] rounded-full bg-lime px-[1.8cqw] py-[1cqw] text-[1.7cqw] font-bold text-ink shadow-[0_14px_30px_-12px_rgba(0,0,0,0.5)]">
        <Sparkles className="h-[2cqw] w-[2cqw]" /> Great match
      </div>
    </>
  )
}

function Kamel({ t }) {
  const tx = [
    ['Salary · Acme LLC', '+ 8,200.00', true],
    ['Sent to Bilal', '− 450.00'],
    ['Remittance · PKR', '− 1,000.00'],
  ]
  return (
    <>
      <div className="absolute inset-0 opacity-[0.15]" style={{ backgroundImage: `radial-gradient(${t.accent} 1px, transparent 1px)`, backgroundSize: '3cqw 3cqw' }} />
      <Phone dark className="left-1/2 top-[10%] w-[34%] -translate-x-1/2">
        <div className="p-[2.2cqw]" style={{ color: t.fg }}>
          <p className="text-[1.5cqw] opacity-60">Total balance</p>
          <p className="text-[3.6cqw] font-bold tracking-tight">AED 12,480<span className="opacity-40">.50</span></p>
          <div className="mt-[1.6cqw] aspect-[1.6] rounded-[2cqw] p-[1.8cqw] text-ink" style={{ background: t.accent }}>
            <div className="flex justify-between text-[1.6cqw] font-bold"><span>Kamel Pay</span><span>VISA</span></div>
            <p className="mt-[4.5cqw] text-[1.9cqw] font-semibold tracking-[0.2em]">•••• 4021</p>
          </div>
          <div className="mt-[1.6cqw] grid grid-cols-3 gap-[1cqw] text-center text-[1.4cqw] font-semibold">
            {[[Send, 'Send'], [ArrowDownLeft, 'Receive'], [Plus, 'Top up']].map(([Icon, l]) => (
              <div key={l} className="rounded-[1.5cqw] py-[1.2cqw]" style={{ background: t.soft }}>
                <Icon className="mx-auto h-[2.2cqw] w-[2.2cqw]" />
                <span className="mt-[0.4cqw] block">{l}</span>
              </div>
            ))}
          </div>
          <div className="mt-[1.6cqw] space-y-[1cqw]">
            {tx.map(([l, a, pos]) => (
              <div key={l} className="flex justify-between text-[1.5cqw]">
                <span className="opacity-70">{l}</span>
                <span className="font-bold" style={{ color: pos ? t.accent : undefined }}>{a}</span>
              </div>
            ))}
          </div>
        </div>
      </Phone>
      <div className="absolute left-[8%] top-[22%] w-[22%] rounded-[2cqw] p-[1.6cqw] text-ink shadow-[0_20px_40px_-20px_rgba(0,0,0,0.6)]" style={{ background: '#E6F0E9' }}>
        <div className="flex items-center gap-[0.8cqw] text-[1.5cqw] font-bold"><Shield className="h-[2cqw] w-[2cqw] text-leaf" /> KYC · Step 3 of 4</div>
        <div className="mt-[1cqw] h-[0.8cqw] rounded-full bg-ink/10"><div className="h-full w-3/4 rounded-full bg-leaf" /></div>
      </div>
      <div className="absolute right-[8%] top-[58%] rounded-full bg-white px-[1.8cqw] py-[1cqw] text-[1.6cqw] font-bold text-ink shadow-[0_20px_40px_-20px_rgba(0,0,0,0.6)]">
        ✓ Transfer sent
      </div>
    </>
  )
}

const TILES = ['一', '二', '三', '●', '●●', '東', '中', '發', '北', '九', '七', '❀']
function Tile({ g, accent, className = '', style }) {
  return (
    <div
      className={`flex aspect-[3/4] items-center justify-center rounded-[0.9cqw] border-b-[0.7cqw] border-[#CFC7AE] bg-[#FBFAF7] text-[2.6cqw] font-bold shadow-[0_0.6cqw_1.2cqw_-0.4cqw_rgba(0,0,0,0.35)] ${className}`}
      style={{ color: accent, ...style }}
    >
      {g}
    </div>
  )
}
function Mahjong({ t }) {
  return (
    <>
      <div className="absolute inset-x-[10%] top-[10%] bottom-[30%] rounded-[4cqw] shadow-inner" style={{ background: '#0B6B45' }}>
        <div className="absolute inset-[3%] rounded-[3cqw] border border-white/15" />
        <div className="absolute left-1/2 top-1/2 grid w-[46%] -translate-x-1/2 -translate-y-1/2 grid-cols-6 gap-[0.8cqw]">
          {TILES.slice(0, 9).map((g, i) => (
            <Tile key={i} g={g} accent={i % 3 ? '#1D1D1F' : t.accent} style={{ transform: `rotate(${(i % 4) * 4 - 6}deg)` }} />
          ))}
        </div>
        <div className="absolute left-[4%] top-[8%] rounded-full bg-black/30 px-[1.4cqw] py-[0.6cqw] text-[1.4cqw] font-bold text-white">Round 2 · East</div>
        <div className="absolute right-[4%] top-[8%] rounded-full bg-lime px-[1.4cqw] py-[0.6cqw] text-[1.4cqw] font-bold text-ink">00:12</div>
      </div>
      <div className="absolute inset-x-[6%] bottom-[8%] flex justify-center gap-[0.7cqw] rounded-[2cqw] bg-[#3E4A1C] p-[1.2cqw] shadow-[0_30px_50px_-20px_rgba(0,0,0,0.5)]">
        {TILES.map((g, i) => (
          <Tile key={i} g={g} accent={i % 2 ? t.accent : '#1D1D1F'} className={`w-[7%] ${i === 6 ? '-translate-y-[1.6cqw] ring-[0.4cqw] ring-lime' : ''}`} />
        ))}
      </div>
    </>
  )
}

function Saas({ t }) {
  const bars = [40, 62, 48, 78, 56, 88, 70, 95, 64, 82]
  return (
    <div className="absolute left-[8%] right-[-6%] top-[12%] bottom-[-8%] overflow-hidden rounded-tl-[2cqw] bg-white shadow-[0_40px_80px_-30px_rgba(0,0,0,0.45)] ring-1 ring-black/10">
      <div className="flex items-center gap-[0.6cqw] border-b border-black/5 px-[1.6cqw] py-[1.1cqw]">
        {['#F97066', '#F59E0B', '#0B6B45'].map((c) => <span key={c} className="h-[1cqw] w-[1cqw] rounded-full" style={{ background: c }} />)}
        <div className="ml-[2cqw] flex h-[2.4cqw] w-[30%] items-center gap-[0.6cqw] rounded-full bg-ink/5 px-[1cqw] text-[1.3cqw] text-ink/40">
          <Search className="h-[1.4cqw] w-[1.4cqw]" /> Search
        </div>
        <Bell className="ml-auto h-[1.8cqw] w-[1.8cqw] text-ink/40" />
      </div>
      <div className="flex h-full">
        <div className="w-[16%] space-y-[1.2cqw] border-r border-black/5 p-[1.6cqw]">
          <div className="h-[2.4cqw] w-[2.4cqw] rounded-[0.6cqw]" style={{ background: t.accent }} />
          {[70, 90, 60, 80, 50].map((w, i) => (
            <div key={i} className="h-[1.2cqw] rounded-full" style={{ width: `${w}%`, background: i === 1 ? t.accent : 'rgba(29,29,31,0.1)' }} />
          ))}
        </div>
        <div className="flex-1 p-[2cqw] text-ink">
          <p className="text-[2.4cqw] font-bold tracking-tight">Overview</p>
          <div className="mt-[1.4cqw] grid grid-cols-3 gap-[1.2cqw]">
            {[['Active users', '2,418'], ['Trials → paid', '↑ this week'], ['Open tasks', '36']].map(([l, v], i) => (
              <div key={l} className="rounded-[1.4cqw] p-[1.4cqw]" style={{ background: i === 0 ? t.accent : '#F6F6F4', color: i === 0 ? '#fff' : undefined }}>
                <p className="text-[1.3cqw] opacity-60">{l}</p>
                <p className="mt-[0.4cqw] text-[2.2cqw] font-bold">{v}</p>
              </div>
            ))}
          </div>
          <div className="mt-[1.6cqw] flex h-[14cqw] items-end gap-[1cqw] rounded-[1.4cqw] bg-[#F6F6F4] p-[1.6cqw]">
            {bars.map((h, i) => (
              <div key={i} className="flex-1 rounded-t-[0.5cqw]" style={{ height: `${h}%`, background: i === 7 ? '#D6FF3D' : i % 2 ? t.accent : `${t.accent}55` }} />
            ))}
          </div>
          <div className="mt-[1.4cqw] space-y-[0.9cqw]">
            {[0, 1, 2].map((i) => (
              <div key={i} className="flex items-center gap-[1.2cqw]">
                <div className="h-[2.2cqw] w-[2.2cqw] rounded-full bg-ink/10" />
                <div className="h-[1.1cqw] flex-1 rounded-full bg-ink/[0.07]" />
                <div className="h-[1.8cqw] w-[7cqw] rounded-full" style={{ background: i === 0 ? '#D6FF3D' : 'rgba(29,29,31,0.06)' }} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function Game({ t }) {
  const skyline = [30, 52, 38, 64, 44, 72, 36, 58, 48, 66, 34, 54, 40]
  return (
    <>
      <div className="absolute inset-0" style={{ background: `radial-gradient(circle at 70% 30%, ${t.accent}55, transparent 55%)` }} />
      <div className="absolute inset-x-0 bottom-0 flex h-[55%] items-end gap-[0.8%] px-[2%]">
        {skyline.map((h, i) => (
          <div key={i} className="relative flex-1 bg-[#0A0A0B]" style={{ height: `${h}%` }}>
            {i % 3 === 0 && <div className="absolute left-[25%] top-[15%] h-[1.2cqw] w-[1.6cqw]" style={{ background: t.accent }} />}
            {i % 4 === 1 && <div className="absolute right-[20%] top-[30%] h-[1.2cqw] w-[1.6cqw] bg-coral/80" />}
          </div>
        ))}
      </div>
      <div className="absolute left-[4%] right-[4%] top-[7%] flex items-center justify-between font-bold">
        <div className="w-[28%]">
          <p className="text-[1.4cqw] uppercase tracking-[0.18em] opacity-60">Karachi Deadlock</p>
          <div className="mt-[0.6cqw] h-[1.2cqw] skew-x-[-20deg] bg-white/15"><div className="h-full w-[72%]" style={{ background: t.accent }} /></div>
        </div>
        <div className="flex items-center gap-[0.8cqw] rounded-full bg-white/10 px-[1.6cqw] py-[0.8cqw] text-[1.8cqw] backdrop-blur">
          <Coins className="h-[2.2cqw] w-[2.2cqw]" style={{ color: t.accent }} /> 12,450
        </div>
      </div>
      <Crosshair className="absolute left-1/2 top-[44%] h-[6cqw] w-[6cqw] -translate-x-1/2 -translate-y-1/2" style={{ color: t.accent }} strokeWidth={1.4} />
      <div className="absolute bottom-[7%] left-[4%] h-[16cqw] w-[16cqw] rounded-full border-[0.4cqw] border-white/30 bg-black/50">
        <div className="absolute inset-[20%] rounded-full border border-dashed border-white/25" />
        <div className="absolute left-1/2 top-1/2 h-[1.4cqw] w-[1.4cqw] -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: t.accent }} />
      </div>
      <div className="absolute bottom-[7%] right-[4%] flex gap-[1cqw]">
        {['Q', 'E', 'R'].map((k, i) => (
          <div key={k} className="flex h-[7cqw] w-[7cqw] items-center justify-center rounded-[1.6cqw] border-[0.3cqw] text-[2.4cqw] font-bold" style={{ borderColor: i === 2 ? t.accent : 'rgba(255,255,255,0.3)', background: 'rgba(0,0,0,0.55)', color: i === 2 ? t.accent : '#fff' }}>
            {k}
          </div>
        ))}
      </div>
    </>
  )
}

const ARTS = { wedisphere: Wedisphere, kamel: Kamel, mahjong: Mahjong, saas: Saas, game: Game }
