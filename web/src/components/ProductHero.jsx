import { useState } from 'react'

export default function ProductHero({ product }) {
  const [added, setAdded] = useState(false)
  const discount = Math.round(((product.mrp - product.sellingPrice) / product.mrp) * 100)

  const handleAdd = () => {
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  return (
    <section className="grid grid-cols-1 gap-6 md:grid-cols-2 md:items-center md:gap-10">
      {/* Product Visual Card */}
      <div
        className={`${product.accentColor} text-amber-50 rounded-2xl p-8 flex flex-col items-center justify-center min-h-64 sm:min-h-80 shadow-sm`}
      >
        <span className="text-xs uppercase tracking-widest bg-white/15 px-3 py-1 rounded-full mb-4">
          {product.badge}
        </span>
        <div className="text-5xl mb-3" aria-hidden="true">☕</div>
        <p className="text-lg font-semibold">{product.name}</p>
        <p className="text-sm text-amber-200 mt-1">{product.packSize}</p>
      </div>

      {/* Product Info & Price */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-2 text-xs text-stone-600">
          <span className="font-semibold text-amber-800">★ {product.rating}</span>
          <span>({product.reviewCount} reviews)</span>
          <span>•</span>
          <span>{product.packSize}</span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold text-stone-900">
          {product.name}
        </h1>

        <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
          {product.tagline}
        </p>

        <div className="flex items-baseline gap-3 mt-1">
          <span className="text-2xl sm:text-3xl font-bold text-stone-900">
            ₹{product.sellingPrice}
          </span>
          <span className="text-base text-stone-400 line-through">
            ₹{product.mrp}
          </span>
          <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
            {discount}% OFF
          </span>
        </div>

        <button
          type="button"
          onClick={handleAdd}
          className="mt-3 w-full md:w-auto md:px-8 py-3 rounded-xl bg-amber-900 hover:bg-amber-800 active:scale-[0.99] text-white font-semibold text-sm sm:text-base transition cursor-pointer"
        >
          {added ? 'Added to Cart ✓' : `Add to Cart — ₹${product.sellingPrice}`}
        </button>
      </div>
    </section>
  )
}
