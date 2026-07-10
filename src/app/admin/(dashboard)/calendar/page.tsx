'use client'

import { useState, useEffect } from 'react'
import { toast } from 'react-hot-toast'
import { Calendar as CalendarIcon, SearchX, CheckCircle2, Navigation, Clock, ChefHat, MapPin, User, Phone, Truck } from 'lucide-react'

type Order = {
  id: string
  total: number
  status: string
  createdAt: string
  address: string | null
  user: { fullName: string; phone: string }
  courier: { name: string } | null
}

export default function CalendarPage() {
  const [date, setDate] = useState<string>(new Date().toISOString().split('T')[0])
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchOrders()
  }, [date])

  const fetchOrders = async () => {
    setLoading(true)
    try {
      const res = await fetch(`/api/admin/orders?date=${date}`)
      const data = await res.json()
      setOrders(data)
    } catch (error) {
      toast.error('Siparişler yüklenemedi')
    } finally {
      setLoading(false)
    }
  }

  const getStatusInfo = (status: string) => {
    switch(status) {
      case 'PENDING': return { icon: Clock, color: 'text-red-500', bg: 'bg-red-500/10', label: 'Bekliyor', border: 'border-t-red-500' }
      case 'HAZIRLANIYOR': return { icon: ChefHat, color: 'text-blue-500', bg: 'bg-blue-500/10', label: 'Hazırlanıyor', border: 'border-t-blue-500' }
      case 'YOLDA': return { icon: Navigation, color: 'text-amber-500', bg: 'bg-amber-500/10', label: 'Yolda', border: 'border-t-amber-500' }
      case 'TESLIM_EDILDI': return { icon: CheckCircle2, color: 'text-green-500', bg: 'bg-green-500/10', label: 'Teslim Edildi', border: 'border-t-green-500' }
      default: return { icon: Clock, color: 'text-gray-400', bg: 'bg-gray-500/10', label: status, border: 'border-t-gray-500' }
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

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
        <div>
          <h1 className="text-3xl font-bold text-[var(--text-primary)] flex items-center gap-3">
            <CalendarIcon size={32} className="text-[var(--brand-primary)]" />
            Sipariş Geçmişi
          </h1>
          <p className="text-[var(--text-secondary)] mt-2">Belirli bir tarihteki siparişleri detaylı olarak inceleyin.</p>
        </div>
        <div className="bg-[var(--bg-surface)] p-2 rounded-2xl border border-[var(--border-color)] shadow-sm">
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="px-4 py-3 rounded-xl bg-[var(--bg-color)] text-[var(--text-primary)] font-semibold focus:ring-2 focus:ring-[var(--brand-primary)] outline-none cursor-pointer border-none"
          />
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center items-center py-20 text-[var(--text-secondary)] gap-3">
          <div className="w-6 h-6 border-2 border-[var(--brand-primary)] border-t-transparent rounded-full animate-spin" />
          Yükleniyor...
        </div>
      ) : orders.length === 0 ? (
        <div className="glass-panel p-16 text-center text-[var(--text-secondary)] flex flex-col items-center gap-4">
          <div className="w-20 h-20 bg-[var(--bg-color)] rounded-full flex items-center justify-center border border-[var(--border-color)]">
            <SearchX size={40} className="opacity-50" />
          </div>
          <p className="text-lg font-medium">Bu tarihte hiç sipariş bulunamadı.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8 animate-fade-in p-2">
          {orders.map(order => {
            const statusInfo = getStatusInfo(order.status)
            const StatusIcon = statusInfo.icon

            return (
              <div 
                key={order.id} 
                className={`glass-panel m-2 flex flex-col transition-all duration-300 hover:-translate-y-2 hover:shadow-xl relative overflow-hidden border-t-4 ${statusInfo.border}`}
                style={{ padding: '28px', borderRadius: '32px' }}
              >
                {/* Header section */}
                <div className="flex justify-between items-start mb-6 gap-2">
                  <div className="flex items-center gap-4 min-w-0">
                    <div className={`w-12 h-12 shrink-0 rounded-xl flex items-center justify-center ${statusInfo.bg} ${statusInfo.color}`}>
                      <StatusIcon size={24} />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-bold text-lg text-[var(--text-primary)] flex items-center gap-2 truncate">
                        #{order.id.slice(-6).toUpperCase()}
                      </h3>
                      <p className="text-sm font-medium text-[var(--text-secondary)] mt-0.5">
                        {new Date(order.createdAt).toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="font-black text-[var(--brand-primary)] text-xl tracking-tight">₺{order.total.toFixed(2)}</span>
                  </div>
                </div>

                {/* Body section */}
                <div className="space-y-4 mb-6 flex-1">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-[var(--bg-color)] flex items-center justify-center border border-[var(--border-color)] shrink-0 shadow-sm">
                      <User size={16} className="text-[var(--text-secondary)]" />
                    </div>
                    <div className="text-[0.95rem] font-bold text-[var(--text-primary)] truncate">{order.user.fullName}</div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-[var(--bg-color)] flex items-center justify-center border border-[var(--border-color)] shrink-0 shadow-sm">
                      <Phone size={16} className="text-[var(--text-secondary)]" />
                    </div>
                    <div className="text-[0.95rem] font-medium text-[var(--text-secondary)] truncate">{order.user.phone}</div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-[var(--bg-color)] flex items-center justify-center border border-[var(--border-color)] shrink-0 mt-1 shadow-sm">
                      <MapPin size={16} className="text-[var(--brand-primary)]" />
                    </div>
                    <div 
                      className="text-[0.9rem] text-[var(--text-primary)] font-medium leading-relaxed bg-[var(--bg-color)] rounded-xl border border-[var(--border-color)] w-full shadow-sm"
                      style={{ padding: '12px 16px' }}
                    >
                      {parseAddress(order.address)}
                    </div>
                  </div>
                </div>

                {/* Footer section */}
                <div className="mt-auto pt-4 border-t border-[var(--border-color)] flex flex-wrap items-center justify-between gap-3">
                  <div className="shrink-0">
                    {order.courier ? (
                       <span className="inline-flex items-center gap-1.5 text-[0.8rem] font-bold text-amber-500 bg-amber-500/10 px-3 py-1.5 rounded-lg border border-amber-500/20">
                         <Truck size={14} />
                         {order.courier.name}
                       </span>
                    ) : (
                       <span className="text-[0.8rem] text-[var(--text-secondary)] italic px-3 py-1.5 bg-[var(--bg-color)] rounded-lg border border-[var(--border-color)]">- Kurye Atanmadı -</span>
                    )}
                  </div>
                  <span className={`px-3 py-1.5 text-[0.8rem] font-bold rounded-lg border ${statusInfo.bg} ${statusInfo.color} border-current opacity-80 shrink-0`}>
                    {statusInfo.label}
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
