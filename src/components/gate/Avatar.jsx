import { useState } from 'react'
import { gate, profile } from '../../data/portfolioData'

/** Photo from /public/images/zeeshan.jpg, falling back to an illustrated portrait. */
export default function Avatar({ variant = 'face', className = '' }) {
  const [ok, setOk] = useState(true)
  if (ok) {
    return (
      <img
        src={gate.photo}
        alt={`Portrait of ${profile.name}`}
        className={`h-full w-full object-cover ${className}`}
        onError={() => setOk(false)}
        draggable={false}
      />
    )
  }
  return variant === 'portrait' ? <PortraitArt className={className} /> : <FaceArt className={className} />
}

/** Head-and-shoulders illustration framed like a photo (no triangle — that is overlaid separately). */
function PortraitArt({ className }) {
  return (
    <svg viewBox="0 0 300 248" preserveAspectRatio="xMidYMid slice" className={`h-full w-full ${className}`} role="img" aria-label={`Illustrated portrait of ${profile.name}`}>
      <defs>
        <linearGradient id="pbg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F2EFE9" />
          <stop offset="1" stopColor="#E2DED5" />
        </linearGradient>
        <linearGradient id="skin" x1="0" x2="1">
          <stop offset="0" stopColor="#C98F69" />
          <stop offset="1" stopColor="#B17A57" />
        </linearGradient>
      </defs>
      <rect width="300" height="248" fill="url(#pbg)" />
      <rect x="196" y="0" width="104" height="248" fill="#D9D4C9" opacity="0.55" />
      {/* torso */}
      <path d="M70 248c6-58 44-86 96-86s92 28 98 86z" fill="#2B2E2D" />
      <path d="M134 166c10 18 22 26 32 26s22-8 32-26" fill="none" stroke="#1C1E1D" strokeWidth="6" strokeLinecap="round" />
      {/* neck */}
      <path d="M146 126h40v40c-6 10-14 14-20 14s-14-4-20-14z" fill="#A86F4E" />
      {/* head */}
      <ellipse cx="166" cy="96" rx="44" ry="50" fill="url(#skin)" />
      <ellipse cx="122" cy="100" rx="7" ry="11" fill="#B17A57" />
      {/* hair */}
      <path d="M120 92c-8-40 18-66 50-66 34 0 56 22 50 62-8-18-20-26-36-26-12 8-34 10-64 30z" fill="#191A19" />
      <path d="M126 60c6-16 22-24 40-22" stroke="#2C2D2C" strokeWidth="6" fill="none" strokeLinecap="round" />
      {/* beard */}
      <path d="M124 108c4 34 22 52 42 52s38-18 42-52c-8 12-22 18-42 18s-34-6-42-18z" fill="#1E1F1E" />
      <path d="M150 126c6 4 26 4 32 0" stroke="#8C5B40" strokeWidth="4" fill="none" strokeLinecap="round" />
      {/* glasses */}
      <g fill="rgba(255,255,255,0.12)" stroke="#121312" strokeWidth="3.5">
        <rect x="134" y="88" width="28" height="20" rx="7" />
        <rect x="172" y="88" width="28" height="20" rx="7" />
        <path d="M162 96h10" fill="none" />
      </g>
    </svg>
  )
}

function FaceArt({ className }) {
  return (
    <svg viewBox="0 0 64 64" className={`h-full w-full ${className}`} role="img" aria-label={profile.name}>
      <rect width="64" height="64" fill="#ECEAE4" />
      <path d="M10 64c2-14 10-20 22-20s20 6 22 20z" fill="#2B2E2D" />
      <ellipse cx="32" cy="28" rx="12" ry="14" fill="#C08560" />
      <path d="M20 26c-2-11 5-17 13-17s14 6 12 16c-3-5-7-7-12-7-4 2-8 3-13 8z" fill="#191A19" />
      <path d="M21 31c1 9 6 14 11 14s10-5 11-14c-2 3-6 5-11 5s-9-2-11-5z" fill="#1E1F1E" />
      <g fill="none" stroke="#121312" strokeWidth="1.4">
        <rect x="23" y="25" width="8" height="6" rx="2" />
        <rect x="33" y="25" width="8" height="6" rx="2" />
      </g>
    </svg>
  )
}
