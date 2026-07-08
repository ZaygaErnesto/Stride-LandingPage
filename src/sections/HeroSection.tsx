import React from 'react'
import { ArrowRight, Star } from 'lucide-react'
import { HeroContent } from '../types/landing'

interface HeroSectionProps {
  content?: HeroContent
}

export const HeroSection: React.FC<HeroSectionProps> = ({ content }) => {
  if (!content) return null

  const {
    headline = 'Stuck di Coding Problem? Temukan Mentor Praktisi untuk Sesi 1-on-1',
    sub_headline = 'Bukan kursus panjang atau tutorial YouTube biasa. Sesi live debugging langsung dengan mentor berpengalaman yang memahami masalah spesifik Anda.',
    cta_primary_text = 'Temukan Mentor Sekarang',
    cta_primary_url = '#',
    cta_secondary_text = 'Daftar Jadi Mentor →',
    cta_secondary_url = '#',
    social_proof_text = 'Bergabung dengan 500+ mentee yang sukses keluar dari debugging hell',
    hero_image_url = '',
    show_badge = true,
    badge_price = 'Mulai Rp 75.000',
    badge_response = 'Respons < 2 Jam'
  } = content

  return (
    <section className="relative min-h-screen pt-32 pb-20 flex items-center justify-center overflow-hidden bg-white dicoding-grid">
      {/* Subtle decorative glow */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-blue-500/5 blur-[80px]" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center relative z-10">
        {/* Text Area */}
        <div className="lg:col-span-7 flex flex-col text-left space-y-6">
          {/* Floating Badges */}
          {show_badge && (
            <div className="flex flex-wrap gap-3 font-mono text-xs">
              <span className="bg-orange-50 text-orange-600 px-3 py-1.5 rounded-full border border-orange-200/60 font-semibold">
                ⚡ {badge_price}
              </span>
              <span className="bg-blue-50 text-blue-600 px-3 py-1.5 rounded-full border border-blue-200/60 font-semibold">
                ⏳ {badge_response}
              </span>
            </div>
          )}

          {/* Title */}
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-slate-900 leading-tight tracking-tight text-balance">
            {headline.split(' ').map((word, idx) => {
              if (word.toLowerCase().includes('mentor') || word.toLowerCase().includes('1-on-1')) {
                return (
                  <span key={idx} className="text-blue-600 mr-2 font-black">
                    {word}{' '}
                  </span>
                )
              }
              if (word.toLowerCase().includes('praktisi') || word.toLowerCase().includes('menyelesaikan')) {
                return (
                  <span key={idx} className="text-orange-500 mr-2">
                    {word}{' '}
                  </span>
                )
              }
              return <span key={idx} className="mr-2">{word}</span>
            })}
          </h1>

          {/* Sub-headline */}
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
            {sub_headline}
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <a
              href={cta_primary_url}
              className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-4 rounded-xl transition duration-200 shadow-md shadow-blue-500/10 group"
            >
              {cta_primary_text}
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href={cta_secondary_url}
              className="flex items-center justify-center gap-2 border border-slate-200 hover:border-slate-400 text-slate-700 hover:text-slate-900 font-semibold px-6 py-4 rounded-xl transition duration-200 bg-white"
            >
              {cta_secondary_text}
            </a>
          </div>

          {/* Social Proof */}
          <div className="flex items-center space-x-3 pt-6 border-t border-slate-200">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center text-[10px] font-bold text-slate-700"
                  style={{
                    backgroundImage: hero_image_url ? `url(${hero_image_url})` : 'none',
                    backgroundSize: 'cover'
                  }}
                >
                  {`U${i}`}
                </div>
              ))}
            </div>
            <div className="flex flex-col">
              <div className="flex text-amber-500">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="h-3.5 w-3.5 fill-current" />
                ))}
              </div>
              <span className="text-xs text-slate-500 font-medium">
                {social_proof_text}
              </span>
            </div>
          </div>
        </div>

        {/* Visual Hero Image (Minimalist Ilustrasi) */}
        <div className="lg:col-span-5 flex justify-center relative w-full">
          {/* Subtle gradient glow decoration */}
          <div className="absolute -inset-4 bg-gradient-to-tr from-blue-500/10 to-indigo-500/5 rounded-3xl blur-2xl opacity-60 pointer-events-none" />
          
          <div className="relative w-full max-w-md transition-transform duration-500 hover:scale-[1.01]">
            <img
              src="/hero_visual.png"
              alt="Stride Mentoring Session"
              className="w-full h-auto object-cover"
              loading="eager"
            />
            {/* Minimalist floating stats banner */}
            <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-sm border border-slate-200/85 px-3.5 py-2.5 rounded-xl shadow-sm flex items-center space-x-2.5">
              <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
              <div className="text-left">
                <span className="text-[9px] font-mono text-slate-400 uppercase tracking-wider block font-bold">Live Status</span>
                <span className="text-xs font-bold text-slate-800 font-mono">142 Mentors Online</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
