'use client'

import { useState, useEffect, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { toast } from 'react-hot-toast'
import { User, KeyRound, Truck, ShieldCheck } from 'lucide-react'

function LoginContent() {
  const searchParams = useSearchParams()
  const defaultRole = searchParams.get('role') === 'courier' ? 'COURIER' : 'ADMIN'

  const [role, setRole] = useState<'ADMIN' | 'COURIER'>(defaultRole)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  useEffect(() => {
    if (searchParams.get('role') === 'courier') setRole('COURIER')
    else if (searchParams.get('role') === 'admin') setRole('ADMIN')
  }, [searchParams])

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const res = await fetch('/api/admin/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ username, password })
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || 'Giriş başarısız')
      }

      if (data.user.role !== role) {
        throw new Error(`Bu kullanıcı bir ${role === 'ADMIN' ? 'Yönetici' : 'Kurye'} değil.`)
      }

      toast.success('Giriş başarılı!')

      if (role === 'ADMIN') {
        router.push('/admin')
      } else {
        router.push('/kurye')
      }

    } catch (error: any) {
      toast.error(error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="w-full max-w-lg animate-fade-in relative z-10">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-[var(--bg-surface)] border border-[var(--border-color)] shadow-[var(--shadow-md)] mb-6">
          {role === 'ADMIN' ? (
            <ShieldCheck size={40} className="text-[var(--brand-primary)]" />
          ) : (
            <Truck size={40} className="text-[var(--brand-secondary)]" />
          )}
        </div>
        <h1 className="text-4xl font-bold text-[var(--text-primary)] mb-2 tracking-tight">Sistem Girişi</h1>
        <p className="text-[var(--text-secondary)] text-lg">Hoş geldiniz, devam etmek için giriş yapın</p>
      </div>

      <div className="glass-panel overflow-hidden rounded-[2.5rem] shadow-2xl border border-[var(--border-color)]/50 backdrop-blur-xl bg-[var(--bg-surface)]/80">
        <div className="flex justify-center bg-[var(--bg-color)]/50 p-3 gap-3 border-b border-[var(--border-color)]/30">
          <button
            type="button"
            onClick={() => setRole('ADMIN')}
            className={`w-1/2 py-3.5 flex flex-col items-center justify-center rounded-2xl transition-all duration-300 ${role === 'ADMIN'
              ? 'bg-[var(--bg-surface)] text-[var(--brand-primary)] shadow-md shadow-black/5 border border-[var(--border-color)]'
              : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface)]/50 hover:text-[var(--text-primary)] border border-transparent'
              }`}
          >
            <span className="font-bold text-[1.05rem] tracking-wide">Yönetici Girişi</span>
          </button>
          <button
            type="button"
            onClick={() => setRole('COURIER')}
            className={`w-1/2 py-3.5 flex flex-col items-center justify-center rounded-2xl transition-all duration-300 ${role === 'COURIER'
              ? 'bg-[var(--bg-surface)] text-[var(--brand-secondary)] shadow-md shadow-black/5 border border-[var(--border-color)]'
              : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface)]/50 hover:text-[var(--text-primary)] border border-transparent'
              }`}
          >
            <span className="font-bold text-[1.05rem] tracking-wide">Kurye Girişi</span>
          </button>
        </div>

        <form onSubmit={handleLogin} className="px-6 py-10 sm:px-8 sm:py-14 space-y-8">
          <div className="space-y-8">
            <div>
              <div className="flex items-center gap-3 mb-4 ml-2">
                <User size={20} className="text-[var(--text-secondary)]" />
                <label className="block text-sm font-bold text-[var(--text-secondary)] uppercase tracking-wider">
                  Kullanıcı Adı
                </label>
              </div>
              <div className="relative group">
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-8 pr-5 py-5 rounded-2xl border-2 border-[var(--border-color)] bg-[var(--bg-color)] text-[var(--text-primary)] font-bold text-lg focus:ring-4 focus:ring-[var(--brand-primary)]/10 focus:border-[var(--brand-primary)] outline-none transition-all placeholder-[var(--text-secondary)]/50 shadow-inner"
                  placeholder="Kullanıcı adınız"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center gap-3 mb-4 ml-2">
                <KeyRound size={20} className="text-[var(--text-secondary)]" />
                <label className="block text-sm font-bold text-[var(--text-secondary)] uppercase tracking-wider">
                  Şifre
                </label>
              </div>
              <div className="relative group">
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-8 pr-5 py-5 rounded-2xl border-2 border-[var(--border-color)] bg-[var(--bg-color)] text-[var(--text-primary)] font-bold text-lg focus:ring-4 focus:ring-[var(--brand-primary)]/10 focus:border-[var(--brand-primary)] outline-none transition-all placeholder-[var(--text-secondary)]/50 shadow-inner"
                  placeholder="••••••••"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full mt-12 py-5 rounded-2xl text-xl font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl active:translate-y-0 active:shadow-md flex items-center justify-center group relative overflow-hidden ${role === 'ADMIN'
              ? 'bg-gradient-to-r from-[var(--brand-primary)] to-red-600 shadow-lg shadow-red-500/30 hover:shadow-red-500/50'
              : 'bg-gradient-to-r from-[var(--brand-secondary)] to-amber-500 shadow-lg shadow-amber-500/30 hover:shadow-amber-500/50'
              }`}
          >
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"></div>
            <span className="relative flex items-center justify-center gap-3">
              {loading ? (
                <div className="w-7 h-7 border-4 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                'Güvenli Giriş Yap'
              )}
            </span>
          </button>
        </form>
      </div>
    </div>
  )
}

export default function StaffLogin() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--bg-color)] p-4 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-[var(--brand-primary)] opacity-10 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-[var(--brand-secondary)] opacity-10 blur-[120px] pointer-events-none"></div>

      <Suspense fallback={<div className="w-10 h-10 border-4 border-[var(--brand-primary)] border-t-transparent rounded-full animate-spin" />}>
        <LoginContent />
      </Suspense>
    </div>
  )
}
