import React from 'react'
import { CheckCircle } from 'lucide-react'
import { MentorCTAContent } from '../types/landing'

interface MentorCTASectionProps {
  content?: MentorCTAContent
}

export const MentorCTASection: React.FC<MentorCTASectionProps> = ({ content }) => {
  if (!content) return null

  const {
    badge = 'Khusus untuk Mentor',
    headline = 'Jadikan Keahlianmu Sumber Penghasilan Tambahan',
    sub_headline = 'Bergabunglah sebagai mentor Stride. Bantu sesama developer memecahkan masalah mereka secara fleksibel sembari meningkatkan personal brand dan income Anda.',
    cta_text = 'Daftar Jadi Mentor Sekarang →',
    cta_url = '#',
    footnote = 'Pendaftaran 100% gratis. Profil akan ditinjau oleh tim kami dalam 24 jam sebelum aktif.',
    benefits = []
  } = content

  return (
    <section id="mentor-cta" className="py-20 bg-slate-50 border-t border-slate-200/60 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-white border border-slate-200/50 rounded-3xl p-8 sm:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center card-shadow relative overflow-hidden">
          {/* Subtle gradient overlay */}
          <div className="absolute right-0 top-0 w-80 h-80 rounded-full bg-blue-500/5 blur-[80px] pointer-events-none" />

          {/* Left Column: Content */}
          <div className="lg:col-span-7 text-left space-y-6">
            {/* Badge */}
            {badge && (
              <span className="inline-block font-mono text-[10px] font-bold text-blue-600 bg-blue-50 border border-blue-100 px-3 py-1 rounded-full uppercase tracking-wider">
                {badge}
              </span>
            )}
            
            {/* Headline */}
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight leading-tight">
              {headline}
            </h2>

            {/* Sub-headline */}
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              {sub_headline}
            </p>

            {/* Action button */}
            <div className="pt-2">
              <a
                href={cta_url}
                className="inline-flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-4 rounded-xl transition duration-200 shadow-md shadow-blue-500/10"
              >
                {cta_text}
              </a>
              {footnote && (
                <p className="text-[11px] text-slate-500 mt-3 font-mono leading-relaxed max-w-md">
                  * {footnote}
                </p>
              )}
            </div>
          </div>

          {/* Right Column: Benefits Checklist */}
          <div className="lg:col-span-5 flex flex-col space-y-4">
            <div className="bg-slate-50 border border-slate-200/60 rounded-2xl p-6 sm:p-8 space-y-5">
              <h3 className="font-display font-bold text-slate-800 text-base border-b border-slate-200 pb-3">
                Keuntungan Bergabung
              </h3>
              
              <ul className="space-y-4 text-left">
                {benefits.map((benefit, idx) => (
                  <li key={idx} className="flex items-start space-x-3 text-sm text-slate-600">
                    <CheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
