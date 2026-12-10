import { useState } from 'react'
import classicColdBrew from './data/products/classic-cold-brew.json'
import hazelnutColdBrew from './data/products/hazelnut-cold-brew.json'
import offerData from './data/offer.json'
import OfferBanner from './components/OfferBanner'
import ProductHero from './components/ProductHero'
import BenefitsList from './components/BenefitsList'
import ProductDetails from './components/ProductDetails'
import FaqAccordion from './components/FaqAccordion'
import ReviewsSection from './components/ReviewsSection'

const PRODUCTS = [classicColdBrew, hazelnutColdBrew]

export default function App() {
  const [selectedId, setSelectedId] = useState(PRODUCTS[0].id)
  const product = PRODUCTS.find((p) => p.id === selectedId) || PRODUCTS[0]

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      <OfferBanner offer={offerData} />

      <header className="border-b border-stone-200 bg-white">
        <div className="max-w-5xl mx-auto px-4 py-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <span className="font-bold text-lg text-amber-950">Daily Brew</span>

          <div className="flex gap-2" role="group" aria-label="Select product">
            {PRODUCTS.map((item) => {
              const active = item.id === product.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition cursor-pointer ${
                    active
                      ? 'bg-amber-900 text-white'
                      : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                  }`}
                >
                  {item.name}
                </button>
              )
            })}
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-6 sm:py-10 space-y-8 sm:space-y-12">
        <ProductHero product={product} />
        <BenefitsList benefits={product.benefits} />
        <ProductDetails
          ingredients={product.ingredients}
          servingInstructions={product.servingInstructions}
        />
        <FaqAccordion faqs={product.faqs} />
        <ReviewsSection reviews={product.reviews} />
      </main>
    </div>
  )
}
