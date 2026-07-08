import React, { useState } from 'react'
import { supabase } from '../../lib/supabase'
import { Upload, Loader, CheckCircle, AlertTriangle } from 'lucide-react'

interface ImageUploaderProps {
  onUploadSuccess: (url: string) => void
  currentImageUrl?: string
  label?: string
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({
  onUploadSuccess,
  currentImageUrl = '',
  label = 'Upload Gambar'
}) => {
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    try {
      setError(null)
      setSuccess(false)
      const files = e.target.files

      if (!files || files.length === 0) {
        return
      }

      setUploading(true)
      const file = files[0]
      
      // Make unique file path
      const fileExt = file.name.split('.').pop()
      const fileName = `${Math.random().toString(36).substring(2)}-${Date.now()}.${fileExt}`
      const filePath = `images/${fileName}`

      // Upload file to bucket 'landing-assets'
      const { error: uploadError } = await supabase.storage
        .from('landing-assets')
        .upload(filePath, file)

      if (uploadError) throw uploadError

      // Get public URL
      const { data: { publicUrl } } = supabase.storage
        .from('landing-assets')
        .getPublicUrl(filePath)

      onUploadSuccess(publicUrl)
      setSuccess(true)
    } catch (err: any) {
      console.error('File upload error:', err)
      setError(err.message || 'Gagal mengunggah file.')
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="space-y-2 text-left">
      <label className="text-xs font-mono text-slate-400 block">{label}</label>
      
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 bg-[#0c101a] border border-border-hairline p-4 rounded-xl">
        {/* Preview image */}
        <div className="w-16 h-16 rounded-lg bg-slate-800 border border-border-hairline flex items-center justify-center overflow-hidden flex-shrink-0">
          {currentImageUrl ? (
            <img src={currentImageUrl} alt="Preview" className="w-full h-full object-cover" />
          ) : (
            <span className="text-[10px] text-slate-500 font-mono">No Image</span>
          )}
        </div>

        {/* Action input */}
        <div className="flex-grow space-y-1">
          <div className="relative">
            <input
              type="file"
              accept="image/*"
              disabled={uploading}
              onChange={handleUpload}
              className="hidden"
              id="file-upload"
            />
            <label
              htmlFor="file-upload"
              className={`inline-flex items-center gap-2 px-4 py-2 border border-border-hairline rounded-lg text-xs font-mono text-slate-300 hover:text-white hover:border-slate-500 cursor-pointer transition ${
                uploading ? 'pointer-events-none opacity-55' : ''
              }`}
            >
              {uploading ? (
                <Loader className="h-4.5 w-4.5 animate-spin text-accent-cobalt" />
              ) : (
                <Upload className="h-4.5 w-4.5 text-slate-400" />
              )}
              <span>{uploading ? 'Mengunggah...' : 'Pilih File Gambar'}</span>
            </label>
          </div>
          
          {/* Status Message */}
          {error && (
            <span className="text-[10px] text-red-400 font-mono flex items-center gap-1">
              <AlertTriangle className="h-3 w-3" /> {error}
            </span>
          )}
          {success && (
            <span className="text-[10px] text-green-400 font-mono flex items-center gap-1">
              <CheckCircle className="h-3 w-3" /> Berhasil diunggah!
            </span>
          )}
        </div>
      </div>
    </div>
  )
}
