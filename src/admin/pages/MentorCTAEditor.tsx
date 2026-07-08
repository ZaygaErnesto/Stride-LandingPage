import React, { useState, useEffect } from 'react'
import { supabase } from '../../lib/supabase'
import { MentorCTAContent } from '../../types/landing'
import { Save, Loader, Plus, Trash } from 'lucide-react'

interface MentorCTAEditorProps {
  onSaveSuccess: () => void
}

export const MentorCTAEditor: React.FC<MentorCTAEditorProps> = ({ onSaveSuccess }) => {
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  const [badge, setBadge] = useState('')
  const [headline, setHeadline] = useState('')
  const [subHeadline, setSubHeadline] = useState('')
  const [ctaText, setCtaText] = useState('')
  const [ctaUrl, setCtaUrl] = useState('')
  const [footnote, setFootnote] = useState('')
  const [benefits, setBenefits] = useState<string[]>([])
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const fetchMentorCTA = async () => {
      try {
        const { data, error: fetchError } = await supabase
          .from('landing_page_config')
          .select('*')
          .eq('section_key', 'mentor_cta')
          .single()

        if (fetchError) throw fetchError

        if (data) {
          const content = data.content_json as MentorCTAContent
          setBadge(content.badge || '')
          setHeadline(content.headline || '')
          setSubHeadline(content.sub_headline || '')
          setCtaText(content.cta_text || '')
          setCtaUrl(content.cta_url || '')
          setFootnote(content.footnote || '')
          setBenefits(content.benefits || [])
          setIsVisible(data.is_visible)
        }
      } catch (err: any) {
        console.error('Error fetching mentor cta config:', err)
        setError(err.message || 'Gagal memuat konfigurasi mentor recruitment.')
      } finally {
        setLoading(false)
      }
    }
    fetchMentorCTA()
  }, [])

  const handleAddBenefit = () => {
    setBenefits([...benefits, 'Keuntungan baru untuk mentor'])
  }

  const handleRemoveBenefit = (idx: number) => {
    setBenefits(benefits.filter((_, i) => i !== idx))
  }

  const handleBenefitChange = (idx: number, value: string) => {
    const updated = [...benefits]
    updated[idx] = value
    setBenefits(updated)
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setError(null)
    setSuccess(false)

    const updatedContent: MentorCTAContent = {
      badge,
      headline,
      sub_headline: subHeadline,
      cta_text: ctaText,
      cta_url: ctaUrl,
      footnote,
      benefits
    }

    try {
      const { error: saveError } = await supabase
        .from('landing_page_config')
        .upsert({
          section_key: 'mentor_cta',
          content_json: updatedContent,
          is_visible: isVisible,
          updated_at: new Date().toISOString()
        })

      if (saveError) throw saveError
      setSuccess(true)
      onSaveSuccess()
    } catch (err: any) {
      console.error('Save mentor cta error:', err)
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
          Konfigurasi Pendaftaran Mentor berhasil disimpan dan langsung live!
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
        <h4 className="text-sm font-semibold text-white">Konten Teks</h4>

        <div className="space-y-1.5">
          <label className="text-xs font-mono text-slate-400">Label Badge Kategori (Amber Accent)</label>
          <input
            type="text"
            value={badge}
            onChange={(e) => setBadge(e.target.value)}
            className="w-full bg-bg-base border border-border-hairline focus:border-accent-cobalt/40 rounded-lg py-2.5 px-3 text-xs text-white focus:outline-none"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-mono text-slate-400">Headline</label>
          <textarea
            required
            rows={2}
            value={headline}
            onChange={(e) => setHeadline(e.target.value)}
            className="w-full bg-bg-base border border-border-hairline focus:border-accent-cobalt/40 rounded-lg py-2.5 px-3 text-xs text-white focus:outline-none resize-none"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-mono text-slate-400">Sub Headline</label>
          <textarea
            required
            rows={3}
            value={subHeadline}
            onChange={(e) => setSubHeadline(e.target.value)}
            className="w-full bg-bg-base border border-border-hairline focus:border-accent-cobalt/40 rounded-lg py-2.5 px-3 text-xs text-white focus:outline-none"
          />
        </div>
      </div>

      {/* Actions */}
      <div className="bg-[#0c101a] border border-border-hairline p-5 rounded-2xl space-y-4">
        <h4 className="text-sm font-semibold text-white">Tombol Aksi (CTA) & Catatan</h4>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-mono text-slate-400">Label Tombol</label>
            <input
              type="text"
              required
              value={ctaText}
              onChange={(e) => setCtaText(e.target.value)}
              className="w-full bg-bg-base border border-border-hairline focus:border-accent-cobalt/40 rounded-lg py-2.5 px-3 text-xs text-white focus:outline-none"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-mono text-slate-400">Link URL Pendaftaran</label>
            <input
              type="text"
              required
              value={ctaUrl}
              onChange={(e) => setCtaUrl(e.target.value)}
              className="w-full bg-bg-base border border-border-hairline focus:border-accent-cobalt/40 rounded-lg py-2.5 px-3 text-xs text-white focus:outline-none"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-mono text-slate-400">Catatan Kecil (Footnote di bawah tombol)</label>
          <input
            type="text"
            value={footnote}
            onChange={(e) => setFootnote(e.target.value)}
            className="w-full bg-bg-base border border-border-hairline focus:border-accent-cobalt/40 rounded-lg py-2.5 px-3 text-xs text-white focus:outline-none"
          />
        </div>
      </div>

      {/* Benefits checklist list */}
      <div className="bg-[#0c101a] border border-border-hairline p-5 rounded-2xl space-y-4">
        <div className="flex items-center justify-between border-b border-border-hairline/65 pb-3">
          <div className="space-y-0.5">
            <h4 className="text-sm font-semibold text-white">Keuntungan Bergabung (Benefits Checklist)</h4>
            <p className="text-[10px] font-mono text-slate-500">Tampil sebagai list checklist centang</p>
          </div>
          <button
            type="button"
            onClick={handleAddBenefit}
            className="flex items-center gap-1 text-[10px] font-mono text-accent-cobalt hover:text-blue-400 border border-accent-cobalt/20 hover:border-accent-cobalt/55 px-2 py-1 rounded transition bg-accent-cobalt/5 cursor-pointer"
          >
            <Plus className="h-3 w-3" /> Tambah Benefit
          </button>
        </div>

        <div className="space-y-3">
          {benefits.map((benefit, idx) => (
            <div key={idx} className="flex items-center gap-3 bg-bg-base/50 p-3 border border-border-hairline rounded-xl">
              <div className="flex-grow space-y-1">
                <label className="text-[9px] font-mono text-slate-500">Isi Keuntungan #{idx + 1}</label>
                <input
                  type="text"
                  required
                  value={benefit}
                  onChange={(e) => handleBenefitChange(idx, e.target.value)}
                  className="w-full bg-[#0c101a] border border-border-hairline focus:border-slate-700 rounded-lg py-1.5 px-3 text-xs text-white focus:outline-none"
                />
              </div>
              <button
                type="button"
                onClick={() => handleRemoveBenefit(idx)}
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
