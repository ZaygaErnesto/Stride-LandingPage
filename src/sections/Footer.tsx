import React from 'react'
import { FooterContent } from '../types/landing'

interface FooterProps {
  content?: FooterContent
}

export const Footer: React.FC<FooterProps> = ({ content }) => {
  if (!content) return null

  const {
    tagline = 'Stride menghubungkan mentee dengan mentor praktisi berpengalaman untuk bimbingan langsung, terarah, dan personal.',
    email = 'support@stride.id',
    copyright = '© 2026 Stride. All rights reserved.',
    nav_links = [],
    legal_links = [],
    social_links = []
  } = content

  return (
    <footer className="bg-slate-50 border-t border-slate-200/80 py-16 relative">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12 items-start text-left">
        
        {/* Left Column: Brand & Tagline */}
        <div className="md:col-span-5 space-y-4">
          <a href="#" className="font-display font-extrabold text-2xl tracking-wider text-slate-900">
            STR<span className="text-blue-600">IDE</span>
          </a>
          <p className="text-slate-500 text-sm leading-relaxed max-w-sm">
            {tagline}
          </p>
          <div className="text-sm font-mono text-slate-500">
            Email: <a href={`mailto:${email}`} className="text-blue-600 hover:underline">{email}</a>
          </div>
        </div>

        {/* Center Column: Quick Navigation Links */}
        <div className="md:col-span-3 space-y-4">
          <h4 className="font-display font-bold text-xs uppercase tracking-wider text-slate-400">
            Navigasi
          </h4>
          <ul className="space-y-2">
            {nav_links.map((link, idx) => (
              <li key={idx}>
                <a
                  href={link.url}
                  className="text-sm text-slate-600 hover:text-blue-600 transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Column: Legal Links */}
        <div className="md:col-span-2 space-y-4">
          <h4 className="font-display font-bold text-xs uppercase tracking-wider text-slate-400">
            Legalitas
          </h4>
          <ul className="space-y-2">
            {legal_links.map((link, idx) => (
              <li key={idx}>
                <a
                  href={link.url}
                  className="text-sm text-slate-600 hover:text-blue-600 transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Far Right Column: Social Media links */}
        <div className="md:col-span-2 space-y-4">
          <h4 className="font-display font-bold text-xs uppercase tracking-wider text-slate-400">
            Ikuti Kami
          </h4>
          <ul className="space-y-2">
            {social_links.map((link, idx) => (
              <li key={idx}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-slate-600 hover:text-blue-600 transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

      </div>

      {/* Bottom Bar: Copyright */}
      <div className="max-w-7xl mx-auto px-6 pt-12 mt-12 border-t border-slate-200 flex flex-col sm:flex-row justify-between items-center text-xs font-mono text-slate-400 gap-4">
        <span>{copyright}</span>
        <span>Build with ♥ in Vite & Supabase</span>
      </div>
    </footer>
  )
}
