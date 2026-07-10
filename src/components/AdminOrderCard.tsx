'use client'

import { useState } from 'react'
import { Clock, ChefHat, Truck, Navigation, User, Phone, MapPin, ChevronDown, X } from 'lucide-react'
import { toast } from 'react-hot-toast'
import { useRouter } from 'next/navigation'

export default function AdminOrderCard({ order }: { order: any }) {
  const [expanded, setExpanded] = useState(false)
  const [isAssigning, setIsAssigning] = useState(false)
  const [couriers, setCouriers] = useState<any[]>([])
  const [assigningLoading, setAssigningLoading] = useState(false)
  const router = useRouter()
  const isPending = order.status === 'PENDING'
  const isPreparing = order.status === 'HAZIRLANIYOR'
  const isDelivering = order.status === 'YOLDA'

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

  let parsedItems = []
  try {
    parsedItems = JSON.parse(order.items || '[]')
  } catch (e) { }

  const handleAssignClick = async () => {
    setIsAssigning(true)
    try {
      const res = await fetch('/api/admin/couriers')
      const data = await res.json()
      setCouriers(data)
    } catch (e) {
      toast.error('Kuryeler yüklenemedi')
    }
  }

  const handleSelectCourier = async (courierId: string) => {
    if (!courierId) return
    setAssigningLoading(true)
    try {
      const res = await fetch(`/api/admin/orders/${order.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ courierId, status: 'YOLDA' })
      })
      if (!res.ok) throw new Error('Atama yapılamadı')
      toast.success('Kurye atandı!')
      router.refresh()
    } catch (e: any) {
      toast.error(e.message)
    } finally {
      setAssigningLoading(false)
      setIsAssigning(false)
    }
  }

  return (
    <div 
      className={`glass-panel m-4 flex flex-col transition-all duration-300 relative border-t-4 ${
        isPending ? 'border-t-red-500' : isPreparing ? 'border-t-blue-500' : 'border-t-amber-500'
      } ${expanded ? 'shadow-2xl scale-[1.02]' : 'hover:-translate-y-2 hover:shadow-xl'}`}
      style={{ padding: '32px', borderRadius: '32px' }}
    >
      {/* Header section */}
      <div className="flex justify-between items-start mb-8 gap-4">
        <div className="flex items-center gap-5 min-w-0">
          <div className={`w-14 h-14 shrink-0 rounded-2xl flex items-center justify-center shadow-inner ${
            isPending ? 'bg-red-500/10 text-red-500' : isPreparing ? 'bg-blue-500/10 text-blue-500' : 'bg-amber-500/10 text-amber-500'
          }`}>
            {isPending ? <Clock size={28} /> : isPreparing ? <ChefHat size={28} /> : <Navigation size={28} />}
          </div>
          <div className="min-w-0">
            <h3
              onClick={() => {
                navigator.clipboard.writeText(order.id)
                toast.success('Sipariş numarası kopyalandı!')
              }}
              className="font-black text-xl text-[var(--text-primary)] cursor-pointer hover:text-[var(--brand-primary)] flex items-center gap-2 truncate transition-colors"
              title="Kopyalamak için tıklayın"
            >
              #{order.id.slice(-6).toUpperCase()}
            </h3>
            <p className="text-sm font-semibold text-[var(--text-secondary)] mt-1">
              {new Date(order.createdAt).toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })}
            </p>
          </div>
        </div>
        <div className="text-right shrink-0">
          <span className="font-black text-[var(--brand-primary)] text-2xl tracking-tight">₺{order.total.toFixed(2)}</span>
        </div>
      </div>

      {/* Body section */}
      <div className="space-y-5 mb-8 flex-1">
        <div className="flex items-center gap-5">
          <div className="w-12 h-12 rounded-2xl bg-[var(--bg-color)] flex items-center justify-center border border-[var(--border-color)] shrink-0 shadow-sm">
            <User size={20} className="text-[var(--text-secondary)]" />
          </div>
          <div className="text-[1.05rem] font-bold text-[var(--text-primary)] truncate">{order.user.fullName}</div>
        </div>

        <div className="flex items-center gap-5">
          <div className="w-12 h-12 rounded-2xl bg-[var(--bg-color)] flex items-center justify-center border border-[var(--border-color)] shrink-0 shadow-sm">
            <Phone size={20} className="text-[var(--text-secondary)]" />
          </div>
          <div className="text-[1.05rem] font-medium text-[var(--text-secondary)] truncate">{order.user.phone}</div>
        </div>

        <div className="flex items-start gap-5">
          <div className="w-12 h-12 rounded-2xl bg-[var(--bg-color)] flex items-center justify-center border border-[var(--border-color)] shrink-0 mt-1 shadow-sm">
            <MapPin size={20} className="text-[var(--brand-primary)]" />
          </div>
          <div 
            className="text-[0.95rem] text-[var(--text-primary)] font-medium leading-relaxed bg-[var(--bg-color)] rounded-2xl border border-[var(--border-color)] w-full shadow-sm"
            style={{ padding: '16px 20px' }}
          >
            {parseAddress(order.address)}
          </div>
        </div>
      </div>

      {/* Footer section */}
      <div className="mt-auto pt-6 border-t border-[var(--border-color)] flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="w-full sm:w-auto shrink-0 relative">
          {order.courier ? (
            <span className="flex items-center justify-center w-full sm:w-auto gap-2 text-sm font-black text-amber-500 bg-amber-500/10 px-5 py-3 rounded-2xl border border-amber-500/20 shadow-sm">
              <Truck size={18} />
              Kurye: {order.courier.name}
            </span>
          ) : isAssigning ? (
            <div className="relative w-full sm:w-auto">
              {/* Floating glassmorphism courier list */}
              <div 
                className="flex flex-col gap-2 absolute bottom-full mb-4 left-0 w-64 bg-white/80 dark:bg-gray-900/80 backdrop-blur-2xl border border-[var(--brand-primary)]/40 rounded-[28px] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.3)] p-3 z-[100] animate-fade-in ring-1 ring-white/50 dark:ring-black/50"
              >
                <div className="text-xs uppercase tracking-widest text-[var(--text-secondary)] font-black px-3 py-2 mb-1 border-b border-[var(--border-color)]/50 flex justify-between items-center">
                  <span>Kurye Seçin</span>
                  <button onClick={() => setIsAssigning(false)} className="hover:text-red-500 bg-red-500/10 p-1.5 rounded-full transition-colors"><X size={14} /></button>
                </div>
                {assigningLoading ? (
                  <div className="p-4 text-center text-sm font-bold text-[var(--brand-primary)] animate-pulse flex items-center justify-center gap-2">
                    <Truck size={18} className="animate-bounce" /> Atanıyor...
                  </div>
                ) : couriers.length === 0 ? (
                  <div className="p-4 text-center text-sm font-semibold text-[var(--text-secondary)] bg-[var(--bg-color)] rounded-xl">Kurye bulunamadı</div>
                ) : (
                  <div className="max-h-56 overflow-y-auto pr-1 space-y-1 custom-scrollbar">
                    {couriers.map(c => (
                      <button
                        key={c.id}
                        onClick={() => handleSelectCourier(c.id)}
                        className="text-left w-full px-4 py-3 text-sm font-bold text-[var(--text-primary)] bg-[var(--bg-color)]/50 hover:bg-gradient-to-r hover:from-[var(--brand-primary)] hover:to-orange-500 hover:text-white hover:shadow-lg rounded-2xl transition-all duration-300 flex items-center justify-between group"
                      >
                        {c.name}
                        <Truck size={18} className="opacity-0 group-hover:opacity-100 transition-all transform group-hover:translate-x-0 -translate-x-4" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <button
                onClick={() => setIsAssigning(false)}
                className="flex items-center justify-center w-full sm:w-auto gap-2 text-sm font-bold text-[var(--text-secondary)] hover:text-red-500 bg-[var(--bg-surface)] px-6 py-3 rounded-2xl border border-[var(--border-color)] transition-all shadow-sm hover:shadow-md hover:border-red-500/30"
              >
                İptal Et
              </button>
            </div>
          ) : (
            <button
              onClick={handleAssignClick}
              className="flex items-center justify-center w-full sm:w-auto gap-2.5 text-sm font-bold text-white bg-gradient-to-r from-[var(--brand-primary)] to-orange-500 hover:from-[var(--brand-primary-hover)] hover:to-orange-600 px-6 py-3 rounded-2xl transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0"
            >
              <Truck size={18} />
              Kurye Ata
            </button>
          )}
        </div>
        <button
          onClick={() => setExpanded(!expanded)}
          className="btn btn-secondary flex items-center justify-center w-full sm:w-auto gap-2 text-sm px-6 py-3 rounded-2xl shrink-0"
        >
          {expanded ? 'Detayları Gizle' : 'Detayları Gör'}
          <ChevronDown size={18} className={`transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`} />
        </button>
      </div>

      {/* Expanded Order Items */}
      <div className={`transition-all duration-500 cubic-bezier(0.4, 0, 0.2, 1) overflow-hidden ${expanded ? 'max-h-[1000px] opacity-100 mt-8' : 'max-h-0 opacity-0 mt-0'}`}>
        <div className="pt-6 border-t border-[var(--border-color)]">
          <h4 className="text-base font-black text-[var(--text-primary)] mb-4 flex items-center gap-2">
            <ChefHat size={20} className="text-[var(--brand-primary)]" />
            Sipariş İçeriği
          </h4>
          <div className="space-y-3">
            {parsedItems.map((item: any, idx: number) => (
              <div key={idx} className="flex justify-between items-start bg-[var(--bg-color)] rounded-2xl border border-[var(--border-color)] hover:border-[var(--brand-primary)]/30 transition-colors" style={{ padding: '16px' }}>
                <div className="min-w-0 pr-4">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="inline-flex items-center justify-center bg-[var(--brand-primary)]/10 text-[var(--brand-primary)] font-black text-sm w-7 h-7 rounded-lg shrink-0">
                      {item.quantity}x
                    </span>
                    <span className="font-bold text-[var(--text-primary)] text-[1.05rem]">{item.name}</span>
                  </div>
                  {item.removedIngredients && item.removedIngredients.length > 0 && (
                    <div className="text-xs mt-2 pl-9 text-red-500 font-bold flex items-center gap-1.5">
                      <div className="w-1.5 h-1.5 rounded-full bg-red-500"></div>
                      Çıkarılanlar: {item.removedIngredients.join(', ')}
                    </div>
                  )}
                </div>
                <div className="text-[var(--brand-primary)] font-black text-lg shrink-0">₺{(item.finalPrice * item.quantity).toFixed(2)}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
