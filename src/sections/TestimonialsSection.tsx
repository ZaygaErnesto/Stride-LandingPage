import React, { useState, useEffect } from 'react'
import { Star, ChevronLeft, ChevronRight } from 'lucide-react'
import { TestimonialsSectionContent, TestimonialItem } from '../types/landing'

interface TestimonialsSectionProps {
  content?: TestimonialsSectionContent
  testimonials?: TestimonialItem[]
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({
  content,
  testimonials = []
}) => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [itemsPerPage, setItemsPerPage] = useState(3)

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setItemsPerPage(1)
      } else if (window.innerWidth < 1024) {
        setItemsPerPage(2)
      } else {
        setItemsPerPage(3)
      }
    }
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  if (!content || testimonials.length === 0) return null

  const { title = 'Apa Kata Mereka?' } = content

  const nextSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex + itemsPerPage >= testimonials.length ? 0 : prevIndex + 1
    )
  }

  const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? Math.max(0, testimonials.length - itemsPerPage) : prevIndex - 1
    )
  }

  return (
    <section id="testimonials" className="py-20 bg-slate-50 border-t border-slate-200/60 relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header Area */}
        <div className="flex flex-col sm:flex-row items-center justify-between mb-12">
          {/* Title */}
          <div className="text-left">
            <h2 className="font-display font-bold text-3xl text-slate-900 tracking-tight">
              {title}
            </h2>
            <div className="w-12 h-1 bg-blue-600 mt-3 rounded-full" />
          </div>

          {/* Carousel Arrows */}
          {testimonials.length > itemsPerPage && (
            <div className="flex space-x-3 mt-6 sm:mt-0">
              <button
                onClick={prevSlide}
                className="w-10 h-10 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 hover:text-slate-900 flex items-center justify-center transition-all focus:outline-none shadow-sm cursor-pointer"
                aria-label="Previous testimonials"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={nextSlide}
                className="w-10 h-10 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 hover:text-slate-900 flex items-center justify-center transition-all focus:outline-none shadow-sm cursor-pointer"
                aria-label="Next testimonials"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          )}
        </div>

        {/* Carousel Content */}
        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-out gap-6"
            style={{
              transform: `translateX(-${(currentIndex * (100 / itemsPerPage)) + (currentIndex * 0.5)}%)`
            }}
          >
            {testimonials.map((item, idx) => (
              <div
                key={item.id || idx}
                className="bg-white border border-slate-200/40 rounded-2xl p-6 flex flex-col text-left card-shadow card-shadow-hover relative"
                style={{
                  width: `calc(${100 / itemsPerPage}% - ${(itemsPerPage - 1) * 1.5}px)`,
                  flexShrink: 0
                }}
              >
                {/* Rating */}
                <div className="flex text-amber-500 mb-4">
                  {Array.from({ length: 5 }).map((_, sIdx) => (
                    <Star
                      key={sIdx}
                      className={`h-4 w-4 ${
                        sIdx < item.rating ? 'fill-current' : 'text-slate-200'
                      }`}
                    />
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="text-slate-600 text-sm leading-relaxed mb-6 italic flex-grow">
                  "{item.quote}"
                </blockquote>

                {/* Profile Info */}
                <div className="flex items-center space-x-3 pt-4 border-t border-slate-100">
                  {/* Avatar */}
                  <div className="w-10 h-10 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center font-bold text-slate-400 overflow-hidden text-xs">
                    {item.avatar_url ? (
                      <img src={item.avatar_url} alt={item.name} className="w-full h-full object-cover" />
                    ) : (
                      item.name.split(' ').map(n => n[0]).join('')
                    )}
                  </div>
                  {/* User Meta */}
                  <div>
                    <cite className="not-italic font-display font-bold text-sm text-slate-900 block">
                      {item.name}
                    </cite>
                    <span className="text-[11px] text-slate-500 block mt-0.5 font-medium">
                      {item.role_label}
                    </span>
                  </div>
                </div>

                {/* Skill Chip Tag */}
                {item.skill_tag && (
                  <span className="absolute top-6 right-6 font-mono text-[9px] font-bold bg-blue-50 border border-blue-100 text-blue-600 px-2 py-0.5 rounded-full uppercase">
                    {item.skill_tag}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Carousel Dots Indicators */}
        {testimonials.length > itemsPerPage && (
          <div className="flex justify-center space-x-2 mt-8">
            {Array.from({ length: testimonials.length - itemsPerPage + 1 }).map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`w-2 h-2 rounded-full transition-all cursor-pointer ${
                  currentIndex === idx
                    ? 'bg-blue-600 w-6'
                    : 'bg-slate-300 hover:bg-slate-450'
                }`}
                aria-label={`Go to testimonial page ${idx + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
