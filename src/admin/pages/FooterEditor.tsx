import React, { useState, useEffect } from 'react'
import { supabase } from '../../lib/supabase'
import { FooterContent, MenuLink } from '../../types/landing'
import { Save, Loader, Plus, Trash } from 'lucide-react'

interface FooterEditorProps {
  onSaveSuccess: () => void
}

export const FooterEditor: React.FC<FooterEditorProps> = ({ onSaveSuccess }) => {
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  const [tagline, setTagline] = useState('')
  const [email, setEmail] = useState('')
  const [copyright, setCopyright] = useState('')
  const [navLinks, setNavLinks] = useState<MenuLink[]>([])
  const [legalLinks, setLegalLinks] = useState<MenuLink[]>([])
  const [socialLinks, setSocialLinks] = useState<MenuLink[]>([])
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const fetchFooter = async () => {
      try {
        const { data, error: fetchError } = await supabase
          .from('landing_page_config')
          .select('*')
          .eq('section_key', 'footer')
          .single()

        if (fetchError) throw fetchError

        if (data) {
          const content = data.content_json as FooterContent
          setTagline(content.tagline || '')
          setEmail(content.email || '')
          setCopyright(content.copyright || '')
          setNavLinks(content.nav_links || [])
          setLegalLinks(content.legal_links || [])
          setSocialLinks(content.social_links || [])
          setIsVisible(data.is_visible)
        }
      } catch (err: any) {
        console.error('Error fetching footer config:', err)
        setError(err.message || 'Gagal memuat konfigurasi footer.')
      } finally {
        setLoading(false)
      }
    }
    fetchFooter()
  }, [])

  const handleLinkChange = (
    list: MenuLink[],
    setList: React.Dispatch<React.SetStateAction<MenuLink[]>>,
    idx: number,
    key: keyof MenuLink,
    value: string
  ) => {
    const updated = [...list]
    updated[idx] = { ...updated[idx], [key]: value }
    setList(updated)
  }

  const handleAddLink = (list: MenuLink[], setList: React.Dispatch<React.SetStateAction<MenuLink[]>>) => {
    setList([...list, { label: 'Link Baru', url: '#' }])
  }

  const handleRemoveLink = (
    list: MenuLink[],
    setList: React.Dispatch<React.SetStateAction<MenuLink[]>>,
    idx: number
  ) => {
    setList(list.filter((_, i) => i !== idx))
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setError(null)
    setSuccess(false)

    const updatedContent: FooterContent = {
      tagline,
      email,
      copyright,
      nav_links: navLinks,
      legal_links: legalLinks,
      social_links: socialLinks
    }

    try {
      const { error: saveError } = await supabase
        .from('landing_page_config')
        .upsert({
          section_key: 'footer',
          content_json: updatedContent,
          is_visible: isVisible,
          updated_at: new Date().toISOString()
        })

      if (saveError) throw saveError
      setSuccess(true)
      onSaveSuccess()
    } catch (err: any) {
      console.error('Save footer error:', err)
      setError(err.message || 'Gagal menyimpan konfigurasi.')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center text-xs font-mono text-slate-500 py-6">
        <Loader className="h-4 w-4 animate-spin text-accent-cobalt mr-2" />
        <span>Memuat data editor...</span>
      </div>
    )
  }

  return (
    <form onSubmit={handleSave} className="space-y-6 text-left max-w-2xl">
      {/* Alert status */}
      {error && (
        <div className="p-4 bg-red-950/20 border border-red-500/30 rounded-xl text-xs font-mono text-red-400">
          Error: {error}
        </div>
      )}
      {success && (
        <div className="p-4 bg-green-950/20 border border-green-500/30 rounded-xl text-xs font-mono text-green-400">
          Konfigurasi Footer berhasil disimpan dan langsung live!
        </div>
      )}

      {/* Visibility Toggle */}
      <div className="flex items-center justify-between p-4 bg-[#0c101a] border border-border-hairline rounded-xl">
        <div className="space-y-0.5">
          <h4 className="text-sm font-semibold text-white">Tampilkan Section</h4>
          <p className="text-xs text-slate-400">Tampilkan atau sembunyikan section ini di landing page</p>
        </div>
        <button
          type="button"
          onClick={() => setIsVisible(!isVisible)}
          className={`w-11 h-6 rounded-full transition relative ${
            isVisible ? 'bg-accent-cobalt' : 'bg-slate-800'
          }`}
        >
          <span
            className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-all ${
              isVisible ? 'right-1' : 'left-1'
            }`}
          />
        </button>
      </div>

      {/* Tagline, email, copyright */}
      <div className="bg-[#0c101a] border border-border-hairline p-5 rounded-2xl space-y-4">
        <h4 className="text-sm font-semibold text-white">Konten Utama</h4>

        <div className="space-y-1.5">
          <label className="text-xs font-mono text-slate-400">Tagline Footer (Di bawah logo)</label>
          <textarea
            required
            rows={3}
            value={tagline}
            onChange={(e) => setTagline(e.target.value)}
            className="w-full bg-bg-base border border-border-hairline focus:border-accent-cobalt/40 rounded-lg py-2.5 px-3 text-xs text-white focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-mono text-slate-400">Email Hubungi Kami (Support)</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-bg-base border border-border-hairline focus:border-accent-cobalt/40 rounded-lg py-2.5 px-3 text-xs text-white focus:outline-none font-mono"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-mono text-slate-400">Teks Hak Cipta (Copyright)</label>
            <input
              type="text"
              required
              value={copyright}
              onChange={(e) => setCopyright(e.target.value)}
              className="w-full bg-bg-base border border-border-hairline focus:border-accent-cobalt/40 rounded-lg py-2.5 px-3 text-xs text-white focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Nav links columns */}
      <div className="bg-[#0c101a] border border-border-hairline p-5 rounded-2xl space-y-4">
        <div className="flex items-center justify-between border-b border-border-hairline pb-2 mb-2">
          <h4 className="text-sm font-semibold text-white">Kolom Link Navigasi</h4>
          <button
            type="button"
            onClick={() => handleAddLink(navLinks, setNavLinks)}
            className="flex items-center gap-0.5 text-[9px] font-mono text-accent-cobalt hover:text-blue-400 border border-accent-cobalt/20 hover:border-accent-cobalt/50 px-2 py-1 rounded transition bg-accent-cobalt/5"
          >
            <Plus className="h-3 w-3" /> Tambah
          </button>
        </div>
        <div className="space-y-3">
          {navLinks.map((link, idx) => (
            <div key={idx} className="flex gap-3 items-center bg-bg-base/30 p-2.5 border border-border-hairline/60 rounded-xl">
              <input
                type="text"
                value={link.label}
                onChange={(e) => handleLinkChange(navLinks, setNavLinks, idx, 'label', e.target.value)}
                className="bg-[#0c101a] border border-border-hairline focus:border-slate-700 rounded px-2.5 py-1.5 text-xs text-white w-1/3"
                placeholder="Label"
              />
              <input
                type="text"
                value={link.url}
                onChange={(e) => handleLinkChange(navLinks, setNavLinks, idx, 'url', e.target.value)}
                className="bg-[#0c101a] border border-border-hairline focus:border-slate-700 rounded px-2.5 py-1.5 text-xs text-white flex-grow"
                placeholder="URL"
              />
              <button
                type="button"
                onClick={() => handleRemoveLink(navLinks, setNavLinks, idx)}
                className="p-2 border border-red-500/20 hover:border-red-500 text-red-400 hover:bg-red-500/5 rounded-lg transition"
              >
                <Trash className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Legal links columns */}
      <div className="bg-[#0c101a] border border-border-hairline p-5 rounded-2xl space-y-4">
        <div className="flex items-center justify-between border-b border-border-hairline pb-2 mb-2">
          <h4 className="text-sm font-semibold text-white">Kolom Link Legalitas</h4>
          <button
            type="button"
            onClick={() => handleAddLink(legalLinks, setLegalLinks)}
            className="flex items-center gap-0.5 text-[9px] font-mono text-accent-cobalt hover:text-blue-400 border border-accent-cobalt/20 hover:border-accent-cobalt/50 px-2 py-1 rounded transition bg-accent-cobalt/5"
          >
            <Plus className="h-3 w-3" /> Tambah
          </button>
        </div>
        <div className="space-y-3">
          {legalLinks.map((link, idx) => (
            <div key={idx} className="flex gap-3 items-center bg-bg-base/30 p-2.5 border border-border-hairline/60 rounded-xl">
              <input
                type="text"
                value={link.label}
                onChange={(e) => handleLinkChange(legalLinks, setLegalLinks, idx, 'label', e.target.value)}
                className="bg-[#0c101a] border border-border-hairline focus:border-slate-700 rounded px-2.5 py-1.5 text-xs text-white w-1/3"
                placeholder="Label"
              />
              <input
                type="text"
                value={link.url}
                onChange={(e) => handleLinkChange(legalLinks, setLegalLinks, idx, 'url', e.target.value)}
                className="bg-[#0c101a] border border-border-hairline focus:border-slate-700 rounded px-2.5 py-1.5 text-xs text-white flex-grow"
                placeholder="URL"
              />
              <button
                type="button"
                onClick={() => handleRemoveLink(legalLinks, setLegalLinks, idx)}
                className="p-2 border border-red-500/20 hover:border-red-500 text-red-400 hover:bg-red-500/5 rounded-lg transition"
              >
                <Trash className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Social links columns */}
      <div className="bg-[#0c101a] border border-border-hairline p-5 rounded-2xl space-y-4">
        <div className="flex items-center justify-between border-b border-border-hairline pb-2 mb-2">
          <h4 className="text-sm font-semibold text-white">Kolom Link Sosial Media</h4>
          <button
            type="button"
            onClick={() => handleAddLink(socialLinks, setSocialLinks)}
            className="flex items-center gap-0.5 text-[9px] font-mono text-accent-cobalt hover:text-blue-400 border border-accent-cobalt/20 hover:border-accent-cobalt/50 px-2 py-1 rounded transition bg-accent-cobalt/5"
          >
            <Plus className="h-3 w-3" /> Tambah
          </button>
        </div>
        <div className="space-y-3">
          {socialLinks.map((link, idx) => (
            <div key={idx} className="flex gap-3 items-center bg-bg-base/30 p-2.5 border border-border-hairline/60 rounded-xl">
              <input
                type="text"
                value={link.label}
                onChange={(e) => handleLinkChange(socialLinks, setSocialLinks, idx, 'label', e.target.value)}
                className="bg-[#0c101a] border border-border-hairline focus:border-slate-700 rounded px-2.5 py-1.5 text-xs text-white w-1/3"
                placeholder="Platform"
              />
              <input
                type="text"
                value={link.url}
                onChange={(e) => handleLinkChange(socialLinks, setSocialLinks, idx, 'url', e.target.value)}
                className="bg-[#0c101a] border border-border-hairline focus:border-slate-700 rounded px-2.5 py-1.5 text-xs text-white flex-grow"
                placeholder="Profile URL"
              />
              <button
                type="button"
                onClick={() => handleRemoveLink(socialLinks, setSocialLinks, idx)}
                className="p-2 border border-red-500/20 hover:border-red-500 text-red-400 hover:bg-red-500/5 rounded-lg transition"
              >
                <Trash className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Save Button */}
      <button
        type="submit"
        disabled={saving}
        className="flex items-center justify-center gap-2 bg-accent-cobalt hover:bg-blue-600 disabled:bg-slate-880 text-white font-bold py-3 px-6 rounded-xl transition shadow-lg shadow-blue-500/10 cursor-pointer"
      >
        {saving ? <Loader className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
        <span>Simpan Perubahan</span>
      </button>
    </form>
  )
}
