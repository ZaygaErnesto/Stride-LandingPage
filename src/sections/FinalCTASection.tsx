import React from 'react'
import { ArrowRight } from 'lucide-react'
import { FinalCTAContent } from '../types/landing'

interface FinalCTASectionProps {
  content?: FinalCTAContent
}

export const FinalCTASection: React.FC<FinalCTASectionProps> = ({ content }) => {
  if (!content) return null

  const {
    headline = 'Siap Selesaikan Masalahmu Hari Ini?',
    sub_copy = 'Temukan mentor yang tepat, booking sesi Anda, dan mari selesaikan masalah Anda bersama-sama.',
    cta_primary_text = 'Cari Mentor Sekarang',
    cta_primary_url = '#',
    cta_secondary_text = 'Pelajari Cara Kerja ↑',
    cta_secondary_url = '#'
  } = content

  return (
    <section className="py-20 bg-white border-t border-slate-200/60 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-6">
        <div className="relative bg-gradient-to-r from-blue-600 to-indigo-600 border border-blue-700 rounded-3xl p-8 sm:p-12 md:p-16 text-center shadow-xl overflow-hidden">
          {/* Decorative glows */}
          <div className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-white/5 rounded-full blur-[60px]" />
          <div className="absolute bottom-0 right-0 translate-x-1/2 translate-y-1/2 w-64 h-64 bg-white/5 rounded-full blur-[60px]" />

          <div className="relative z-10 space-y-6 max-w-2xl mx-auto">
            {/* Headline */}
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight leading-tight">
              {headline}
            </h2>

            {/* Sub-copy */}
            <p className="text-blue-100 text-sm sm:text-base leading-relaxed">
              {sub_copy}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4">
              <a
                href={cta_primary_url}
                className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold px-6 py-3.5 rounded-xl transition duration-200 shadow-md shadow-orange-500/10 group w-full sm:w-auto justify-center"
              >
                {cta_primary_text}
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href={cta_secondary_url}
                className="border border-white/20 hover:border-white/50 text-white font-semibold px-6 py-3.5 rounded-xl transition duration-200 bg-white/10 backdrop-blur-sm w-full sm:w-auto justify-center"
              >
                {cta_secondary_text}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
