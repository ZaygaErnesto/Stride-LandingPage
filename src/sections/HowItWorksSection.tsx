import React from 'react'
import { Search, Calendar, Video, FileText } from 'lucide-react'
import { HowItWorksContent } from '../types/landing'

interface HowItWorksSectionProps {
  content?: HowItWorksContent
}

const iconMap: Record<string, React.ComponentType<any>> = {
  Search,
  Calendar,
  Video,
  FileText
}

export const HowItWorksSection: React.FC<HowItWorksSectionProps> = ({ content }) => {
  if (!content) return null

  const {
    title = 'Cara Kerja Stride',
    cta_text = 'Mulai Sekarang →',
    cta_url = '#',
    steps = []
  } = content

  return (
    <section id="how-it-works" className="py-20 bg-white border-t border-slate-200/60 relative overflow-hidden">
      {/* Background grid overlay */}
      <div className="absolute inset-0 opacity-20 pointer-events-none dicoding-grid" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-display font-bold text-3xl text-slate-900 tracking-tight">
            {title}
          </h2>
          <div className="w-12 h-1 bg-blue-600 mx-auto mt-4 rounded-full" />
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {steps.map((step, idx) => {
            const IconComponent = iconMap[step.icon] || Search
            const stepNum = String(idx + 1).padStart(2, '0')

            return (
              <div key={idx} className="flex flex-col items-start text-left relative group">
                {/* Step number and Icon container */}
                <div className="flex items-center justify-between w-full mb-6">
                  {/* Icon */}
                  <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center text-blue-600 group-hover:bg-blue-50 group-hover:border-blue-200 transition-all">
                    <IconComponent className="h-5 w-5" />
                  </div>
                  {/* Number Accent (Monospace) */}
                  <span className="font-mono font-bold text-2xl text-slate-300 select-none group-hover:text-blue-500/20 transition-colors">
                    {stepNum}
                  </span>
                </div>

                {/* Step Title */}
                <h3 className="font-display font-semibold text-lg text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                  {step.title}
                </h3>
                
                {/* Step Description */}
                <p className="text-sm text-slate-600 leading-relaxed">
                  {step.description}
                </p>

                {/* Connector line for large screens */}
                {idx < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-6 left-[60px] right-[-20px] h-[1px] border-t border-dashed border-slate-200 pointer-events-none group-hover:border-blue-200 transition-colors" />
                )}
              </div>
            )
          })}
        </div>

        {/* Bottom CTA */}
        {cta_text && (
          <div className="mt-16 text-center">
            <a
              href={cta_url}
              className="inline-flex items-center gap-2 text-sm font-bold text-blue-600 hover:text-blue-750 transition-colors font-mono tracking-wider uppercase border border-blue-200 hover:border-blue-400 px-6 py-3 rounded-lg bg-blue-50/50"
            >
              {cta_text}
            </a>
          </div>
        )}
      </div>
    </section>
  )
}
