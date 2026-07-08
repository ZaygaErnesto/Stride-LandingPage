import React from 'react'
import { PainPointsContent } from '../types/landing'

interface PainPointSectionProps {
  content?: PainPointsContent
}

export const PainPointSection: React.FC<PainPointSectionProps> = ({ content }) => {
  if (!content) return null

  const {
    title = 'Pernah Mengalami Ini?',
    transition_copy = 'Stride hadir untuk momen-momen kritis ini. Kami menghubungkan Anda secara instan dengan praktisi yang sudah melewati masalah tersebut.',
    cards = []
  } = content

  return (
    <section id="pain-points" className="py-20 bg-slate-50 relative border-t border-slate-200/60">
      <div className="max-w-7xl mx-auto px-6">
        {/* Title Area */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-display font-bold text-3xl text-slate-900 tracking-tight">
            {title}
          </h2>
          <div className="w-12 h-1 bg-blue-600 mx-auto mt-4 rounded-full" />
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, idx) => (
            <div
              key={idx}
              className="bg-white border border-slate-200/50 p-6 rounded-2xl flex flex-col items-start text-left card-shadow-hover card-shadow group"
            >
              {/* Card Icon/Emoji */}
              <div className="text-3xl mb-4 bg-slate-50 w-12 h-12 flex items-center justify-center rounded-xl border border-slate-200/40 group-hover:bg-blue-50 group-hover:border-blue-100 transition-colors">
                {card.icon}
              </div>
              {/* Card Title */}
              <h3 className="font-display font-semibold text-lg text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                {card.title}
              </h3>
              {/* Card Description */}
              <p className="text-sm text-slate-600 leading-relaxed">
                {card.description}
              </p>
            </div>
          ))}
        </div>

        {/* Transition Copy */}
        {transition_copy && (
          <div className="mt-16 text-center max-w-2xl mx-auto p-6 bg-white border border-slate-200/60 rounded-2xl shadow-sm">
            <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
              {transition_copy}
            </p>
          </div>
        )}
      </div>
    </section>
  )
}
