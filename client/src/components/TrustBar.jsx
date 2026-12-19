const TRUST_ITEMS = [
  { icon: '💳', title: 'Secure Payments', sub: '100% safe checkout' },
  { icon: '↩️', title: 'Easy Returns', sub: '7-day return policy' },
  { icon: '🚚', title: 'Fast Delivery', sub: 'Free above ₹499' },
  { icon: '🎧', title: '24/7 Support', sub: 'We’re always here' },
  { icon: '🏷️', title: 'Best Deals Everyday', sub: 'Fresh offers daily' },
]

export default function TrustBar() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {TRUST_ITEMS.map((item) => (
          <div
            key={item.title}
            className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3.5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-xl">
              {item.icon}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-navy-900">{item.title}</p>
              <p className="truncate text-xs text-slate-400">{item.sub}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
