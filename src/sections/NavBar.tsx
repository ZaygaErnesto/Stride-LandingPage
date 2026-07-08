import React, { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import { NavbarContent } from '../types/landing'

interface NavBarProps {
  content?: NavbarContent
}

export const NavBar: React.FC<NavBarProps> = ({ content }) => {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  if (!content) return null

  const {
    cta_text = 'Daftar Gratis',
    cta_url = '#',
    cta_outline_text = 'Masuk',
    cta_outline_url = '#',
    show_announcement = false,
    announcement_text = '',
    menu_links = []
  } = content

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Announcement Banner */}
      {show_announcement && announcement_text && (
        <div className="bg-orange-500 text-white text-xs font-mono font-semibold py-1.5 px-4 text-center tracking-wide select-none">
          {announcement_text}
        </div>
      )}

      {/* Main Navigation Bar */}
      <nav
        className={`w-full border-b transition-all duration-300 ${
          isScrolled
            ? 'bg-white/90 backdrop-blur-md py-3 shadow-sm border-slate-200/50'
            : 'bg-transparent py-5 border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center space-x-2">
            <span className="font-display font-extrabold text-2xl tracking-wider text-slate-900">
              STR<span className="text-blue-600">IDE</span>
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            {menu_links.map((link, idx) => (
              <a
                key={idx}
                href={link.url}
                className="text-sm font-medium text-slate-650 hover:text-blue-600 transition duration-200"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <a
              href={cta_outline_url}
              className="text-sm font-medium text-slate-700 hover:text-slate-900 px-4 py-2 rounded-lg border border-slate-200 hover:border-slate-400 transition duration-200 bg-white"
            >
              {cta_outline_text}
            </a>
            <a
              href={cta_url}
              className="text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 px-5 py-2.5 rounded-lg transition duration-200 shadow-sm"
            >
              {cta_text}
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-700 hover:text-slate-950 focus:outline-none"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isOpen && (
          <div className="md:hidden bg-white border-b border-slate-200 absolute w-full left-0 py-4 px-6 flex flex-col space-y-4 shadow-lg">
            {menu_links.map((link, idx) => (
              <a
                key={idx}
                href={link.url}
                onClick={() => setIsOpen(false)}
                className="text-base font-medium text-slate-700 hover:text-blue-600 py-2 border-b border-slate-100 transition duration-200"
              >
                {link.label}
              </a>
            ))}
            <div className="flex flex-col space-y-3 pt-2">
              <a
                href={cta_outline_url}
                onClick={() => setIsOpen(false)}
                className="text-center text-sm font-medium text-slate-700 border border-slate-200 py-3 rounded-lg hover:bg-slate-50 transition duration-200"
              >
                {cta_outline_text}
              </a>
              <a
                href={cta_url}
                onClick={() => setIsOpen(false)}
                className="text-center text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 py-3 rounded-lg transition duration-200"
              >
                {cta_text}
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
