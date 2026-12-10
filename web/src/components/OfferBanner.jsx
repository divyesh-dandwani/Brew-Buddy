export default function OfferBanner({ offer }) {
  if (!offer?.startDate || !offer?.endDate) return null

  const now = new Date()
  const start = new Date(`${offer.startDate}T00:00:00`)
  const end = new Date(`${offer.endDate}T23:59:59`)

  if (now < start || now > end) return null

  return (
    <div className="bg-amber-900 text-amber-50 text-center text-xs sm:text-sm font-medium px-4 py-2.5">
      {offer.message}
    </div>
  )
}
