import React, { useState, useEffect, useCallback } from 'react'
import { supabase } from '../../lib/supabase'
import { TestimonialItem } from '../../types/landing'
import { ImageUploader } from '../components/ImageUploader'
import { Save, Loader, Plus, Trash, Edit2, ArrowUp, ArrowDown, Star, X } from 'lucide-react'

interface TestimonialsEditorProps {
  onSaveSuccess: () => void
}

export const TestimonialsEditor: React.FC<TestimonialsEditorProps> = ({ onSaveSuccess }) => {
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  const [title, setTitle] = useState('')
  const [sectionIsVisible, setSectionIsVisible] = useState(true)
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>([])
  
  // Modal / Form state for single testimonial
  const [editingItem, setEditingItem] = useState<Partial<TestimonialItem> | null>(null)
  const [modalOpen, setModalOpen] = useState(false)

  const fetchSectionConfig = useCallback(async () => {
    try {
      const { data, error: fetchError } = await supabase
        .from('landing_page_config')
        .select('*')
        .eq('section_key', 'testimonials_section')
        .single()

      if (fetchError) throw fetchError
      if (data) {
        setTitle(data.content_json.title || '')
        setSectionIsVisible(data.is_visible)
      }
    } catch (err: any) {
      console.error('Error fetching testimonials section config:', err)
    }
  }, [])

  const fetchTestimonials = useCallback(async () => {
    try {
      const { data, error: fetchError } = await supabase
        .from('testimonials')
        .select('*')
        .order('order_index', { ascending: true })

      if (fetchError) throw fetchError
      setTestimonials(data || [])
    } catch (err: any) {
      console.error('Error fetching testimonials:', err)
      setError(err.message || 'Gagal memuat list testimoni.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchSectionConfig()
    fetchTestimonials()
  }, [fetchSectionConfig, fetchTestimonials])

  const handleSaveSection = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setError(null)
    setSuccess(false)

    try {
      const { error: saveError } = await supabase
        .from('landing_page_config')
        .upsert({
          section_key: 'testimonials_section',
          content_json: { title },
          is_visible: sectionIsVisible,
          updated_at: new Date().toISOString()
        })

      if (saveError) throw saveError
      setSuccess(true)
      onSaveSuccess()
    } catch (err: any) {
      console.error('Save testimonials section error:', err)
      setError(err.message || 'Gagal menyimpan judul section.')
    } finally {
      setSaving(false)
    }
  }

  // Open modal for new testimonial
  const handleNewTestimonial = () => {
    setEditingItem({
      name: '',
      role_label: '',
      quote: '',
      avatar_url: '',
      rating: 5,
      skill_tag: '',
      is_visible: true,
      order_index: testimonials.length
    })
    setModalOpen(true)
  }

  // Open modal for editing
  const handleEditTestimonial = (item: TestimonialItem) => {
    setEditingItem(item)
    setModalOpen(true)
  }

  // Save single testimonial CRUD
  const handleSaveTestimonial = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingItem) return
    setSaving(true)
    setError(null)

    try {
      const { error: crudError } = await supabase
        .from('testimonials')
        .upsert({
          id: editingItem.id, // if undefined, Supabase inserts new row
          name: editingItem.name,
          role_label: editingItem.role_label,
          quote: editingItem.quote,
          avatar_url: editingItem.avatar_url,
          rating: editingItem.rating,
          skill_tag: editingItem.skill_tag,
          is_visible: editingItem.is_visible,
          order_index: editingItem.order_index ?? testimonials.length
        })

      if (crudError) throw crudError
      setModalOpen(false)
      setEditingItem(null)
      fetchTestimonials()
      onSaveSuccess()
    } catch (err: any) {
      console.error('Save testimonial CRUD error:', err)
      setError(err.message || 'Gagal menyimpan data testimoni.')
    } finally {
      setSaving(false)
    }
  }

  // Delete testimonial CRUD
  const handleDeleteTestimonial = async (id: string) => {
    if (!window.confirm('Apakah Anda yakin ingin menghapus testimoni ini?')) return
    setSaving(true)

    try {
      const { error: deleteError } = await supabase
        .from('testimonials')
        .delete()
        .eq('id', id)

      if (deleteError) throw deleteError
      fetchTestimonials()
      onSaveSuccess()
    } catch (err: any) {
      console.error('Delete testimonial error:', err)
      setError(err.message || 'Gagal menghapus testimoni.')
    } finally {
      setSaving(false)
    }
  }

  // Reordering index move up/down
  const handleMove = async (index: number, direction: 'up' | 'down') => {
    if (direction === 'up' && index === 0) return
    if (direction === 'down' && index === testimonials.length - 1) return

    setSaving(true)
    const targetIndex = direction === 'up' ? index - 1 : index + 1
    
    const currentItem = testimonials[index]
    const targetItem = testimonials[targetIndex]

    try {
      // Swap order index in Supabase
      const { error: err1 } = await supabase
        .from('testimonials')
        .update({ order_index: targetItem.order_index })
        .eq('id', currentItem.id)

      if (err1) throw err1

      const { error: err2 } = await supabase
        .from('testimonials')
        .update({ order_index: currentItem.order_index })
        .eq('id', targetItem.id)

      if (err2) throw err2

      fetchTestimonials()
      onSaveSuccess()
    } catch (err: any) {
      console.error('Reorder testimonial error:', err)
      setError(err.message || 'Gagal mengurutkan testimoni.')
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
    <div className="space-y-6 text-left max-w-2xl relative">
      {/* Alert status */}
      {error && (
        <div className="p-4 bg-red-950/20 border border-red-500/30 rounded-xl text-xs font-mono text-red-400">
          Error: {error}
        </div>
      )}
      {success && (
        <div className="p-4 bg-green-950/20 border border-green-500/30 rounded-xl text-xs font-mono text-green-400">
          Konfigurasi Section Testimoni berhasil disimpan!
        </div>
      )}

      {/* Section Header Title Form */}
      <form onSubmit={handleSaveSection} className="bg-[#0c101a] border border-border-hairline p-5 rounded-2xl space-y-4">
        <div className="flex items-center justify-between">
          <h4 className="text-sm font-semibold text-white">Judul Section & Tampilan</h4>
          <button
            type="button"
            onClick={() => setSectionIsVisible(!sectionIsVisible)}
            className={`w-11 h-6 rounded-full transition relative ${
              sectionIsVisible ? 'bg-accent-cobalt' : 'bg-slate-800'
            }`}
          >
            <span
              className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-all ${
                sectionIsVisible ? 'right-1' : 'left-1'
              }`}
            />
          </button>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-mono text-slate-400">Judul Section</label>
          <div className="flex gap-3">
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="flex-grow bg-bg-base border border-border-hairline focus:border-accent-cobalt/40 rounded-lg py-2.5 px-3 text-xs text-white focus:outline-none"
            />
            <button
              type="submit"
              disabled={saving}
              className="flex items-center justify-center gap-1.5 bg-accent-cobalt hover:bg-blue-600 disabled:bg-slate-850 px-4 py-2.5 rounded-lg text-xs font-bold text-white transition cursor-pointer"
            >
              <Save className="h-4 w-4" /> Simpan Judul
            </button>
          </div>
        </div>
      </form>

      {/* Testimonials List */}
      <div className="bg-[#0c101a] border border-border-hairline p-5 rounded-2xl space-y-4">
        <div className="flex items-center justify-between border-b border-border-hairline/65 pb-3">
          <div className="space-y-0.5">
            <h4 className="text-sm font-semibold text-white">Daftar Feedback Pengguna</h4>
            <p className="text-[10px] font-mono text-slate-500">Akan tampil di slide carousel landing page</p>
          </div>
          <button
            type="button"
            onClick={handleNewTestimonial}
            className="flex items-center gap-1 text-[10px] font-mono text-accent-cobalt hover:text-blue-400 border border-accent-cobalt/20 hover:border-accent-cobalt/55 px-2.5 py-1.5 rounded transition bg-accent-cobalt/5 cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" /> Tambah Testimoni
          </button>
        </div>

        {/* List of items */}
        {testimonials.length === 0 ? (
          <div className="text-center py-6 text-xs font-mono text-slate-500">
            Belum ada testimoni. Klik tombol di atas untuk menambahkan.
          </div>
        ) : (
          <div className="space-y-3">
            {testimonials.map((item, idx) => (
              <div key={item.id} className="flex items-center justify-between bg-bg-base/40 border border-border-hairline p-3 rounded-xl gap-4">
                {/* Meta details */}
                <div className="flex items-center space-x-3 text-left">
                  {/* Rating/Avatar preview */}
                  <div className="w-8 h-8 rounded-full bg-slate-800 border border-border-hairline flex items-center justify-center font-bold text-slate-400 text-[10px] overflow-hidden flex-shrink-0">
                    {item.avatar_url ? (
                      <img src={item.avatar_url} alt="Avatar" className="w-full h-full object-cover" />
                    ) : (
                      item.name[0]
                    )}
                  </div>
                  <div>
                    <span className="font-display font-semibold text-xs text-white block">{item.name}</span>
                    <span className="text-[10px] text-slate-500 block font-mono">{item.role_label}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center space-x-2">
                  {/* Reorder Arrows */}
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => handleMove(idx, 'up')}
                    className="p-1.5 border border-border-hairline hover:border-slate-600 disabled:border-transparent text-slate-400 disabled:text-slate-800 rounded transition"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === testimonials.length - 1}
                    onClick={() => handleMove(idx, 'down')}
                    className="p-1.5 border border-border-hairline hover:border-slate-600 disabled:border-transparent text-slate-400 disabled:text-slate-800 rounded transition"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                  
                  {/* Edit/Delete */}
                  <button
                    type="button"
                    onClick={() => handleEditTestimonial(item)}
                    className="p-1.5 border border-border-hairline hover:border-accent-cobalt text-accent-cobalt rounded transition cursor-pointer"
                  >
                    <Edit2 className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteTestimonial(item.id)}
                    className="p-1.5 border border-red-500/20 hover:border-red-500 text-red-400 rounded transition cursor-pointer"
                  >
                    <Trash className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* CRUD Form Modal overlay */}
      {modalOpen && editingItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-bg-base/80 backdrop-blur-sm">
          <div className="w-full max-w-lg bg-bg-surface border border-border-hairline rounded-2xl p-6 shadow-2xl relative space-y-5">
            <button
              onClick={() => { setModalOpen(false); setEditingItem(null); }}
              className="absolute top-4 right-4 text-slate-500 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            <h3 className="font-display font-bold text-base text-white text-left">
              {editingItem.id ? 'Edit Testimoni' : 'Tambah Testimoni Baru'}
            </h3>

            <form onSubmit={handleSaveTestimonial} className="space-y-4 text-left">
              {/* Avatar */}
              <ImageUploader
                label="Foto Avatar User"
                currentImageUrl={editingItem.avatar_url}
                onUploadSuccess={(url) => setEditingItem({ ...editingItem, avatar_url: url })}
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Name */}
                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-slate-400 block">Nama Lengkap</label>
                  <input
                    type="text"
                    required
                    value={editingItem.name || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, name: e.target.value })}
                    className="w-full bg-[#0c101a] border border-border-hairline focus:border-slate-700 rounded-lg py-2 px-3 text-xs text-white focus:outline-none"
                  />
                </div>
                {/* Role */}
                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-slate-400 block">Role / Status Pengguna</label>
                  <input
                    type="text"
                    required
                    value={editingItem.role_label || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, role_label: e.target.value })}
                    placeholder="Mahasiswa / Dev"
                    className="w-full bg-[#0c101a] border border-border-hairline focus:border-slate-700 rounded-lg py-2 px-3 text-xs text-white focus:outline-none"
                  />
                </div>
              </div>

              {/* Quote */}
              <div className="space-y-1.5">
                <label className="text-xs font-mono text-slate-400 block">Kutipan Testimonial</label>
                <textarea
                  required
                  rows={3}
                  value={editingItem.quote || ''}
                  onChange={(e) => setEditingItem({ ...editingItem, quote: e.target.value })}
                  className="w-full bg-[#0c101a] border border-border-hairline focus:border-slate-700 rounded-lg py-2 px-3 text-xs text-white focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Skill tag */}
                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-slate-400 block">Tag Skill (Satu Kata)</label>
                  <input
                    type="text"
                    value={editingItem.skill_tag || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, skill_tag: e.target.value })}
                    placeholder="Docker"
                    className="w-full bg-[#0c101a] border border-border-hairline focus:border-slate-700 rounded-lg py-2 px-3 text-xs text-white focus:outline-none font-mono"
                  />
                </div>

                {/* Rating */}
                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-slate-400 block">Rating Bintang</label>
                  <select
                    value={editingItem.rating || 5}
                    onChange={(e) => setEditingItem({ ...editingItem, rating: parseInt(e.target.value) || 5 })}
                    className="w-full bg-[#0c101a] border border-border-hairline focus:border-slate-700 rounded-lg py-2 px-3 text-xs text-white focus:outline-none font-mono"
                  >
                    {[5, 4, 3, 2, 1].map((r) => (
                      <option key={r} value={r}>
                        {r} Bintang {'★'.repeat(r)}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Visibility toggle inside form */}
              <div className="flex items-center space-x-2 pt-2">
                <input
                  type="checkbox"
                  id="testimonial-visible"
                  checked={editingItem.is_visible !== false}
                  onChange={(e) => setEditingItem({ ...editingItem, is_visible: e.target.checked })}
                  className="rounded border-slate-700 bg-[#0c101a] text-accent-cobalt focus:ring-accent-cobalt"
                />
                <label htmlFor="testimonial-visible" className="text-xs font-mono text-slate-300 cursor-pointer">
                  Tampilkan testimoni ini di landing page
                </label>
              </div>

              {/* Submit */}
              <div className="flex justify-end gap-3 pt-4 border-t border-border-hairline/60">
                <button
                  type="button"
                  onClick={() => { setModalOpen(false); setEditingItem(null); }}
                  className="px-4 py-2 border border-border-hairline text-xs font-semibold text-slate-300 hover:text-white rounded-lg hover:bg-slate-800 transition"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="flex items-center gap-1 bg-accent-cobalt hover:bg-blue-600 disabled:bg-slate-850 text-xs font-bold text-white px-4 py-2 rounded-lg transition"
                >
                  <Save className="h-3.5 w-3.5" /> Simpan Data
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
