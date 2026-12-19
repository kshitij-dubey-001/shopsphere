import { useState } from 'react'

const TINTS = {
  Electronics: 'bg-blue-50',
  Fashion: 'bg-rose-50',
  'Home & Kitchen': 'bg-amber-50',
  Beauty: 'bg-fuchsia-50',
  Sports: 'bg-emerald-50',
  Books: 'bg-sky-50',
}

export default function ProductImage({ product, src, className = '' }) {
  const [failed, setFailed] = useState([])

  const candidates = [...new Set([src || product.thumb, product.image].filter(Boolean))]
  const url = candidates.find((u) => !failed.includes(u))

  if (url) {
    const anchor = url.includes('/f') || url.includes('/t') ? 'object-top' : 'object-center'
    return (
      <img
        src={url}
        alt={product.name}
        loading="lazy"
        onError={() => setFailed((f) => [...f, url])}
        className={`object-cover ${anchor} ${className}`}
      />
    )
  }

  const tint = TINTS[product.category] || 'bg-slate-50'
  return <div className={`${tint} ${className}`} />
}
