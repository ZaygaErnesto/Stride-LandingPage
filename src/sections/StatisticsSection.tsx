import React, { useEffect, useState, useRef } from 'react'
import { StatisticsContent } from '../types/landing'

interface StatisticsSectionProps {
  content?: StatisticsContent
}

const AnimatedCounter: React.FC<{ value: string }> = ({ value }) => {
  const [count, setCount] = useState(0)
  const elementRef = useRef<HTMLSpanElement>(null)
  const [hasAnimated, setHasAnimated] = useState(false)

  const match = value.match(/([0-9.]+)/)
  const target = match ? parseFloat(match[1]) : 0
  const suffix = value.replace(/[0-9.]/g, '')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true)
          const duration = 1200 // 1.2 seconds animation
          const startTime = performance.now()

          const animate = (currentTime: number) => {
            const elapsed = currentTime - startTime
            const progress = Math.min(elapsed / duration, 1)
            
            // Ease out quad formula
            const easeProgress = progress * (2 - progress)
            const currentCount = easeProgress * target

            setCount(currentCount)

            if (progress < 1) {
              requestAnimationFrame(animate)
            } else {
              setCount(target)
            }
          }

          requestAnimationFrame(animate)
        }
      },
      { threshold: 0.1 }
    )

    if (elementRef.current) {
      observer.observe(elementRef.current)
    }

    return () => observer.disconnect()
  }, [target, hasAnimated])

  const formatted = target % 1 === 0 ? Math.round(count) : count.toFixed(1)

  return (
    <span ref={elementRef}>
      {hasAnimated ? `${formatted}${suffix}` : `0${suffix}`}
    </span>
  )
}

export const StatisticsSection: React.FC<StatisticsSectionProps> = ({ content }) => {
  if (!content) return null

  const {
    title = 'Dipercaya oleh Ribuan Developer',
    show_title = true,
    stats = []
  } = content

  return (
    <section className="py-16 bg-white border-t border-slate-200/60 relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Title */}
        {show_title && title && (
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-800 tracking-tight">
              {title}
            </h2>
          </div>
        )}

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center justify-center p-6 bg-slate-50/50 border border-slate-200/40 rounded-2xl hover:border-slate-300 transition duration-300"
            >
              {/* Stat Value */}
              <span className="font-display font-extrabold text-4xl sm:text-5xl text-blue-600 mb-2 font-mono">
                <AnimatedCounter value={stat.value} />
              </span>
              {/* Stat Label */}
              <span className="text-xs sm:text-sm font-mono text-slate-500 uppercase tracking-wider font-semibold">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
