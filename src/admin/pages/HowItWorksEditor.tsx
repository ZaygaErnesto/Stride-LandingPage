import React, { useState, useEffect } from 'react'
import { supabase } from '../../lib/supabase'
import { HowItWorksContent, StepCard } from '../../types/landing'
import { Save, Loader } from 'lucide-react'

interface HowItWorksEditorProps {
  onSaveSuccess: () => void
}

export const HowItWorksEditor: React.FC<HowItWorksEditorProps> = ({ onSaveSuccess }) => {
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  const [title, setTitle] = useState('')
  const [ctaText, setCtaText] = useState('')
  const [ctaUrl, setCtaUrl] = useState('')
  const [steps, setSteps] = useState<StepCard[]>([])
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const fetchHowItWorks = async () => {
      try {
        const { data, error: fetchError } = await supabase
          .from('landing_page_config')
          .select('*')
          .eq('section_key', 'how_it_works')
          .single()

        if (fetchError) throw fetchError

        if (data) {
          const content = data.content_json as HowItWorksContent
          setTitle(content.title || '')
          setCtaText(content.cta_text || '')
          setCtaUrl(content.cta_url || '')
          setSteps(content.steps || [])
          setIsVisible(data.is_visible)
        }
      } catch (err: any) {
        console.error('Error fetching how it works config:', err)
        setError(err.message || 'Gagal memuat konfigurasi cara kerja.')
      } finally {
        setLoading(false)
      }
    }
    fetchHowItWorks()
  }, [])

  const handleStepChange = (idx: number, key: keyof StepCard, value: string) => {
    const updated = [...steps]
    updated[idx] = { ...updated[idx], [key]: value }
    setSteps(updated)
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setError(null)
    setSuccess(false)

    const updatedContent: HowItWorksContent = {
      title,
      cta_text: ctaText,
      cta_url: ctaUrl,
      steps
    }

    try {
      const { error: saveError } = await supabase
        .from('landing_page_config')
        .upsert({
          section_key: 'how_it_works',
          content_json: updatedContent,
          is_visible: isVisible,
          updated_at: new Date().toISOString()
        })

      if (saveError) throw saveError
      setSuccess(true)
      onSaveSuccess()
    } catch (err: any) {
      console.error('Save how it works error:', err)
      setError(err.message || 'Gagal menyimpan konfigurasi cara kerja.')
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
          Konfigurasi Cara Kerja berhasil disimpan dan langsung live!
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

      {/* Header Info */}
      <div className="bg-[#0c101a] border border-border-hairline p-5 rounded-2xl space-y-4">
        <h4 className="text-sm font-semibold text-white">Konten Utama</h4>

        <div className="space-y-1.5">
          <label className="text-xs font-mono text-slate-400">Judul Section</label>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full bg-bg-base border border-border-hairline focus:border-accent-cobalt/40 rounded-lg py-2.5 px-3 text-xs text-white focus:outline-none"
          />
        </div>
      </div>

      {/* Steps List */}
      <div className="bg-[#0c101a] border border-border-hairline p-5 rounded-2xl space-y-4">
        <h4 className="text-sm font-semibold text-white">Langkah-Langkah (4 Steps)</h4>
        
        <div className="space-y-4">
          {steps.map((step, idx) => (
            <div key={idx} className="bg-bg-base/50 p-4 border border-border-hairline rounded-xl space-y-3">
              <div className="flex items-center justify-between border-b border-border-hairline pb-2 mb-1">
                <span className="font-mono text-xs font-bold text-accent-cobalt">Langkah {idx + 1}</span>
                
                {/* Icon display selection */}
                <div className="flex items-center space-x-2">
                  <span className="text-[10px] font-mono text-slate-500">Ikon Lucide:</span>
                  <select
                    value={step.icon}
                    onChange={(e) => handleStepChange(idx, 'icon', e.target.value)}
                    className="bg-[#0c101a] border border-border-hairline rounded px-2 py-1 text-xs text-slate-300 font-mono focus:outline-none"
                  >
                    <option value="Search">Search (Cari)</option>
                    <option value="Calendar">Calendar (Booking)</option>
                    <option value="Video">Video (Meeting)</option>
                    <option value="FileText">FileText (Report)</option>
                  </select>
                </div>
              </div>

              {/* Title & Description inputs */}
              <div className="grid grid-cols-1 gap-3">
                <div className="space-y-1">
                  <label className="text-[9px] font-mono text-slate-500 block">Judul Langkah</label>
                  <input
                    type="text"
                    value={step.title}
                    onChange={(e) => handleStepChange(idx, 'title', e.target.value)}
                    className="w-full bg-[#0c101a] border border-border-hairline focus:border-slate-700 rounded-lg py-1.5 px-3 text-xs text-white focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] font-mono text-slate-500 block">Deskripsi Detail</label>
                  <textarea
                    rows={2}
                    value={step.description}
                    onChange={(e) => handleStepChange(idx, 'description', e.target.value)}
                    className="w-full bg-[#0c101a] border border-border-hairline focus:border-slate-700 rounded-lg py-1.5 px-3 text-xs text-white focus:outline-none resize-none"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Button */}
      <div className="bg-[#0c101a] border border-border-hairline p-5 rounded-2xl space-y-4">
        <h4 className="text-sm font-semibold text-white">Tombol Aksi (CTA) Bawah Langkah</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-mono text-slate-400">Label Tombol</label>
            <input
              type="text"
              value={ctaText}
              onChange={(e) => setCtaText(e.target.value)}
              className="w-full bg-bg-base border border-border-hairline focus:border-accent-cobalt/40 rounded-lg py-2.5 px-3 text-xs text-white focus:outline-none"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-mono text-slate-400">Link URL</label>
            <input
              type="text"
              value={ctaUrl}
              onChange={(e) => setCtaUrl(e.target.value)}
              className="w-full bg-bg-base border border-border-hairline focus:border-accent-cobalt/40 rounded-lg py-2.5 px-3 text-xs text-white focus:outline-none"
            />
          </div>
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
