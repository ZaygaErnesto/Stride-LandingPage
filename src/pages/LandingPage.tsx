import React from 'react'
import { Helmet } from 'react-helmet-async'
import { useLandingContent } from '../hooks/useLandingContent'
import { NavBar } from '../sections/NavBar'
import { HeroSection } from '../sections/HeroSection'
import { PainPointSection } from '../sections/PainPointSection'
import { HowItWorksSection } from '../sections/HowItWorksSection'
import { FeaturedMentorsSection } from '../sections/FeaturedMentorsSection'
import { StatisticsSection } from '../sections/StatisticsSection'
import { TestimonialsSection } from '../sections/TestimonialsSection'
import { SkillCategoriesSection } from '../sections/SkillCategoriesSection'
import { MentorCTASection } from '../sections/MentorCTASection'
import { FAQSection } from '../sections/FAQSection'
import { FinalCTASection } from '../sections/FinalCTASection'
import { Footer } from '../sections/Footer'

export const LandingPage: React.FC = () => {
  const { configs, testimonials, faqs, loading, error } = useLandingContent()

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center font-mono text-xs sm:text-sm text-slate-500 space-y-4">
        <div className="w-8 h-8 rounded-full border-2 border-blue-600 border-t-transparent animate-spin" />
        <span>Loading Stride landing modules...</span>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center font-mono text-sm text-red-500 p-6 text-center space-y-4">
        <span>⚠️ Error loading site: {error}</span>
        <button
          onClick={() => window.location.reload()}
          className="px-4 py-2 border border-red-500/30 hover:border-red-500 bg-red-500/5 text-xs rounded-lg transition duration-250 cursor-pointer"
        >
          Reload Page
        </button>
      </div>
    )
  }

  // Get configuration objects from our state map, falling back to empty object
  const navbarContent = configs.navbar
  const heroContent = configs.hero
  const painPointsContent = configs.pain_points
  const howItWorksContent = configs.how_it_works
  const featuredMentorsContent = configs.featured_mentors
  const statisticsContent = configs.statistics
  const testimonialsSectionContent = configs.testimonials_section
  const skillCategoriesContent = configs.skill_categories
  const mentorCtaContent = configs.mentor_cta
  const faqSectionContent = configs.faq_section
  const finalCtaContent = configs.final_cta
  const footerContent = configs.footer

  return (
    <div className="bg-white text-slate-900 min-h-screen">
      {/* Helmet SEO Headers */}
      <Helmet>
        <title>{heroContent?.headline || 'Stride | 1-on-1 Mentoring Praktisi IT'}</title>
        <meta
          name="description"
          content={heroContent?.sub_headline || 'Temukan mentor praktisi IT berpengalaman untuk membantu menyelesaikan error log, task stuck, dan review portofolio Anda secara direct 1-on-1.'}
        />
        <meta property="og:title" content={heroContent?.headline || 'Stride | 1-on-1 Mentoring'} />
        <meta
          property="og:description"
          content={heroContent?.sub_headline || 'Sesi live debugging 1-on-1 dengan mentor praktisi berpengalaman.'}
        />
        <meta property="og:type" content="website" />
      </Helmet>

      {/* 12 Sections Layout */}
      <NavBar content={navbarContent} />
      
      <main>
        <HeroSection content={heroContent} />
        <PainPointSection content={painPointsContent} />
        <HowItWorksSection content={howItWorksContent} />
        <FeaturedMentorsSection content={featuredMentorsContent} />
        <StatisticsSection content={statisticsContent} />
        <TestimonialsSection content={testimonialsSectionContent} testimonials={testimonials} />
        <SkillCategoriesSection content={skillCategoriesContent} />
        <MentorCTASection content={mentorCtaContent} />
        <FAQSection content={faqSectionContent} faqs={faqs} />
        <FinalCTASection content={finalCtaContent} />
      </main>

      <Footer content={footerContent} />
    </div>
  )
}
