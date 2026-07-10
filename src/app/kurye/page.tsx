'use client'

import { useState, useEffect } from 'react'
import { toast } from 'react-hot-toast'
import { MapPin, Phone, User, PackageOpen, CheckCircle2, Navigation, Clock, ChevronRight } from 'lucide-react'

type Order = {
  id: string
  status: string
  total: number
  createdAt: string
  courierId: string | null
  user: { fullName: string; phone: string; }
  address: string | null
}

type Staff = {
  id: string
  username: string
  role: string
  name: string
}

export default function CourierDashboard() {
  const [orders, setOrders] = useState<Order[]>([])
  const [me, setMe] = useState<Staff | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    setLoading(true)
    try {
      const [meRes, ordersRes] = await Promise.all([
        fetch('/api/admin/auth/me'),
        fetch('/api/admin/orders')
      ])
      
      const meData = await meRes.json()
      const ordersData = await ordersRes.json()
      
      if (!meRes.ok) throw new Error('Oturum bilgisi alınamadı')
      setMe(meData)

      const active = ordersData.filter((o: Order) => {
        const canTake = o.status === 'HAZIRLANIYOR' && o.courierId === null
        const ownedByMe = o.courierId === meData.id && (o.status === 'YOLDA' || o.status === 'HAZIRLANIYOR')
        const justDelivered = o.courierId === meData.id && o.status === 'TESLIM_EDILDI'
        return canTake || ownedByMe || justDelivered
      })

      setOrders(active)
    } catch (error) {
      toast.error('Veriler yüklenemedi')
    } finally {
      setLoading(false)
    }
  }

  const updateOrderStatus = async (orderId: string, status: string, takeOwnership: boolean = false) => {
    try {
      const body: any = { status }
      if (takeOwnership && me) {
        body.courierId = me.id
      }

      const res = await fetch(`/api/admin/orders/${orderId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      })

      if (!res.ok) throw new Error('Güncellenemedi')
      
      toast.success(status === 'TESLIM_EDILDI' ? 'Sipariş başarıyla teslim edildi!' : 'Siparişi üzerinize aldınız')
      fetchData()
    } catch (error: any) {
      toast.error(error.message)
    }
  }

  const parseAddress = (addrString: string | null) => {
    if (!addrString) return 'Adres detayı yok'
    try {
      if (addrString.startsWith('{')) {
        const parsed = JSON.parse(addrString)
        return parsed.fullAddress || addrString
      }
      return addrString
    } catch {
      return addrString
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center py-32 text-[var(--text-secondary)] gap-3">
        <div className="w-8 h-8 border-4 border-[var(--brand-secondary)] border-t-transparent rounded-full animate-spin" />
        <span className="font-semibold text-lg">Yükleniyor...</span>
      </div>
    )
  }

  const sortedOrders = [...orders].sort((a, b) => {
    const aOwned = a.courierId === me?.id && a.status !== 'TESLIM_EDILDI'
    const bOwned = b.courierId === me?.id && b.status !== 'TESLIM_EDILDI'
    if (aOwned && !bOwned) return -1
    if (!aOwned && bOwned) return 1
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  })

  return (
    <div className="space-y-8 pb-20">
      <div className="glass-panel relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[var(--brand-secondary)] to-amber-500 shadow-xl shadow-amber-500/20 border-0 p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
        <div className="absolute right-0 top-0 w-[500px] h-[500px] bg-white opacity-10 rounded-full blur-3xl transform translate-x-1/3 -translate-y-1/3 pointer-events-none"></div>
        
        <div className="relative z-10 space-y-2">
          <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight drop-shadow-md">
            Merhaba, {me?.name}
          </h1>
          <p className="text-amber-50 font-medium text-lg opacity-90 max-w-lg leading-relaxed">
            Aktif teslimatlarınızı yönetin ve sıradaki siparişleri üzerinize alın.
          </p>
        </div>
        
        <div className="relative z-10 bg-white/20 backdrop-blur-md rounded-2xl p-4 flex flex-col items-center min-w-[120px] shadow-inner border border-white/30">
          <span className="text-4xl font-black text-white">{sortedOrders.filter(o => o.courierId === me?.id && o.status !== 'TESLIM_EDILDI').length}</span>
          <span className="text-sm font-bold text-amber-50 uppercase tracking-wider">Aktif</span>
        </div>
      </div>

      {sortedOrders.length === 0 ? (
        <div className="glass-panel p-16 rounded-[2rem] flex flex-col items-center text-center border-dashed border-2">
          <div className="w-24 h-24 bg-[var(--bg-color)] rounded-full flex items-center justify-center mb-6 border border-[var(--border-color)] shadow-sm">
            <PackageOpen size={48} className="text-[var(--text-secondary)] opacity-50" />
          </div>
          <h2 className="text-2xl font-black text-[var(--text-primary)] mb-2 tracking-tight">Şu an sipariş yok</h2>
          <p className="text-[var(--text-secondary)] text-lg">Yeni bir sipariş geldiğinde burada görünecektir.</p>
        </div>
      ) : (
        <div className="grid gap-8">
          {sortedOrders.map(order => {
            const isMine = order.courierId === me?.id
            const isDelivered = order.status === 'TESLIM_EDILDI'
            const isAvailable = order.courierId === null && order.status === 'HAZIRLANIYOR'

            return (
              <div 
                key={order.id} 
                className={`glass-panel p-6 sm:p-8 rounded-[2rem] transition-all duration-300 relative overflow-hidden group ${
                  isMine && !isDelivered 
                    ? 'border-2 border-[var(--brand-secondary)] shadow-lg shadow-amber-500/10' 
                    : isDelivered
                      ? 'border border-green-500/30 opacity-70 scale-[0.98]'
                      : 'border border-[var(--brand-primary)]/50 hover:border-[var(--brand-primary)]'
                }`}
              >
                {/* Decorative Side Line */}
                <div className={`absolute left-0 top-0 bottom-0 w-2 ${
                  isMine && !isDelivered ? 'bg-[var(--brand-secondary)]' :
                  isDelivered ? 'bg-green-500' : 'bg-[var(--brand-primary)]'
                }`}></div>

                {/* Header */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-[var(--border-color)]/60 pb-6 mb-6 gap-4 ml-4">
                  <div className="flex items-center gap-5">
                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shadow-inner ${
                      isDelivered ? 'bg-green-500/10 text-green-500 border border-green-500/20' : 
                      isMine ? 'bg-amber-500/10 text-amber-500 border border-amber-500/20' : 
                      'bg-blue-500/10 text-blue-500 border border-blue-500/20'
                    }`}>
                      {isDelivered ? <CheckCircle2 size={32} /> : 
                       isMine ? <Navigation size={32} /> : 
                       <Clock size={32} />}
                    </div>
                    <div>
                      <div className="font-black text-2xl text-[var(--text-primary)] tracking-tight">#{order.id.slice(-6).toUpperCase()}</div>
                      <div className="text-sm font-bold text-[var(--text-secondary)] mt-1 bg-[var(--bg-color)] px-3 py-1 rounded-lg inline-block border border-[var(--border-color)]">
                        {new Date(order.createdAt).toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })}
                      </div>
                    </div>
                  </div>
                  <div>
                    {isDelivered && <span className="px-5 py-2.5 bg-green-500/10 text-green-500 rounded-xl text-sm font-black border border-green-500/20 shadow-sm flex items-center gap-2"><CheckCircle2 size={16} /> Teslim Edildi</span>}
                    {isMine && !isDelivered && <span className="px-5 py-2.5 bg-gradient-to-r from-[var(--brand-secondary)] to-amber-500 text-white rounded-xl text-sm font-black shadow-md flex items-center gap-2 animate-pulse"><Navigation size={16} /> Yolda (Sizde)</span>}
                    {isAvailable && <span className="px-5 py-2.5 bg-blue-500/10 text-blue-500 rounded-xl text-sm font-black border border-blue-500/20 shadow-sm flex items-center gap-2"><PackageOpen size={16} /> Yeni Sipariş</span>}
                  </div>
                </div>

                {/* Content */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8 ml-4">
                  <div className="space-y-4">
                    <h3 className="text-xs font-black text-[var(--text-secondary)] uppercase tracking-widest bg-[var(--bg-color)] px-3 py-1.5 rounded-lg inline-block border border-[var(--border-color)]">Müşteri Bilgileri</h3>
                    <div className="bg-[var(--bg-surface)] p-5 rounded-2xl border border-[var(--border-color)] shadow-sm space-y-4">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-[var(--bg-color)] flex items-center justify-center border border-[var(--border-color)] shadow-inner">
                          <User size={20} className="text-[var(--text-primary)]" />
                        </div>
                        <div className="font-black text-xl text-[var(--text-primary)]">{order.user.fullName}</div>
                      </div>
                      <div className="w-full h-px bg-[var(--border-color)]/50"></div>
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-[var(--bg-color)] flex items-center justify-center border border-[var(--border-color)] shadow-inner">
                          <Phone size={20} className="text-[var(--text-primary)]" />
                        </div>
                        <a href={`tel:${order.user.phone}`} className="font-black text-xl text-[var(--brand-secondary)] hover:text-amber-500 hover:underline transition-colors">{order.user.phone}</a>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="text-xs font-black text-[var(--text-secondary)] uppercase tracking-widest bg-[var(--bg-color)] px-3 py-1.5 rounded-lg inline-block border border-[var(--border-color)]">Teslimat Adresi</h3>
                    <div className="bg-[var(--bg-surface)] p-5 rounded-2xl border border-[var(--border-color)] shadow-sm h-full flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-[var(--bg-color)] flex items-center justify-center border border-[var(--border-color)] shadow-inner shrink-0 mt-1">
                        <MapPin size={20} className="text-[var(--brand-primary)]" />
                      </div>
                      <div className="text-[var(--text-primary)] font-bold text-lg leading-relaxed pt-1">
                        {parseAddress(order.address)}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-2 ml-4">
                  {isAvailable && (
                    <button 
                      onClick={() => updateOrderStatus(order.id, 'YOLDA', true)}
                      className="w-full bg-gradient-to-r from-[var(--brand-primary)] to-blue-600 text-white font-black text-xl py-5 rounded-2xl shadow-xl shadow-blue-500/20 hover:shadow-blue-500/40 hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-3 group"
                    >
                      <span>Siparişi Üzerime Al</span>
                      <ChevronRight size={24} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                  )}
                  
                  {isMine && !isDelivered && (
                    <button 
                      onClick={() => updateOrderStatus(order.id, 'TESLIM_EDILDI')}
                      className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white font-black text-xl py-5 rounded-2xl shadow-xl shadow-green-500/20 hover:shadow-green-500/40 hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-3 group"
                    >
                      <CheckCircle2 size={24} className="group-hover:scale-110 transition-transform" />
                      <span>Teslim Edildi Olarak İşaretle</span>
                    </button>
                  )}

                  {isDelivered && (
                    <div className="w-full text-center bg-green-500/10 rounded-2xl p-5 border border-green-500/20">
                      <p className="text-xl font-black text-green-500 flex items-center justify-center gap-3">
                        <CheckCircle2 size={28} />
                        Görev Tamamlandı
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
