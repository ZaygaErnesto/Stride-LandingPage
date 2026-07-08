import React, { useState, useEffect } from 'react'
import { supabase } from '../../lib/supabase'
import { FinalCTAContent } from '../../types/landing'
import { Save, Loader } from 'lucide-react'

interface FinalCTAEditorProps {
  onSaveSuccess: () => void
}

export const FinalCTAEditor: React.FC<FinalCTAEditorProps> = ({ onSaveSuccess }) => {
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  const [headline, setHeadline] = useState('')
  const [subCopy, setSubCopy] = useState('')
  const [ctaPrimaryText, setCtaPrimaryText] = useState('')
  const [ctaPrimaryUrl, setCtaPrimaryUrl] = useState('')
  const [ctaSecondaryText, setCtaSecondaryText] = useState('')
  const [ctaSecondaryUrl, setCtaSecondaryUrl] = useState('')
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const fetchFinalCTA = async () => {
      try {
        const { data, error: fetchError } = await supabase
          .from('landing_page_config')
          .select('*')
          .eq('section_key', 'final_cta')
          .single()

        if (fetchError) throw fetchError

        if (data) {
          const content = data.content_json as FinalCTAContent
          setHeadline(content.headline || '')
          setSubCopy(content.sub_copy || '')
          setCtaPrimaryText(content.cta_primary_text || '')
          setCtaPrimaryUrl(content.cta_primary_url || '')
          setCtaSecondaryText(content.cta_secondary_text || '')
          setCtaSecondaryUrl(content.cta_secondary_url || '')
          setIsVisible(data.is_visible)
        }
      } catch (err: any) {
        console.error('Error fetching final cta config:', err)
        setError(err.message || 'Gagal memuat konfigurasi final CTA.')
      } finally {
        setLoading(false)
      }
    }
    fetchFinalCTA()
  }, [])

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setError(null)
    setSuccess(false)

    const updatedContent: FinalCTAContent = {
      headline,
      sub_copy: subCopy,
      cta_primary_text: ctaPrimaryText,
      cta_primary_url: ctaPrimaryUrl,
      cta_secondary_text: ctaSecondaryText,
      cta_secondary_url: ctaSecondaryUrl
    }

    try {
      const { error: saveError } = await supabase
        .from('landing_page_config')
        .upsert({
          section_key: 'final_cta',
          content_json: updatedContent,
          is_visible: isVisible,
          updated_at: new Date().toISOString()
        })

      if (saveError) throw saveError
      setSuccess(true)
      onSaveSuccess()
    } catch (err: any) {
      console.error('Save final cta error:', err)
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
          Konfigurasi Banner Final CTA berhasil disimpan dan langsung live!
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

      {/* Copy Content */}
      <div className="bg-[#0c101a] border border-border-hairline p-5 rounded-2xl space-y-4">
        <h4 className="text-sm font-semibold text-white">Konten Utama</h4>

        <div className="space-y-1.5">
          <label className="text-xs font-mono text-slate-400">Headline Banner</label>
          <textarea
            required
            rows={2}
            value={headline}
            onChange={(e) => setHeadline(e.target.value)}
            className="w-full bg-bg-base border border-border-hairline focus:border-accent-cobalt/40 rounded-lg py-2.5 px-3 text-xs text-white focus:outline-none resize-none"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-mono text-slate-400">Deskripsi Pendukung (Sub-copy)</label>
          <textarea
            required
            rows={3}
            value={subCopy}
            onChange={(e) => setSubCopy(e.target.value)}
            className="w-full bg-bg-base border border-border-hairline focus:border-accent-cobalt/40 rounded-lg py-2.5 px-3 text-xs text-white focus:outline-none"
          />
        </div>
      </div>

      {/* CTAs */}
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
                required
                value={ctaPrimaryText}
                onChange={(e) => setCtaPrimaryText(e.target.value)}
                className="w-full bg-[#0c101a] border border-border-hairline focus:border-accent-amber/40 rounded-lg py-2 px-3 text-xs text-white focus:outline-none"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-mono text-slate-500">Link URL</label>
              <input
                type="text"
                required
                value={ctaPrimaryUrl}
                onChange={(e) => setCtaPrimaryUrl(e.target.value)}
                className="w-full bg-[#0c101a] border border-border-hairline focus:border-accent-amber/40 rounded-lg py-2 px-3 text-xs text-white focus:outline-none"
              />
            </div>
          </div>

          {/* Secondary CTA */}
          <div className="space-y-3 p-3 bg-bg-base/30 rounded-xl border border-border-hairline/50">
            <h5 className="text-xs font-bold text-slate-400">Tombol Kedua (Outline)</h5>
            <div className="space-y-1.5">
              <label className="text-[10px] font-mono text-slate-500">Label Button</label>
              <input
                type="text"
                required
                value={ctaSecondaryText}
                onChange={(e) => setCtaSecondaryText(e.target.value)}
                className="w-full bg-[#0c101a] border border-border-hairline focus:border-slate-700 rounded-lg py-2 px-3 text-xs text-white focus:outline-none"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-mono text-slate-500">Link URL (e.g. #how-it-works)</label>
              <input
                type="text"
                required
                value={ctaSecondaryUrl}
                onChange={(e) => setCtaSecondaryUrl(e.target.value)}
                className="w-full bg-[#0c101a] border border-border-hairline focus:border-slate-700 rounded-lg py-2 px-3 text-xs text-white focus:outline-none"
              />
            </div>
          </div>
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
