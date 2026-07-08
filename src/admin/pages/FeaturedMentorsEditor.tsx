import React, { useState, useEffect } from 'react'
import { supabase } from '../../lib/supabase'
import { FeaturedMentorsContent, FeaturedMentor } from '../../types/landing'
import { ImageUploader } from '../components/ImageUploader'
import { Save, Loader, Plus, Trash, Star } from 'lucide-react'

interface FeaturedMentorsEditorProps {
  onSaveSuccess: () => void
}

export const FeaturedMentorsEditor: React.FC<FeaturedMentorsEditorProps> = ({ onSaveSuccess }) => {
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  const [title, setTitle] = useState('')
  const [subtitle, setSubtitle] = useState('')
  const [ctaAllText, setCtaAllText] = useState('')
  const [ctaAllUrl, setCtaAllUrl] = useState('')
  const [mentors, setMentors] = useState<FeaturedMentor[]>([])
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const fetchFeaturedMentors = async () => {
      try {
        const { data, error: fetchError } = await supabase
          .from('landing_page_config')
          .select('*')
          .eq('section_key', 'featured_mentors')
          .single()

        if (fetchError) throw fetchError

        if (data) {
          const content = data.content_json as FeaturedMentorsContent
          setTitle(content.title || '')
          setSubtitle(content.subtitle || '')
          setCtaAllText(content.cta_all_text || '')
          setCtaAllUrl(content.cta_all_url || '')
          setMentors(content.mentors || [])
          setIsVisible(data.is_visible)
        }
      } catch (err: any) {
        console.error('Error fetching mentors config:', err)
        setError(err.message || 'Gagal memuat konfigurasi mentor.')
      } finally {
        setLoading(false)
      }
    }
    fetchFeaturedMentors()
  }, [])

  const handleAddMentor = () => {
    if (mentors.length >= 6) {
      setError('Maksimal 6 mentor pilihan diperbolehkan.')
      return
    }
    setMentors([
      ...mentors,
      {
        name: 'Nama Mentor Baru',
        avatar_url: '',
        role_label: 'Senior Engineer',
        bio: 'Tulis bio singkat mentor di sini.',
        skills: ['React', 'TypeScript'],
        rating: 5,
        price: 'Rp 80.000/sesi'
      }
    ])
  }

  const handleRemoveMentor = (idx: number) => {
    setMentors(mentors.filter((_, i) => i !== idx))
  }

  const handleMentorChange = (idx: number, key: keyof FeaturedMentor, value: any) => {
    const updated = [...mentors]
    updated[idx] = { ...updated[idx], [key]: value }
    setMentors(updated)
  }

  const handleSkillsChange = (idx: number, skillsString: string) => {
    const skillsArray = skillsString.split(',').map((s) => s.trim()).filter(Boolean)
    handleMentorChange(idx, 'skills', skillsArray)
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setError(null)
    setSuccess(false)

    const updatedContent: FeaturedMentorsContent = {
      title,
      subtitle,
      cta_all_text: ctaAllText,
      cta_all_url: ctaAllUrl,
      mentors
    }

    try {
      const { error: saveError } = await supabase
        .from('landing_page_config')
        .upsert({
          section_key: 'featured_mentors',
          content_json: updatedContent,
          is_visible: isVisible,
          updated_at: new Date().toISOString()
        })

      if (saveError) throw saveError
      setSuccess(true)
      onSaveSuccess()
    } catch (err: any) {
      console.error('Save mentors config error:', err)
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
          Konfigurasi Mentor Pilihan berhasil disimpan dan langsung live!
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

      {/* Title & Subtitle */}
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
          <label className="text-xs font-mono text-slate-400">Subtitle (Deskripsi di Bawah Judul)</label>
          <input
            type="text"
            value={subtitle}
            onChange={(e) => setSubtitle(e.target.value)}
            className="w-full bg-bg-base border border-border-hairline focus:border-accent-cobalt/40 rounded-lg py-2.5 px-3 text-xs text-white focus:outline-none"
          />
        </div>
      </div>

      {/* Mentors List */}
      <div className="bg-[#0c101a] border border-border-hairline p-5 rounded-2xl space-y-4">
        <div className="flex items-center justify-between border-b border-border-hairline/65 pb-3">
          <h4 className="text-sm font-semibold text-white">Featured Mentors List</h4>
          <button
            type="button"
            onClick={handleAddMentor}
            disabled={mentors.length >= 6}
            className="flex items-center gap-1 text-[10px] font-mono text-accent-cobalt hover:text-blue-400 disabled:text-slate-700 border border-accent-cobalt/20 hover:border-accent-cobalt/55 disabled:border-slate-800 px-2 py-1 rounded transition bg-accent-cobalt/5 cursor-pointer"
          >
            <Plus className="h-3 w-3" /> Tambah Mentor
          </button>
        </div>

        <div className="space-y-6">
          {mentors.map((mentor, idx) => (
            <div key={idx} className="bg-bg-base/50 p-4 border border-border-hairline rounded-xl space-y-4 relative">
              <button
                type="button"
                onClick={() => handleRemoveMentor(idx)}
                className="absolute top-4 right-4 p-2 border border-red-500/20 hover:border-red-500 text-red-400 hover:bg-red-500/5 rounded-lg transition h-8 w-8 flex items-center justify-center cursor-pointer"
              >
                <Trash className="h-3.5 w-3.5" />
              </button>

              <div className="font-mono text-[10px] font-bold text-accent-amber">Card Mentor #{idx + 1}</div>

              {/* Avatar Uploader */}
              <ImageUploader
                label="Foto Profil Mentor"
                currentImageUrl={mentor.avatar_url}
                onUploadSuccess={(url) => handleMentorChange(idx, 'avatar_url', url)}
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-slate-400">Nama Mentor</label>
                  <input
                    type="text"
                    required
                    value={mentor.name}
                    onChange={(e) => handleMentorChange(idx, 'name', e.target.value)}
                    className="w-full bg-[#0c101a] border border-border-hairline focus:border-slate-700 rounded-lg py-2 px-3 text-xs text-white focus:outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-slate-400">Jabatan / Role Label</label>
                  <input
                    type="text"
                    required
                    value={mentor.role_label}
                    onChange={(e) => handleMentorChange(idx, 'role_label', e.target.value)}
                    className="w-full bg-[#0c101a] border border-border-hairline focus:border-slate-700 rounded-lg py-2 px-3 text-xs text-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-mono text-slate-400">Bio Singkat</label>
                <textarea
                  required
                  rows={2}
                  value={mentor.bio}
                  onChange={(e) => handleMentorChange(idx, 'bio', e.target.value)}
                  className="w-full bg-[#0c101a] border border-border-hairline focus:border-slate-700 rounded-lg py-2 px-3 text-xs text-white focus:outline-none resize-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1.5 sm:col-span-2">
                  <label className="text-xs font-mono text-slate-400">Skills / Keahlian (pisahkan dengan koma)</label>
                  <input
                    type="text"
                    required
                    value={mentor.skills.join(', ')}
                    onChange={(e) => handleSkillsChange(idx, e.target.value)}
                    className="w-full bg-[#0c101a] border border-border-hairline focus:border-slate-700 rounded-lg py-2 px-3 text-xs text-white focus:outline-none font-mono"
                    placeholder="React, Next.js, Node.js"
                  />
                </div>
                
                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-slate-400">Rating Bintang</label>
                  <div className="relative">
                    <input
                      type="number"
                      step="0.1"
                      min="1"
                      max="5"
                      required
                      value={mentor.rating}
                      onChange={(e) => handleMentorChange(idx, 'rating', parseFloat(e.target.value) || 5)}
                      className="w-full bg-[#0c101a] border border-border-hairline focus:border-slate-700 rounded-lg py-2 pl-3 pr-8 text-xs text-white focus:outline-none font-mono"
                    />
                    <Star className="absolute right-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-amber-500 fill-current" />
                  </div>
                </div>
              </div>

              <div className="space-y-1.5 max-w-xs">
                <label className="text-xs font-mono text-slate-400">Harga Mulai Dari</label>
                <input
                  type="text"
                  required
                  value={mentor.price}
                  onChange={(e) => handleMentorChange(idx, 'price', e.target.value)}
                  className="w-full bg-[#0c101a] border border-border-hairline focus:border-slate-700 rounded-lg py-2 px-3 text-xs text-white focus:outline-none font-mono"
                  placeholder="Rp 75.000/sesi"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Load More Link */}
      <div className="bg-[#0c101a] border border-border-hairline p-5 rounded-2xl space-y-4">
        <h4 className="text-sm font-semibold text-white">Link CTA Bawah List</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-mono text-slate-400">Label Link</label>
            <input
              type="text"
              value={ctaAllText}
              onChange={(e) => setCtaAllText(e.target.value)}
              className="w-full bg-bg-base border border-border-hairline focus:border-accent-cobalt/40 rounded-lg py-2.5 px-3 text-xs text-white focus:outline-none"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-mono text-slate-400">Link URL</label>
            <input
              type="text"
              value={ctaAllUrl}
              onChange={(e) => setCtaAllUrl(e.target.value)}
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
