import { useState } from 'react'

export default function FAQAccordion({ items = [] }) {
  const [openIndex, setOpenIndex] = useState(null)

  if (!items || items.length === 0) return null

  const toggleItem = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <div className="mt-8 border-t border-border pt-6">
      <h3 className="text-sm font-semibold text-text-primary mb-3">
        Common questions about this step
      </h3>
      <div className="space-y-2">
        {items.map((item, index) => {
          const isOpen = openIndex === index
          return (
            <div
              key={index}
              className="border border-border rounded-lg bg-bg-subtle overflow-hidden"
            >
              <button
                type="button"
                onClick={() => toggleItem(index)}
                className="w-full flex items-center justify-between px-4 py-3 text-left font-medium text-text-primary text-xs hover:bg-black/5 transition-all"
              >
                <span>{item.question}</span>
                <span className="text-text-muted text-sm transition-transform duration-200">
                  {isOpen ? '▲' : '▼'}
                </span>
              </button>
              {isOpen && (
                <div className="px-4 pb-3 pt-1 text-xs text-text-secondary border-t border-border/50 leading-relaxed bg-white">
                  {item.answer}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
