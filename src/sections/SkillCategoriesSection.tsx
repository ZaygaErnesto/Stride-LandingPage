import React from 'react'
import { SkillCategoriesContent } from '../types/landing'

interface SkillCategoriesSectionProps {
  content?: SkillCategoriesContent
}

export const SkillCategoriesSection: React.FC<SkillCategoriesSectionProps> = ({ content }) => {
  if (!content) return null

  const {
    title = 'Masalah Apa yang Bisa Dibantu?',
    cta_text = 'Lihat Semua Topik',
    cta_url = '#',
    categories = []
  } = content

  return (
    <section id="categories" className="py-20 bg-white border-t border-slate-200/60 relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-display font-bold text-3xl text-slate-900 tracking-tight">
            {title}
          </h2>
          <div className="w-12 h-1 bg-blue-600 mx-auto mt-4 rounded-full" />
        </div>

        {/* Skill Chips Grid */}
        <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto mb-12">
          {categories.map((category, idx) => (
            <a
              key={idx}
              href={category.url}
              className="font-mono text-xs sm:text-sm font-semibold text-slate-700 bg-slate-50 border border-slate-200/60 hover:border-blue-300 hover:bg-blue-50/20 px-4 py-2.5 rounded-xl transition duration-200"
            >
              # {category.label}
            </a>
          ))}
        </div>

        {/* Bottom CTA */}
        {cta_text && (
          <div className="text-center">
            <a
              href={cta_url}
              className="text-sm font-bold text-blue-600 hover:text-blue-700 font-mono tracking-wider uppercase border-b border-blue-200 hover:border-blue-400 pb-1 transition-all"
            >
              {cta_text} →
            </a>
          </div>
        )}
      </div>
    </section>
  )
}
