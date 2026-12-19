import { Link } from 'react-router-dom'

export default function SectionHeading({ title, subtitle, linkText, linkTo }) {
  return (
    <div className="mb-6 flex items-end justify-between gap-4">
      <div>
        <span className="mb-3 block h-1.5 w-16 rounded-full bg-gradient-to-r from-brand-500 via-purple-500 to-pink-500" />
        <h2 className="text-2xl font-black tracking-tight text-navy-900 sm:text-3xl">
          {title}
        </h2>
        {subtitle && <p className="mt-1.5 text-sm text-slate-500">{subtitle}</p>}
      </div>
      {linkText && (
        <Link
          to={linkTo || '#'}
          className="shrink-0 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-brand-600 shadow-sm transition-all hover:border-brand-400 hover:bg-brand-50 hover:shadow-md"
        >
          {linkText} →
        </Link>
      )}
    </div>
  )
}
