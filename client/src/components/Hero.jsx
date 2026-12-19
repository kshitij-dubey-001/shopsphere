import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const SLIDES = [
  {
    image: '/img/hero/hero1.jpg',
    badge: 'Electronics Bonanza',
    title: 'Up to 70% OFF on Gadgets',
    text: 'Earbuds, smartwatches, phones and laptops at their lowest prices of the season.',
    cta: 'Shop electronics',
    to: '/products?category=Electronics',
  },
  {
    image: '/img/hero/hero2.jpg',
    badge: 'Fashion Fiesta',
    title: 'Min. 40% OFF on Style',
    text: 'Sneakers, jackets, watches and everyday fashion from top brands.',
    cta: 'Shop fashion',
    to: '/products?category=Fashion',
  },
  {
    image: '/img/hero/hero3.jpg',
    badge: 'Mega Deal Days',
    title: 'Free Delivery + Extra Offers',
    text: 'On your first order above ₹499 — plus daily flash deals across all categories.',
    cta: 'View all deals',
    to: '/products?deals=1',
  },
]

export default function Hero() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % SLIDES.length)
    }, 5000)
    return () => clearInterval(timer) // stop the timer when leaving the page
  }, [])

  function goTo(i) {
    setIndex((i + SLIDES.length) % SLIDES.length)
  }

  return (
    <section className="relative h-[440px] overflow-hidden bg-navy-950 sm:h-[520px] lg:h-[560px]">
      {SLIDES.map((slide, i) => (
        <div
          key={slide.badge}
          aria-hidden={i !== index}
          className={`absolute inset-0 transition-opacity duration-700 ${
            i === index ? 'opacity-100' : 'pointer-events-none opacity-0'
          }`}
        >
          <img src={slide.image} alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950/90 via-navy-950/55 to-navy-950/10" />

          <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-center px-4 sm:px-6">
            <span className="w-fit rounded-full bg-red-600 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white shadow-lg">
              🔥 {slide.badge}
            </span>
            <h1 className="mt-5 max-w-xl text-4xl font-black leading-tight text-white sm:text-5xl lg:text-6xl">
              {slide.title}
            </h1>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-200 sm:text-base">
              {slide.text}
            </p>
            <Link
              to={slide.to}
              className="mt-7 w-fit rounded-full bg-brand-600 px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-600/40 transition-all hover:bg-brand-700 hover:shadow-xl active:scale-95"
            >
              {slide.cta} →
            </Link>
          </div>
        </div>
      ))}

      <button
        type="button"
        onClick={() => goTo(index - 1)}
        aria-label="Previous slide"
        className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition-colors hover:bg-white/30 sm:left-5"
      >
        ‹
      </button>
      <button
        type="button"
        onClick={() => goTo(index + 1)}
        aria-label="Next slide"
        className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition-colors hover:bg-white/30 sm:right-5"
      >
        ›
      </button>

      <div className="absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 gap-2.5">
        {SLIDES.map((slide, i) => (
          <button
            key={slide.badge}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              i === index ? 'w-8 bg-white' : 'w-2.5 bg-white/40 hover:bg-white/70'
            }`}
          />
        ))}
      </div>
    </section>
  )
}
