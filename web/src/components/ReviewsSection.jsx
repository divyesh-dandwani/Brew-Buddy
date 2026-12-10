export default function ReviewsSection({ reviews }) {
  return (
    <section>
      <h2 className="text-lg sm:text-xl font-bold text-stone-900 mb-4">
        Customer Reviews
      </h2>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3 md:gap-4">
        {reviews.map((review) => (
          <div
            key={review.name}
            className="rounded-xl border border-stone-200 bg-white p-4"
          >
            <div className="flex items-center justify-between mb-1.5">
              <span className="font-semibold text-sm text-stone-900">
                {review.name}
              </span>
              <span className="text-xs text-amber-700 font-medium">
                {'★'.repeat(review.rating)}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              &ldquo;{review.comment}&rdquo;
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
