import { Link } from 'react-router-dom'
import { useProducts } from '../context/ProductsContext.jsx'

const BENTO = [
  { name: 'Electronics', img: '/img/products/p1.jpg', span: 'col-span-2 row-span-2', big: true, blurb: 'Latest gadgets at the best prices.' },
  { name: 'Fashion', img: '/img/products/f2.jpg', span: 'col-span-2' },
  { name: 'Home & Kitchen', img: '/img/products/p7.jpg', span: 'col-span-1' },
  { name: 'Beauty', img: '/img/products/p11.jpg', span: 'col-span-1' },
  { name: 'Sports', img: '/img/products/p14.jpg', span: 'col-span-1' },
  { name: 'Books', img: '/img/products/p19.jpg', span: 'col-span-1' },
]

export default function BentoCategories() {
  const { products } = useProducts()

  return (
    <div className="grid auto-rows-[130px] grid-cols-2 gap-4 sm:auto-rows-[150px] md:grid-cols-4">
      {BENTO.map((cat) => {
        const count = products.filter((p) => p.category === cat.name).length
        return (
          <Link
            key={cat.name}
            to={`/products?category=${encodeURIComponent(cat.name)}`}
            className={`group relative overflow-hidden rounded-2xl shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${cat.span}`}
          >
            <img
              src={cat.img}
              alt={cat.name}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-black/5" />
            <div className="relative flex h-full flex-col justify-end p-5 text-white">
              <h3 className={`font-extrabold tracking-tight ${cat.big ? 'text-2xl sm:text-3xl' : 'text-lg sm:text-xl'}`}>
                {cat.name}
              </h3>
              <p className="mt-1 text-xs font-semibold text-white/85">
                {count} {count === 1 ? 'product' : 'products'}
              </p>
              {cat.blurb && (
                <p className="mt-2 max-w-[75%] text-sm leading-snug text-white/90">{cat.blurb}</p>
              )}
            </div>
            <span className="absolute bottom-4 right-4 flex h-9 w-9 translate-y-2 items-center justify-center rounded-full bg-white/25 text-lg opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
              →
            </span>
          </Link>
        )
      })}

      <Link
        to="/products"
        className="group col-span-2 flex flex-col justify-center overflow-hidden rounded-2xl bg-navy-900 p-5 text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-navy-800 hover:shadow-xl md:col-span-4 lg:col-span-2"
      >
        <span className="text-xl font-extrabold tracking-tight sm:text-2xl">
          Explore the whole sphere →
        </span>
        <span className="mt-1 text-xs font-medium text-slate-400">
          6 categories · 20+ products · new drops weekly
        </span>
      </Link>
    </div>
  )
}
