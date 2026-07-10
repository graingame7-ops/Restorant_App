'use client'

import { useState, useEffect } from 'react'
import { Users, UserPlus, Trash2, ShieldCheck } from 'lucide-react'

type Courier = {
  id: string
  username: string
  name: string
  role: string
  createdAt: string
}

export default function CouriersPage() {
  const [couriers, setCouriers] = useState<Courier[]>([])
  const [loading, setLoading] = useState(true)
  const [formData, setFormData] = useState({ username: '', password: '', name: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchCouriers()
  }, [])

  const fetchCouriers = async () => {
    try {
      const res = await fetch('/api/admin/couriers')
      const data = await res.json()
      setCouriers(data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError('')
    
    try {
      const res = await fetch('/api/admin/couriers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })
      
      const data = await res.json()
      
      if (!res.ok) {
        throw new Error(data.error || 'Kurye eklenemedi')
      }
      
      setFormData({ username: '', password: '', name: '' })
      fetchCouriers()
    } catch (err: any) {
      setError(err.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Bu kuryeyi silmek istediğinize emin misiniz?')) return
    
    try {
      const res = await fetch(`/api/admin/couriers?id=${id}`, {
        method: 'DELETE'
      })
      
      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error || 'Kurye silinemedi')
      }
      
      fetchCouriers()
    } catch (err: any) {
      alert(err.message)
    }
  }

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-[var(--text-primary)]">Kurye Yönetimi</h1>
        <p className="text-[var(--text-secondary)] mt-2">Sistemdeki kuryeleri yönetin ve yeni kurye ekleyin.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <div className="glass-panel p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-500">
                <UserPlus size={20} />
              </div>
              <h2 className="text-xl font-bold text-[var(--text-primary)]">Yeni Kurye</h2>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-500 text-sm">
                  {error}
                </div>
              )}
              
              <div>
                <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1">Ad Soyad</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-[var(--bg-color)] border border-[var(--border-color)] rounded-xl px-4 py-2.5 text-[var(--text-primary)] focus:ring-2 focus:ring-[var(--brand-primary)] focus:border-transparent outline-none transition-all"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1">Kullanıcı Adı</label>
                <input
                  type="text"
                  value={formData.username}
                  onChange={e => setFormData({...formData, username: e.target.value})}
                  className="w-full bg-[var(--bg-color)] border border-[var(--border-color)] rounded-xl px-4 py-2.5 text-[var(--text-primary)] focus:ring-2 focus:ring-[var(--brand-primary)] focus:border-transparent outline-none transition-all"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1">Şifre</label>
                <input
                  type="password"
                  value={formData.password}
                  onChange={e => setFormData({...formData, password: e.target.value})}
                  className="w-full bg-[var(--bg-color)] border border-[var(--border-color)] rounded-xl px-4 py-2.5 text-[var(--text-primary)] focus:ring-2 focus:ring-[var(--brand-primary)] focus:border-transparent outline-none transition-all"
                  required
                />
              </div>
              
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-[var(--brand-primary)] text-white font-semibold rounded-xl px-4 py-3 hover:opacity-90 transition-opacity disabled:opacity-50 mt-4"
              >
                {isSubmitting ? 'Ekleniyor...' : 'Kurye Ekle'}
              </button>
            </form>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="glass-panel p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-[var(--brand-primary)]/20 flex items-center justify-center text-[var(--brand-primary)]">
                <Users size={20} />
              </div>
              <h2 className="text-xl font-bold text-[var(--text-primary)]">Aktif Kuryeler</h2>
            </div>
            
            {loading ? (
              <div className="flex justify-center p-8">
                <div className="w-8 h-8 border-4 border-[var(--brand-primary)] border-t-transparent rounded-full animate-spin"></div>
              </div>
            ) : couriers.length === 0 ? (
              <div className="text-center p-8 text-[var(--text-secondary)] border border-dashed border-[var(--border-color)] rounded-xl">
                Henüz kurye bulunmuyor.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {couriers.map(courier => (
                  <div key={courier.id} className="bg-[var(--bg-color)] border border-[var(--border-color)] rounded-xl p-4 flex items-center justify-between group hover:border-[var(--brand-primary)]/50 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-[var(--brand-primary)]/10 flex items-center justify-center text-[var(--brand-primary)]">
                        <ShieldCheck size={24} />
                      </div>
                      <div>
                        <h3 className="font-semibold text-[var(--text-primary)]">{courier.name}</h3>
                        <p className="text-xs text-[var(--text-secondary)]">@{courier.username}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleDelete(courier.id)}
                      className="p-2 text-red-500/50 hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-all opacity-0 group-hover:opacity-100"
                      title="Kuryeyi Sil"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
