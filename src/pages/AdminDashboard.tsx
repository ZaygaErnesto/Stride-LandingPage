import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { NavbarEditor } from '../admin/pages/NavbarEditor'
import { HeroEditor } from '../admin/pages/HeroEditor'
import { PainPointsEditor } from '../admin/pages/PainPointsEditor'
import { HowItWorksEditor } from '../admin/pages/HowItWorksEditor'
import { FeaturedMentorsEditor } from '../admin/pages/FeaturedMentorsEditor'
import { StatisticsEditor } from '../admin/pages/StatisticsEditor'
import { TestimonialsEditor } from '../admin/pages/TestimonialsEditor'
import { SkillCategoriesEditor } from '../admin/pages/SkillCategoriesEditor'
import { MentorCTAEditor } from '../admin/pages/MentorCTAEditor'
import { FAQEditor } from '../admin/pages/FAQEditor'
import { FinalCTAEditor } from '../admin/pages/FinalCTAEditor'
import { FooterEditor } from '../admin/pages/FooterEditor'
import { LogOut, Layout, ArrowUpRight, Loader, Settings } from 'lucide-react'

type TabKey =
  | 'navbar'
  | 'hero'
  | 'pain_points'
  | 'how_it_works'
  | 'featured_mentors'
  | 'statistics'
  | 'testimonials'
  | 'skill_categories'
  | 'mentor_cta'
  | 'faq'
  | 'final_cta'
  | 'footer'

interface TabItem {
  key: TabKey
  label: string
}

export const AdminDashboard: React.FC = () => {
  const navigate = useNavigate()
  const { isAuthenticated, loading, signOut } = useAuth()
  const [activeTab, setActiveTab] = useState<TabKey>('navbar')
  const [toastMessage, setToastMessage] = useState<string | null>(null)

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      navigate('/admin/login')
    }
  }, [isAuthenticated, loading, navigate])

  const triggerToast = (message: string) => {
    setToastMessage(message)
    setTimeout(() => {
      setToastMessage(null)
    }, 4000)
  }

  const handleLogout = async () => {
    await signOut()
    navigate('/admin/login')
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-bg-base flex items-center justify-center font-mono text-xs text-slate-400">
        <Loader className="h-5 w-5 animate-spin text-accent-cobalt mr-2" />
        <span>Memeriksa status autentikasi...</span>
      </div>
    )
  }

  if (!isAuthenticated) return null

  const tabs: TabItem[] = [
    { key: 'navbar', label: '1. Navbar Header' },
    { key: 'hero', label: '2. Hero Section' },
    { key: 'pain_points', label: '3. Pain Points' },
    { key: 'how_it_works', label: '4. Cara Kerja' },
    { key: 'featured_mentors', label: '5. Mentor Pilihan' },
    { key: 'statistics', label: '6. Statistik' },
    { key: 'testimonials', label: '7. Testimoni' },
    { key: 'skill_categories', label: '8. Kategori Skill' },
    { key: 'mentor_cta', label: '9. Pendaftaran Mentor' },
    { key: 'faq', label: '10. FAQ List' },
    { key: 'final_cta', label: '11. Final CTA Banner' },
    { key: 'footer', label: '12. Footer Navigasi' }
  ]

  const renderEditor = () => {
    switch (activeTab) {
      case 'navbar':
        return <NavbarEditor onSaveSuccess={() => triggerToast('Navbar updated!')} />
      case 'hero':
        return <HeroEditor onSaveSuccess={() => triggerToast('Hero Section updated!')} />
      case 'pain_points':
        return <PainPointsEditor onSaveSuccess={() => triggerToast('Pain Points updated!')} />
      case 'how_it_works':
        return <HowItWorksEditor onSaveSuccess={() => triggerToast('Cara Kerja updated!')} />
      case 'featured_mentors':
        return <FeaturedMentorsEditor onSaveSuccess={() => triggerToast('Mentor Pilihan updated!')} />
      case 'statistics':
        return <StatisticsEditor onSaveSuccess={() => triggerToast('Statistik updated!')} />
      case 'testimonials':
        return <TestimonialsEditor onSaveSuccess={() => triggerToast('Testimoni updated!')} />
      case 'skill_categories':
        return <SkillCategoriesEditor onSaveSuccess={() => triggerToast('Kategori Skill updated!')} />
      case 'mentor_cta':
        return <MentorCTAEditor onSaveSuccess={() => triggerToast('Pendaftaran Mentor updated!')} />
      case 'faq':
        return <FAQEditor onSaveSuccess={() => triggerToast('FAQ updated!')} />
      case 'final_cta':
        return <FinalCTAEditor onSaveSuccess={() => triggerToast('Final CTA updated!')} />
      case 'footer':
        return <FooterEditor onSaveSuccess={() => triggerToast('Footer updated!')} />
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-bg-base text-slate-100 flex flex-col">
      {/* Top Header */}
      <header className="bg-bg-surface border-b border-border-hairline py-4 px-6 flex items-center justify-between sticky top-0 z-40">
        <div className="flex items-center space-x-3">
          <span className="font-display font-extrabold text-lg tracking-wider bg-gradient-to-r from-accent-amber to-accent-cobalt bg-clip-text text-transparent">
            STRIDE CMS
          </span>
          <span className="text-[10px] font-mono bg-slate-800 text-slate-400 px-2 py-0.5 rounded border border-border-hairline/40">
            Console v1.0
          </span>
        </div>

        <div className="flex items-center space-x-4">
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs font-mono text-slate-300 hover:text-white border border-border-hairline hover:border-slate-500 px-3 py-1.5 rounded-lg transition"
          >
            <span>Lihat Site</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <button
            onClick={handleLogout}
            className="flex items-center gap-1.5 text-xs font-mono text-red-400 hover:text-red-300 border border-red-500/20 hover:border-red-500/40 px-3 py-1.5 rounded-lg transition bg-red-500/5 cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Keluar</span>
          </button>
        </div>
      </header>

      {/* Main Grid Workspace */}
      <div className="flex-grow flex flex-col md:flex-row">
        {/* Sidebar Nav */}
        <aside className="w-full md:w-64 bg-[#090d16] border-r border-border-hairline p-5 space-y-4 md:sticky md:top-[65px] md:h-[calc(100vh-65px)] overflow-y-auto">
          <div className="flex items-center space-x-2 text-slate-500 px-3 py-1 border-b border-border-hairline/40 pb-3 mb-2">
            <Layout className="h-4 w-4" />
            <span className="text-[10px] font-mono uppercase tracking-wider font-bold">12 Anatomy Sections</span>
          </div>

          <nav className="space-y-1">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.key
              return (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`w-full text-left px-3 py-2.5 rounded-lg text-xs font-mono transition flex items-center justify-between cursor-pointer ${
                    isActive
                      ? 'bg-accent-cobalt text-white font-bold'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-bg-surface/40'
                  }`}
                >
                  <span>{tab.label}</span>
                  {isActive && <Settings className="h-3.5 w-3.5 animate-spin" style={{ animationDuration: '3s' }} />}
                </button>
              )
            })}
          </nav>
        </aside>

        {/* Content Pane */}
        <main className="flex-grow p-6 sm:p-8 overflow-y-auto relative bg-bg-base">
          {/* Headline title bar */}
          <div className="border-b border-border-hairline pb-4 mb-6 text-left">
            <h2 className="font-display font-bold text-xl text-white">
              Editor: {tabs.find((t) => t.key === activeTab)?.label.substring(3)}
            </h2>
            <p className="text-xs font-mono text-slate-500 mt-1">
              Sesuaikan konten section di bawah. Klik tombol Simpan untuk memperbarui landing page secara instan.
            </p>
          </div>

          {/* Render Active Tab Editor */}
          <div className="relative pb-16">{renderEditor()}</div>
        </main>
      </div>

      {/* Floating success toast notifier */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-bg-surface border border-accent-cobalt/40 p-4 rounded-xl shadow-2xl flex items-center space-x-2 font-mono text-xs text-white glow-cobalt animate-bounce">
          <span className="w-2 h-2 rounded-full bg-accent-cobalt animate-ping" />
          <span>✓ {toastMessage} (Changes Live)</span>
        </div>
      )}
    </div>
  )
}
