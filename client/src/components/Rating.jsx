export default function Rating({ value = 0, count }) {
  return (
    <div className="flex items-center gap-1.5 text-sm">
      <div className="flex text-amber-400" aria-label={`Rated ${value} out of 5`}>
        {[1, 2, 3, 4, 5].map((star) => (
          <span key={star} className={star <= Math.round(value) ? '' : 'text-slate-300'}>
            ★
          </span>
        ))}
      </div>
      {count !== undefined && (
        <span className="text-xs text-slate-400">({count.toLocaleString('en-IN')})</span>
      )}
    </div>
  )
}
