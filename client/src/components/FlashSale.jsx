import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

function msUntilMidnight() {
  const now = new Date()
  const end = new Date(now)
  end.setHours(24, 0, 0, 0) // next midnight
  return Math.max(0, end - now)
}

function pad(n) {
  return String(n).padStart(2, '0')
}

function TimeBox({ value, label }) {
  return (
    <div className="flex flex-col items-center">
      <div className="min-w-[56px] rounded-xl bg-navy-950/70 px-3 py-2 text-center font-mono text-2xl font-black tabular-nums text-white shadow-lg backdrop-blur sm:min-w-[64px] sm:text-3xl">
        {value}
      </div>
      <span className="mt-1.5 text-[10px] font-bold uppercase tracking-widest text-white/80">
        {label}
      </span>
    </div>
  )
}

export default function FlashSale() {
  const [remaining, setRemaining] = useState(msUntilMidnight)

  useEffect(() => {
    const timer = setInterval(() => setRemaining(msUntilMidnight()), 1000)
    return () => clearInterval(timer)
  }, [])

  const hours = Math.floor(remaining / 3_600_000)
  const minutes = Math.floor(remaining / 60_000) % 60
  const seconds = Math.floor(remaining / 1000) % 60

  return (
    <section className="mx-auto max-w-7xl px-4 pb-4 sm:px-6">
      <div className="ss-animated-gradient relative flex flex-col items-center justify-between gap-6 overflow-hidden rounded-3xl px-6 py-7 shadow-xl shadow-brand-600/20 sm:px-10 lg:flex-row">
        <span className="pointer-events-none absolute -left-8 -top-10 h-36 w-36 rounded-full bg-white/15 blur-2xl" />
        <span className="pointer-events-none absolute -bottom-14 right-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />

        <div className="relative text-center text-white lg:text-left">
          <p className="text-xs font-black uppercase tracking-[0.25em] text-white/85">
            ⚡ Flash Sale ends in
          </p>
          <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight sm:text-3xl">
            Today’s deals vanish at midnight!
          </h2>
        </div>

        <div className="relative flex items-start gap-2.5 sm:gap-4">
          <TimeBox value={pad(hours)} label="Hours" />
          <span className="pt-2 text-2xl font-black text-white/70">:</span>
          <TimeBox value={pad(minutes)} label="Mins" />
          <span className="pt-2 text-2xl font-black text-white/70">:</span>
          <TimeBox value={pad(seconds)} label="Secs" />
        </div>

        <Link
          to="/products?deals=1"
          className="ss-shine relative shrink-0 rounded-full bg-white px-7 py-3.5 text-sm font-black text-navy-900 shadow-lg transition-all hover:scale-105 active:scale-95"
        >
          Grab deals now →
        </Link>
      </div>
    </section>
  )
}
