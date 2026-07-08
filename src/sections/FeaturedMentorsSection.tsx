import React from 'react'
import { Star } from 'lucide-react'
import { FeaturedMentorsContent } from '../types/landing'

interface FeaturedMentorsSectionProps {
  content?: FeaturedMentorsContent
}

export const FeaturedMentorsSection: React.FC<FeaturedMentorsSectionProps> = ({ content }) => {
  if (!content) return null

  const {
    title = 'Mentor Pilihan Stride',
    subtitle = 'Praktisi berpengalaman siap membantu masalahmu',
    cta_all_text = 'Lihat Semua Mentor',
    cta_all_url = '#',
    mentors = []
  } = content

  return (
    <section id="featured-mentors" className="py-20 bg-slate-50 border-t border-slate-200/60 relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-display font-bold text-3xl text-slate-900 tracking-tight">
            {title}
          </h2>
          {subtitle && (
            <p className="text-slate-600 mt-2 text-sm sm:text-base">
              {subtitle}
            </p>
          )}
          <div className="w-12 h-1 bg-blue-600 mx-auto mt-4 rounded-full" />
        </div>

        {/* Mentors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {mentors.map((mentor, idx) => (
            <div
              key={idx}
              className="bg-white border border-slate-200/40 rounded-2xl p-6 flex flex-col text-left card-shadow card-shadow-hover relative"
            >
              {/* Profile Header */}
              <div className="flex items-center space-x-4 mb-4">
                {/* Avatar */}
                <div className="w-14 h-14 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center font-bold text-slate-400 overflow-hidden">
                  {mentor.avatar_url ? (
                    <img src={mentor.avatar_url} alt={mentor.name} className="w-full h-full object-cover" />
                  ) : (
                    mentor.name.split(' ').map(n => n[0]).join('')
                  )}
                </div>
                {/* Name and Role */}
                <div>
                  <h3 className="font-display font-bold text-base text-slate-950">
                    {mentor.name}
                  </h3>
                  <p className="text-xs text-blue-600 font-semibold mt-0.5">
                    {mentor.role_label}
                  </p>
                </div>
              </div>

              {/* Bio */}
              <p className="text-sm text-slate-600 leading-relaxed mb-6 flex-grow">
                {mentor.bio}
              </p>

              {/* Skills Chips */}
              <div className="flex flex-wrap gap-1.5 mb-6">
                {mentor.skills.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="text-[10px] font-mono font-semibold bg-slate-50 text-slate-600 px-2 py-1 rounded border border-slate-100"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* Footer info (Rating & Price) */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                {/* Rating */}
                <div className="flex items-center space-x-1">
                  <Star className="h-4 w-4 text-amber-500 fill-current" />
                  <span className="text-sm font-bold text-slate-900 font-mono">
                    {mentor.rating.toFixed(1)}
                  </span>
                </div>
                {/* Price starting from */}
                <div className="text-right">
                  <span className="text-[10px] text-slate-500 block">Mulai dari</span>
                  <span className="text-sm font-bold text-orange-500 font-mono">
                    {mentor.price}
                  </span>
                </div>
              </div>

              {/* Action overlay / link */}
              <a
                href="#"
                className="absolute inset-0 rounded-2xl pointer-events-auto"
                aria-label={`Lihat profil ${mentor.name}`}
              />
            </div>
          ))}
        </div>

        {/* See All link */}
        {cta_all_text && (
          <div className="mt-16 text-center">
            <a
              href={cta_all_url}
              className="text-sm font-semibold text-slate-600 hover:text-slate-900 border-b border-slate-200 hover:border-slate-450 pb-1 transition-colors"
            >
              {cta_all_text}
            </a>
          </div>
        )}
      </div>
    </section>
  )
}
