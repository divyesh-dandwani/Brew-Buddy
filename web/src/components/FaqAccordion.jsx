import { useState } from 'react'

export default function FaqAccordion({ faqs }) {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section>
      <h2 className="text-lg sm:text-xl font-bold text-stone-900 mb-4">
        Frequently Asked Questions
      </h2>
      <div className="space-y-2.5">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index
          return (
            <div
              key={faq.question}
              className="rounded-xl border border-stone-200 bg-white overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? -1 : index)}
                className="w-full flex items-center justify-between text-left px-4 py-3.5 text-sm sm:text-base font-medium text-stone-900 cursor-pointer"
              >
                <span>{faq.question}</span>
                <span className="ml-3 text-stone-500 text-lg leading-none">
                  {isOpen ? '−' : '+'}
                </span>
              </button>
              {isOpen && (
                <div className="px-4 pb-3.5 text-xs sm:text-sm text-stone-600 leading-relaxed border-t border-stone-100 pt-2.5">
                  {faq.answer}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}
