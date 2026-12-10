export default function ProductDetails({ ingredients, servingInstructions }) {
  return (
    <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <div className="rounded-xl border border-stone-200 bg-white p-4 sm:p-5">
        <h2 className="text-base sm:text-lg font-bold text-stone-900 mb-2">
          Ingredients
        </h2>
        <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
          {ingredients}
        </p>
      </div>

      <div className="rounded-xl border border-stone-200 bg-white p-4 sm:p-5">
        <h2 className="text-base sm:text-lg font-bold text-stone-900 mb-2">
          Serving Instructions
        </h2>
        <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
          {servingInstructions}
        </p>
      </div>
    </section>
  )
}
