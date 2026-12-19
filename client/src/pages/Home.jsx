import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Hero from '../components/Hero.jsx'
import TrustBar from '../components/TrustBar.jsx'
import FlashSale from '../components/FlashSale.jsx'
import BentoCategories from '../components/BentoCategories.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import ProductCard from '../components/ProductCard.jsx'
import ProductImage from '../components/ProductImage.jsx'
import { useProducts } from '../context/ProductsContext.jsx'

export default function Home() {
  const { products } = useProducts()

  const deals = products.filter((p) => p.isDeal).slice(0, 4)
  const bestSellers = products.filter((p) => p.isBestSeller).slice(0, 4)
  const featured = products.filter((p) => p.isFeatured).slice(0, 4)
  const showcase = products.filter((p) => p.image).slice(0, 4)

  const newArrivals = [...products]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 8)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 },
    )
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <Hero />
      <TrustBar />
      <FlashSale />

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <section className="reveal py-10">
          <SectionHeading
            title="Best deals for you"
            subtitle="Limited-time discounts – grab them before they're gone."
            linkText="View all deals"
            linkTo="/products?deals=1"
          />
          <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
            {deals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        <section className="reveal pb-14">
          <SectionHeading
            title="New arrivals"
            subtitle="Fresh from the ShopSphere lookbook – shop the photos."
            linkText="View all"
            linkTo="/products?sort=newest"
          />
          <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        <section className="reveal pb-14">
          <SectionHeading
            title="Shop by category"
            subtitle="Six worlds, one sphere – pick yours."
            linkText="All products"
            linkTo="/products"
          />
          <BentoCategories />
        </section>

        <section className="reveal pb-14">
          <SectionHeading
            title="Best sellers"
            subtitle="Loved by thousands of shoppers this month."
            linkText="View all"
            linkTo="/products?sort=popular"
          />
          <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      </div>

      <section className="reveal relative overflow-hidden bg-navy-950 py-16 text-white">
        <div className="ss-drift pointer-events-none absolute -left-20 top-0 h-72 w-72 rounded-full bg-brand-600/25 blur-[100px]" />
        <div className="ss-drift-slow pointer-events-none absolute -right-16 bottom-0 h-80 w-80 rounded-full bg-purple-600/25 blur-[110px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
          <div>
            <span className="inline-block rounded-full border border-purple-400/40 bg-purple-500/15 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-purple-300">
              Premium awaits
            </span>
            <h2 className="mt-5 text-4xl font-black leading-tight tracking-tight sm:text-5xl">
              Upgrade Your <span className="ss-gradient-text">Lifestyle</span>
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-slate-300">
              Smart choices, better living. Curated tech, fashion and home
              essentials that punch way above their price tag.
            </p>
            <Link
              to="/products"
              className="ss-shine mt-8 inline-flex items-center gap-2 rounded-full bg-brand-600 px-8 py-4 text-sm font-bold text-white shadow-lg shadow-brand-600/40 transition-all hover:bg-brand-700 active:scale-95"
            >
              Explore now →
            </Link>
          </div>

          <div className="relative hidden h-72 lg:block">
            {showcase.map((product, i) => (
              <div
                key={product.id}
                style={{
                  animationDelay: `${i * 0.5}s`,
                  left: `${(i % 2) * 55 + 8}%`,
                  top: `${Math.floor(i / 2) * 50 + 8}%`,
                }}
                className="ss-float absolute h-32 w-32 overflow-hidden rounded-2xl border border-white/20 shadow-2xl"
              >
                <ProductImage product={product} className="h-full w-full" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <section className="reveal py-14">
          <SectionHeading
            title="Featured picks"
            subtitle="Handpicked by the ShopSphere team."
            linkText="View all"
            linkTo="/products?sort=newest"
          />
          <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      </div>
    </>
  )
}
