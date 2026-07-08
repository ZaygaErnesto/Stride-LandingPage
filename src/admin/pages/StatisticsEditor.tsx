import React, { useState, useEffect } from 'react'
import { supabase } from '../../lib/supabase'
import { StatisticsContent, StatItem } from '../../types/landing'
import { Save, Loader } from 'lucide-react'

interface StatisticsEditorProps {
  onSaveSuccess: () => void
}

export const StatisticsEditor: React.FC<StatisticsEditorProps> = ({ onSaveSuccess }) => {
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  const [title, setTitle] = useState('')
  const [showTitle, setShowTitle] = useState(true)
  const [stats, setStats] = useState<StatItem[]>([])
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data, error: fetchError } = await supabase
          .from('landing_page_config')
          .select('*')
          .eq('section_key', 'statistics')
          .single()

        if (fetchError) throw fetchError

        if (data) {
          const content = data.content_json as StatisticsContent
          setTitle(content.title || '')
          setShowTitle(content.show_title !== false)
          setStats(content.stats || [])
          setIsVisible(data.is_visible)
        }
      } catch (err: any) {
        console.error('Error fetching statistics config:', err)
        setError(err.message || 'Gagal memuat konfigurasi statistik.')
      } finally {
        setLoading(false)
      }
    }
    fetchStats()
  }, [])

  const handleStatChange = (idx: number, key: keyof StatItem, value: string) => {
    const updated = [...stats]
    updated[idx] = { ...updated[idx], [key]: value }
    setStats(updated)
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setError(null)
    setSuccess(false)

    const updatedContent: StatisticsContent = {
      title,
      show_title: showTitle,
      stats
    }

    try {
      const { error: saveError } = await supabase
        .from('landing_page_config')
        .upsert({
          section_key: 'statistics',
          content_json: updatedContent,
          is_visible: isVisible,
          updated_at: new Date().toISOString()
        })

      if (saveError) throw saveError
      setSuccess(true)
      onSaveSuccess()
    } catch (err: any) {
      console.error('Save stats error:', err)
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
          Konfigurasi Statistik berhasil disimpan dan langsung live!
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
        <div className="flex items-center justify-between">
          <h4 className="text-sm font-semibold text-white">Judul Section</h4>
          <button
            type="button"
            onClick={() => setShowTitle(!showTitle)}
            className={`w-10 h-5 rounded-full transition relative ${
              showTitle ? 'bg-accent-cobalt' : 'bg-slate-800'
            }`}
          >
            <span
              className={`w-3.5 h-3.5 rounded-full bg-white absolute top-0.5 transition-all ${
                showTitle ? 'right-0.5' : 'left-0.5'
              }`}
            />
          </button>
        </div>

        {showTitle && (
          <div className="space-y-1.5">
            <label className="text-xs font-mono text-slate-400">Teks Judul</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-bg-base border border-border-hairline focus:border-accent-cobalt/40 rounded-lg py-2.5 px-3 text-xs text-white focus:outline-none"
            />
          </div>
        )}
      </div>

      {/* Numerical Stats Inputs */}
      <div className="bg-[#0c101a] border border-border-hairline p-5 rounded-2xl space-y-4">
        <h4 className="text-sm font-semibold text-white">Daftar Statistik (4 Item)</h4>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {stats.map((stat, idx) => (
            <div key={idx} className="bg-bg-base/30 p-4 border border-border-hairline rounded-xl space-y-2">
              <span className="font-mono text-[10px] font-bold text-accent-cobalt">Item #{idx + 1}</span>
              
              <div className="space-y-1.5">
                <label className="text-[10px] font-mono text-slate-500">Nilai (Value - e.g. 50+, 4.8★)</label>
                <input
                  type="text"
                  required
                  value={stat.value}
                  onChange={(e) => handleStatChange(idx, 'value', e.target.value)}
                  className="w-full bg-[#0c101a] border border-border-hairline focus:border-slate-700 rounded-lg py-1.5 px-3 text-xs text-white focus:outline-none font-mono"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-mono text-slate-500">Label (e.g. Mentor Aktif)</label>
                <input
                  type="text"
                  required
                  value={stat.label}
                  onChange={(e) => handleStatChange(idx, 'label', e.target.value)}
                  className="w-full bg-[#0c101a] border border-border-hairline focus:border-slate-700 rounded-lg py-1.5 px-3 text-xs text-white focus:outline-none"
                />
              </div>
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
