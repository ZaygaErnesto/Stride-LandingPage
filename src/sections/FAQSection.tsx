import React, { useState } from 'react'
import { ChevronDown, HelpCircle } from 'lucide-react'
import { FAQSectionContent, FAQItem } from '../types/landing'

interface FAQSectionProps {
  content?: FAQSectionContent
  faqs?: FAQItem[]
}

export const FAQSection: React.FC<FAQSectionProps> = ({ content, faqs = [] }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  if (!content || faqs.length === 0) return null

  const { title = 'Pertanyaan yang Sering Ditanyakan' } = content

  const toggleAccordion = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx))
  }

  return (
    <section id="faq" className="py-20 bg-white border-t border-slate-200/60 relative">
      <div className="max-w-4xl mx-auto px-6">
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-display font-bold text-3xl text-slate-900 tracking-tight">
            {title}
          </h2>
          <div className="w-12 h-1 bg-blue-600 mx-auto mt-4 rounded-full" />
        </div>

        {/* Accordions */}
        <div className="space-y-4 text-left">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx

            return (
              <div
                key={faq.id || idx}
                className={`bg-white border rounded-xl overflow-hidden transition-all duration-300 ${
                  isOpen
                    ? 'border-blue-400 shadow-md shadow-blue-500/5'
                    : 'border-slate-200 hover:border-slate-350'
                }`}
              >
                {/* Trigger Header */}
                <button
                  onClick={() => toggleAccordion(idx)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center space-x-3 pr-4">
                    <HelpCircle className={`h-5 w-5 flex-shrink-0 transition-colors ${
                      isOpen ? 'text-blue-600' : 'text-slate-400'
                    }`} />
                    <span className="font-display font-semibold text-sm sm:text-base text-slate-800 hover:text-slate-950 transition-colors">
                      {faq.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={`h-5 w-5 text-slate-400 flex-shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-blue-600' : ''
                    }`}
                  />
                </button>

                {/* Body Content */}
                <div
                  className={`transition-all duration-300 ease-in-out overflow-hidden ${
                    isOpen ? 'max-h-[300px] border-t border-slate-100' : 'max-h-0'
                  }`}
                >
                  <div className="p-6 text-sm text-slate-600 leading-relaxed bg-slate-50/50">
                    {faq.answer}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
