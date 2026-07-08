import React, { useState, useEffect } from 'react'
import { supabase } from '../../lib/supabase'
import { PainPointsContent, PainPointCard } from '../../types/landing'
import { Save, Loader, Plus, Trash } from 'lucide-react'

interface PainPointsEditorProps {
  onSaveSuccess: () => void
}

export const PainPointsEditor: React.FC<PainPointsEditorProps> = ({ onSaveSuccess }) => {
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  const [title, setTitle] = useState('')
  const [transitionCopy, setTransitionCopy] = useState('')
  const [cards, setCards] = useState<PainPointCard[]>([])
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const fetchPainPoints = async () => {
      try {
        const { data, error: fetchError } = await supabase
          .from('landing_page_config')
          .select('*')
          .eq('section_key', 'pain_points')
          .single()

        if (fetchError) throw fetchError

        if (data) {
          const content = data.content_json as PainPointsContent
          setTitle(content.title || '')
          setTransitionCopy(content.transition_copy || '')
          setCards(content.cards || [])
          setIsVisible(data.is_visible)
        }
      } catch (err: any) {
        console.error('Error fetching pain points config:', err)
        setError(err.message || 'Gagal memuat konfigurasi pain points.')
      } finally {
        setLoading(false)
      }
    }
    fetchPainPoints()
  }, [])

  const handleAddCard = () => {
    if (cards.length >= 6) {
      setError('Maksimal 6 kartu kendala diperbolehkan.')
      return
    }
    setCards([...cards, { icon: '❓', title: 'Kendala Baru', description: 'Deskripsikan kendala yang dialami calon pengguna di sini.' }])
  }

  const handleRemoveCard = (idx: number) => {
    if (cards.length <= 2) {
      setError('Minimal 2 kartu kendala harus ditampilkan.')
      return
    }
    setCards(cards.filter((_, i) => i !== idx))
  }

  const handleCardChange = (idx: number, key: keyof PainPointCard, value: string) => {
    const updated = [...cards]
    updated[idx] = { ...updated[idx], [key]: value }
    setCards(updated)
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setError(null)
    setSuccess(false)

    if (cards.length < 2 || cards.length > 6) {
      setError('Jumlah kartu kendala harus di antara 2 sampai 6.')
      setSaving(false)
      return
    }

    const updatedContent: PainPointsContent = {
      title,
      transition_copy: transitionCopy,
      cards
    }

    try {
      const { error: saveError } = await supabase
        .from('landing_page_config')
        .upsert({
          section_key: 'pain_points',
          content_json: updatedContent,
          is_visible: isVisible,
          updated_at: new Date().toISOString()
        })

      if (saveError) throw saveError
      setSuccess(true)
      onSaveSuccess()
    } catch (err: any) {
      console.error('Save pain points error:', err)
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
          Konfigurasi Pain Points berhasil disimpan dan langsung live!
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

      {/* Main Content */}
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

        <div className="space-y-1.5">
          <label className="text-xs font-mono text-slate-400">Deskripsi Transisi (Bawah Kartu)</label>
          <textarea
            rows={3}
            value={transitionCopy}
            onChange={(e) => setTransitionCopy(e.target.value)}
            className="w-full bg-bg-base border border-border-hairline focus:border-accent-cobalt/40 rounded-lg py-2.5 px-3 text-xs text-white focus:outline-none"
          />
        </div>
      </div>

      {/* Cards List */}
      <div className="bg-[#0c101a] border border-border-hairline p-5 rounded-2xl space-y-4">
        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <h4 className="text-sm font-semibold text-white">Kartu Kendala (Pain Point Cards)</h4>
            <p className="text-[10px] font-mono text-slate-500">Mulai dari 2 sampai 6 kartu</p>
          </div>
          <button
            type="button"
            onClick={handleAddCard}
            disabled={cards.length >= 6}
            className="flex items-center gap-1 text-[10px] font-mono text-accent-cobalt hover:text-blue-400 disabled:text-slate-700 border border-accent-cobalt/20 hover:border-accent-cobalt/50 disabled:border-slate-800 px-2 py-1 rounded transition bg-accent-cobalt/5 cursor-pointer"
          >
            <Plus className="h-3 w-3" /> Tambah Kartu
          </button>
        </div>

        <div className="space-y-4">
          {cards.map((card, idx) => (
            <div key={idx} className="flex gap-4 bg-bg-base/50 p-4 border border-border-hairline rounded-xl items-start">
              {/* Icon selection */}
              <div className="space-y-1 w-16 flex-shrink-0">
                <label className="text-[9px] font-mono text-slate-500 block">Ikon/Emoji</label>
                <input
                  type="text"
                  maxLength={2}
                  value={card.icon}
                  onChange={(e) => handleCardChange(idx, 'icon', e.target.value)}
                  className="w-full text-center bg-[#0c101a] border border-border-hairline focus:border-slate-750 rounded-lg py-2 text-base text-white focus:outline-none"
                />
              </div>

              {/* Title & description */}
              <div className="flex-grow space-y-3">
                <div className="space-y-1">
                  <label className="text-[9px] font-mono text-slate-500 block">Judul Kendala</label>
                  <input
                    type="text"
                    value={card.title}
                    onChange={(e) => handleCardChange(idx, 'title', e.target.value)}
                    className="w-full bg-[#0c101a] border border-border-hairline focus:border-slate-700 rounded-lg py-1.5 px-3 text-xs text-white focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] font-mono text-slate-500 block">Deskripsi Detail</label>
                  <textarea
                    rows={2}
                    value={card.description}
                    onChange={(e) => handleCardChange(idx, 'description', e.target.value)}
                    className="w-full bg-[#0c101a] border border-border-hairline focus:border-slate-700 rounded-lg py-1.5 px-3 text-xs text-white focus:outline-none resize-none"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleRemoveCard(idx)}
                disabled={cards.length <= 2}
                className="p-2 border border-red-500/20 hover:border-red-500 disabled:border-slate-800 text-red-400 disabled:text-slate-700 hover:bg-red-500/5 rounded-lg transition h-10 w-10 flex items-center justify-center cursor-pointer mt-5"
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
