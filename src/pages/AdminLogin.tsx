import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../hooks/useAuth'
import { Lock, Mail, Loader } from 'lucide-react'

export const AdminLogin: React.FC = () => {
  const navigate = useNavigate()
  const { isAuthenticated, loading: authLoading } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (isAuthenticated && !authLoading) {
      navigate('/admin')
    }
  }, [isAuthenticated, authLoading, navigate])

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password
      })

      if (signInError) throw signInError
      navigate('/admin')
    } catch (err: any) {
      console.error('Login error:', err)
      setError(err.message || 'Gagal login. Periksa kembali email dan password Anda.')
    } finally {
      setLoading(false)
    }
  }

  if (authLoading) {
    return (
      <div className="min-h-screen bg-bg-base flex items-center justify-center font-mono text-xs text-slate-400">
        <Loader className="h-5 w-5 animate-spin text-accent-cobalt mr-2" />
        <span>Memeriksa status autentikasi...</span>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-bg-base flex items-center justify-center p-6 terminal-grid relative">
      <div className="absolute w-80 h-80 rounded-full bg-accent-cobalt/5 blur-[80px] pointer-events-none" />

      <div className="w-full max-w-md bg-bg-surface border border-border-hairline rounded-2xl p-8 shadow-2xl relative z-10">
        {/* Header */}
        <div className="text-center space-y-2 mb-8">
          <span className="font-display font-extrabold text-2xl tracking-wider bg-gradient-to-r from-accent-amber to-accent-cobalt bg-clip-text text-transparent">
            STRIDE CMS
          </span>
          <p className="text-xs font-mono text-slate-400">
            Console panel admin landing page
          </p>
        </div>

        {/* Error message */}
        {error && (
          <div className="mb-6 p-4 bg-red-950/20 border border-red-500/30 rounded-xl text-xs font-mono text-red-400 text-left">
            Error: {error}
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleLogin} className="space-y-5 text-left">
          {/* Email */}
          <div className="space-y-1.5">
            <label className="text-xs font-mono text-slate-400 block">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@stride.id"
                className="w-full bg-[#0c101a] border border-border-hairline focus:border-accent-cobalt/40 rounded-xl py-3 pl-11 pr-4 text-sm text-white focus:outline-none transition duration-200"
              />
            </div>
          </div>

          {/* Password */}
          <div className="space-y-1.5">
            <label className="text-xs font-mono text-slate-400 block">Password</label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-[#0c101a] border border-border-hairline focus:border-accent-cobalt/40 rounded-xl py-3 pl-11 pr-4 text-sm text-white focus:outline-none transition duration-200"
              />
            </div>
          </div>

          {/* Submit button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 bg-accent-cobalt hover:bg-blue-600 disabled:bg-slate-800 text-white font-bold py-3.5 rounded-xl transition duration-200 shadow-lg shadow-blue-500/10 cursor-pointer"
          >
            {loading ? (
              <>
                <Loader className="h-4 w-4 animate-spin" />
                <span>Memproses...</span>
              </>
            ) : (
              <span>Masuk Ke Console</span>
            )}
          </button>
        </form>
      </div>
    </div>
  )
}
