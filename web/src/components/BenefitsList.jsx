export default function BenefitsList({ benefits }) {
  return (
    <section>
      <h2 className="text-lg sm:text-xl font-bold text-stone-900 mb-4">
        Why You&apos;ll Love It
      </h2>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3 md:gap-4">
        {benefits.map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-stone-200 bg-white p-4"
          >
            <h3 className="font-semibold text-stone-900 text-sm sm:text-base">
              {item.title}
            </h3>
            <p className="text-xs sm:text-sm text-stone-600 mt-1 leading-relaxed">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
