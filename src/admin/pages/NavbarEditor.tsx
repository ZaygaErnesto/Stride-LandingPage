import React, { useState, useEffect } from 'react'
import { supabase } from '../../lib/supabase'
import { NavbarContent } from '../../types/landing'
import { Save, Loader, Plus, Trash } from 'lucide-react'

interface NavbarEditorProps {
  onSaveSuccess: () => void
}

export const NavbarEditor: React.FC<NavbarEditorProps> = ({ onSaveSuccess }) => {
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  const [ctaText, setCtaText] = useState('')
  const [ctaUrl, setCtaUrl] = useState('')
  const [ctaOutlineText, setCtaOutlineText] = useState('')
  const [ctaOutlineUrl, setCtaOutlineUrl] = useState('')
  const [showAnnouncement, setShowAnnouncement] = useState(false)
  const [announcementText, setAnnouncementText] = useState('')
  const [menuLinks, setMenuLinks] = useState<{ label: string; url: string }[]>([])
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const fetchNavbar = async () => {
      try {
        const { data, error: fetchError } = await supabase
          .from('landing_page_config')
          .select('*')
          .eq('section_key', 'navbar')
          .single()

        if (fetchError) throw fetchError

        if (data) {
          const content = data.content_json as NavbarContent
          setCtaText(content.cta_text || '')
          setCtaUrl(content.cta_url || '')
          setCtaOutlineText(content.cta_outline_text || '')
          setCtaOutlineUrl(content.cta_outline_url || '')
          setShowAnnouncement(content.show_announcement || false)
          setAnnouncementText(content.announcement_text || '')
          setMenuLinks(content.menu_links || [])
          setIsVisible(data.is_visible)
        }
      } catch (err: any) {
        console.error('Error fetching navbar config:', err)
        setError(err.message || 'Gagal memuat konfigurasi navbar.')
      } finally {
        setLoading(false)
      }
    }
    fetchNavbar()
  }, [])

  const handleAddLink = () => {
    setMenuLinks([...menuLinks, { label: 'Menu Baru', url: '#' }])
  }

  const handleRemoveLink = (idx: number) => {
    setMenuLinks(menuLinks.filter((_, i) => i !== idx))
  }

  const handleLinkChange = (idx: number, key: 'label' | 'url', value: string) => {
    const updated = [...menuLinks]
    updated[idx] = { ...updated[idx], [key]: value }
    setMenuLinks(updated)
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setError(null)
    setSuccess(false)

    const updatedContent: NavbarContent = {
      cta_text: ctaText,
      cta_url: ctaUrl,
      cta_outline_text: ctaOutlineText,
      cta_outline_url: ctaOutlineUrl,
      show_announcement: showAnnouncement,
      announcement_text: announcementText,
      menu_links: menuLinks
    }

    try {
      const { error: saveError } = await supabase
        .from('landing_page_config')
        .upsert({
          section_key: 'navbar',
          content_json: updatedContent,
          is_visible: isVisible,
          updated_at: new Date().toISOString()
        })

      if (saveError) throw saveError
      setSuccess(true)
      onSaveSuccess()
    } catch (err: any) {
      console.error('Save navbar error:', err)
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
          Konfigurasi Navbar berhasil disimpan dan langsung live!
        </div>
      )}

      {/* Visibility Toggle */}
      <div className="flex items-center justify-between p-4 bg-[#0c101a] border border-border-hairline rounded-xl">
        <div className="space-y-0.5">
          <h4 className="text-sm font-semibold text-white">Tampilkan Section</h4>
          <p className="text-xs text-slate-400">Tampilkan atau sembunyikan Navbar di landing page</p>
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

      {/* Announcement Box */}
      <div className="bg-[#0c101a] border border-border-hairline p-5 rounded-2xl space-y-4">
        <div className="flex items-center justify-between">
          <label className="text-sm font-semibold text-white">Banner Pengumuman (Header Atas)</label>
          <button
            type="button"
            onClick={() => setShowAnnouncement(!showAnnouncement)}
            className={`w-10 h-5 rounded-full transition relative ${
              showAnnouncement ? 'bg-accent-amber' : 'bg-slate-800'
            }`}
          >
            <span
              className={`w-3.5 h-3.5 rounded-full bg-white absolute top-0.5 transition-all ${
                showAnnouncement ? 'right-0.5' : 'left-0.5'
              }`}
            />
          </button>
        </div>

        {showAnnouncement && (
          <div className="space-y-1.5">
            <label className="text-xs font-mono text-slate-400">Teks Pengumuman</label>
            <input
              type="text"
              value={announcementText}
              onChange={(e) => setAnnouncementText(e.target.value)}
              className="w-full bg-bg-base border border-border-hairline focus:border-accent-amber/40 rounded-lg py-2.5 px-3 text-xs text-white focus:outline-none"
            />
          </div>
        )}
      </div>

      {/* CTA Buttons */}
      <div className="bg-[#0c101a] border border-border-hairline p-5 rounded-2xl space-y-4">
        <h4 className="text-sm font-semibold text-white">Tombol Aksi (CTA)</h4>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Primary CTA */}
          <div className="space-y-3 p-3 bg-bg-base/30 rounded-xl border border-border-hairline/50">
            <h5 className="text-xs font-bold text-accent-amber">Tombol Utama (Filled)</h5>
            <div className="space-y-1.5">
              <label className="text-[10px] font-mono text-slate-500">Label Button</label>
              <input
                type="text"
                value={ctaText}
                onChange={(e) => setCtaText(e.target.value)}
                className="w-full bg-[#0c101a] border border-border-hairline focus:border-accent-amber/40 rounded-lg py-2 px-3 text-xs text-white focus:outline-none"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-mono text-slate-500">Link URL</label>
              <input
                type="text"
                value={ctaUrl}
                onChange={(e) => setCtaUrl(e.target.value)}
                className="w-full bg-[#0c101a] border border-border-hairline focus:border-accent-amber/40 rounded-lg py-2 px-3 text-xs text-white focus:outline-none"
              />
            </div>
          </div>

          {/* Secondary CTA */}
          <div className="space-y-3 p-3 bg-bg-base/30 rounded-xl border border-border-hairline/50">
            <h5 className="text-xs font-bold text-slate-400">Tombol Outline</h5>
            <div className="space-y-1.5">
              <label className="text-[10px] font-mono text-slate-500">Label Button</label>
              <input
                type="text"
                value={ctaOutlineText}
                onChange={(e) => setCtaOutlineText(e.target.value)}
                className="w-full bg-[#0c101a] border border-border-hairline focus:border-slate-700 rounded-lg py-2 px-3 text-xs text-white focus:outline-none"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-mono text-slate-500">Link URL</label>
              <input
                type="text"
                value={ctaOutlineUrl}
                onChange={(e) => setCtaOutlineUrl(e.target.value)}
                className="w-full bg-[#0c101a] border border-border-hairline focus:border-slate-700 rounded-lg py-2 px-3 text-xs text-white focus:outline-none"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Menu Links */}
      <div className="bg-[#0c101a] border border-border-hairline p-5 rounded-2xl space-y-4">
        <div className="flex items-center justify-between">
          <h4 className="text-sm font-semibold text-white">Menu Navigasi</h4>
          <button
            type="button"
            onClick={handleAddLink}
            className="flex items-center gap-1 text-[10px] font-mono text-accent-cobalt hover:text-blue-400 border border-accent-cobalt/20 hover:border-accent-cobalt/50 px-2 py-1 rounded transition bg-accent-cobalt/5 cursor-pointer"
          >
            <Plus className="h-3 w-3" /> Tambah Menu
          </button>
        </div>

        <div className="space-y-3">
          {menuLinks.map((link, idx) => (
            <div key={idx} className="flex items-center gap-3 bg-bg-base/50 p-3 border border-border-hairline rounded-xl">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 flex-grow">
                <div className="space-y-1">
                  <label className="text-[9px] font-mono text-slate-500">Label Menu</label>
                  <input
                    type="text"
                    value={link.label}
                    onChange={(e) => handleLinkChange(idx, 'label', e.target.value)}
                    className="w-full bg-[#0c101a] border border-border-hairline focus:border-slate-700 rounded-lg py-1.5 px-3 text-xs text-white focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] font-mono text-slate-500">Link Anchor/URL</label>
                  <input
                    type="text"
                    value={link.url}
                    onChange={(e) => handleLinkChange(idx, 'url', e.target.value)}
                    className="w-full bg-[#0c101a] border border-border-hairline focus:border-slate-700 rounded-lg py-1.5 px-3 text-xs text-white focus:outline-none"
                  />
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleRemoveLink(idx)}
                className="self-end p-2 border border-red-500/20 hover:border-red-500 text-red-400 hover:bg-red-500/5 rounded-lg transition h-10 w-10 flex items-center justify-center cursor-pointer"
              >
                <Trash className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Save Button */}
      <button
        type="submit"
        disabled={saving}
        className="flex items-center justify-center gap-2 bg-accent-cobalt hover:bg-blue-600 disabled:bg-slate-800 text-white font-bold py-3 px-6 rounded-xl transition shadow-lg shadow-blue-500/10 cursor-pointer"
      >
        {saving ? <Loader className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
        <span>Simpan Perubahan</span>
      </button>
    </form>
  )
}
