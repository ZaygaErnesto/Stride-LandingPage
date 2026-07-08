import React, { useState, useEffect } from 'react'
import { supabase } from '../../lib/supabase'
import { SkillCategoriesContent, CategoryItem } from '../../types/landing'
import { Save, Loader, Plus, Trash } from 'lucide-react'

interface SkillCategoriesEditorProps {
  onSaveSuccess: () => void
}

export const SkillCategoriesEditor: React.FC<SkillCategoriesEditorProps> = ({ onSaveSuccess }) => {
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  const [title, setTitle] = useState('')
  const [ctaText, setCtaText] = useState('')
  const [ctaUrl, setCtaUrl] = useState('')
  const [categories, setCategories] = useState<CategoryItem[]>([])
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const { data, error: fetchError } = await supabase
          .from('landing_page_config')
          .select('*')
          .eq('section_key', 'skill_categories')
          .single()

        if (fetchError) throw fetchError

        if (data) {
          const content = data.content_json as SkillCategoriesContent
          setTitle(content.title || '')
          setCtaText(content.cta_text || '')
          setCtaUrl(content.cta_url || '')
          setCategories(content.categories || [])
          setIsVisible(data.is_visible)
        }
      } catch (err: any) {
        console.error('Error fetching categories config:', err)
        setError(err.message || 'Gagal memuat konfigurasi kategori.')
      } finally {
        setLoading(false)
      }
    }
    fetchCategories()
  }, [])

  const handleAddCategory = () => {
    setCategories([...categories, { label: 'Kategori Baru', url: '#' }])
  }

  const handleRemoveCategory = (idx: number) => {
    setCategories(categories.filter((_, i) => i !== idx))
  }

  const handleCategoryChange = (idx: number, key: keyof CategoryItem, value: string) => {
    const updated = [...categories]
    updated[idx] = { ...updated[idx], [key]: value }
    setCategories(updated)
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setError(null)
    setSuccess(false)

    const updatedContent: SkillCategoriesContent = {
      title,
      cta_text: ctaText,
      cta_url: ctaUrl,
      categories
    }

    try {
      const { error: saveError } = await supabase
        .from('landing_page_config')
        .upsert({
          section_key: 'skill_categories',
          content_json: updatedContent,
          is_visible: isVisible,
          updated_at: new Date().toISOString()
        })

      if (saveError) throw saveError
      setSuccess(true)
      onSaveSuccess()
    } catch (err: any) {
      console.error('Save categories error:', err)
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
          Konfigurasi Kategori Skill berhasil disimpan dan langsung live!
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

      {/* Title */}
      <div className="bg-[#0c101a] border border-border-hairline p-5 rounded-2xl space-y-4">
        <h4 className="text-sm font-semibold text-white">Judul Utama</h4>
        <div className="space-y-1.5">
          <label className="text-xs font-mono text-slate-400">Judul Section Kategori</label>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full bg-bg-base border border-border-hairline focus:border-accent-cobalt/40 rounded-lg py-2.5 px-3 text-xs text-white focus:outline-none"
          />
        </div>
      </div>

      {/* Skill Chips List */}
      <div className="bg-[#0c101a] border border-border-hairline p-5 rounded-2xl space-y-4">
        <div className="flex items-center justify-between border-b border-border-hairline/65 pb-3">
          <div className="space-y-0.5">
            <h4 className="text-sm font-semibold text-white">Daftar Chips Kategori</h4>
            <p className="text-[10px] font-mono text-slate-500">Tampil sebagai tag pencarian</p>
          </div>
          <button
            type="button"
            onClick={handleAddCategory}
            className="flex items-center gap-1 text-[10px] font-mono text-accent-cobalt hover:text-blue-400 border border-accent-cobalt/20 hover:border-accent-cobalt/55 px-2 py-1 rounded transition bg-accent-cobalt/5 cursor-pointer"
          >
            <Plus className="h-3 w-3" /> Tambah Chip
          </button>
        </div>

        <div className="space-y-3">
          {categories.map((category, idx) => (
            <div key={idx} className="flex items-center gap-3 bg-bg-base/50 p-3 border border-border-hairline rounded-xl">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 flex-grow">
                <div className="space-y-1">
                  <label className="text-[9px] font-mono text-slate-500">Nama Tag/Skill</label>
                  <input
                    type="text"
                    required
                    value={category.label}
                    onChange={(e) => handleCategoryChange(idx, 'label', e.target.value)}
                    className="w-full bg-[#0c101a] border border-border-hairline focus:border-slate-700 rounded-lg py-1.5 px-3 text-xs text-white focus:outline-none font-mono"
                    placeholder="React"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] font-mono text-slate-500">Link Filter/Search URL</label>
                  <input
                    type="text"
                    required
                    value={category.url}
                    onChange={(e) => handleCategoryChange(idx, 'url', e.target.value)}
                    className="w-full bg-[#0c101a] border border-border-hairline focus:border-slate-700 rounded-lg py-1.5 px-3 text-xs text-white focus:outline-none"
                    placeholder="#"
                  />
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleRemoveCategory(idx)}
                className="self-end p-2 border border-red-500/20 hover:border-red-500 text-red-400 hover:bg-red-500/5 rounded-lg transition h-10 w-10 flex items-center justify-center cursor-pointer"
              >
                <Trash className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Main Link CTA Bawah */}
      <div className="bg-[#0c101a] border border-border-hairline p-5 rounded-2xl space-y-4">
        <h4 className="text-sm font-semibold text-white">Tombol Link Bawah List</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-mono text-slate-400">Label Link</label>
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
