import { Link } from 'react-router-dom'
import PageTransition from '../components/PageTransition'

export default function NotFound() {
  return (
    <PageTransition className="flex min-h-[80svh] items-center bg-mint">
      <div className="container-site py-32">
        <p className="font-display text-[clamp(96px,18vw,220px)] leading-none">404</p>
        <p className="mt-4 max-w-[32ch] text-[clamp(20px,2.2vw,28px)] font-medium">This screen didn’t make it past wireframes.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/" className="rounded-full bg-ink px-5 py-3 text-[15px] font-semibold text-white">Back to the start</Link>
          <Link to="/work" className="rounded-full bg-white px-5 py-3 text-[15px] font-semibold ring-1 ring-ink/15">See the work</Link>
        </div>
      </div>
    </PageTransition>
  )
}
