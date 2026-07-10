import { PrismaClient } from '@prisma/client'
import AdminOrderCard from '@/components/AdminOrderCard'
import { Clock, ChefHat, Truck } from 'lucide-react'

const prisma = new PrismaClient()

export const dynamic = 'force-dynamic'

export default async function AdminDashboard() {
  const activeOrders = await prisma.order.findMany({
    where: {
      status: {
        in: ['PENDING', 'HAZIRLANIYOR', 'YOLDA']
      }
    },
    include: {
      user: true,
      courier: true
    },
    orderBy: {
      createdAt: 'desc'
    }
  })

  const pendingCount = activeOrders.filter(o => o.status === 'PENDING').length
  const preparingCount = activeOrders.filter(o => o.status === 'HAZIRLANIYOR').length
  const onTheWayCount = activeOrders.filter(o => o.status === 'YOLDA').length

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

  const groupedOrders: { dateStr: string; orders: typeof activeOrders }[] = []
  activeOrders.forEach(order => {
    const date = new Date(order.createdAt)
    const today = new Date()
    const isToday = date.getDate() === today.getDate() && date.getMonth() === today.getMonth() && date.getFullYear() === today.getFullYear()

    const dateStr = isToday ? 'Bugün' : date.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })

    let group = groupedOrders.find(g => g.dateStr === dateStr)
    if (!group) {
      group = { dateStr, orders: [] }
      groupedOrders.push(group)
    }
    group.orders.push(order)
  })

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-[var(--text-primary)]">Aktif Siparişler</h1>
        <p className="text-[var(--text-secondary)] mt-2">Güncel sipariş durumları ve kurye atamaları</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="glass-panel p-6 flex items-center gap-6 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 transform translate-x-4 -translate-y-4 group-hover:scale-110 transition-transform duration-500">
            <Clock size={100} className="text-red-500" />
          </div>
          <div className="w-14 h-14 rounded-2xl bg-red-500/20 flex items-center justify-center border border-red-500/30 text-red-500">
            <Clock size={28} />
          </div>
          <div>
            <h3 className="text-[var(--text-secondary)] text-sm font-semibold uppercase tracking-wider mb-1">Bekleyen</h3>
            <p className="text-4xl font-bold text-[var(--text-primary)]">{pendingCount}</p>
          </div>
        </div>

        <div className="glass-panel p-6 flex items-center gap-6 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 transform translate-x-4 -translate-y-4 group-hover:scale-110 transition-transform duration-500">
            <ChefHat size={100} className="text-blue-500" />
          </div>
          <div className="w-14 h-14 rounded-2xl bg-blue-500/20 flex items-center justify-center border border-blue-500/30 text-blue-500">
            <ChefHat size={28} />
          </div>
          <div>
            <h3 className="text-[var(--text-secondary)] text-sm font-semibold uppercase tracking-wider mb-1">Hazırlanıyor</h3>
            <p className="text-4xl font-bold text-[var(--text-primary)]">{preparingCount}</p>
          </div>
        </div>

        <div className="glass-panel p-6 flex items-center gap-6 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 transform translate-x-4 -translate-y-4 group-hover:scale-110 transition-transform duration-500">
            <Truck size={100} className="text-amber-500" />
          </div>
          <div className="w-14 h-14 rounded-2xl bg-amber-500/20 flex items-center justify-center border border-amber-500/30 text-amber-500">
            <Truck size={28} />
          </div>
          <div>
            <h3 className="text-[var(--text-secondary)] text-sm font-semibold uppercase tracking-wider mb-1">Yolda</h3>
            <p className="text-4xl font-bold text-[var(--text-primary)]">{onTheWayCount}</p>
          </div>
        </div>
      </div>

      <div className="border-t border-[var(--border-color)] p-6 md:p-8 mt-10">
        <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-8">Sipariş Listesi</h2>

        {activeOrders.length === 0 ? (
          <div className="glass-panel p-16 text-center text-[var(--text-secondary)] flex flex-col items-center gap-4">
            <div className="w-20 h-20 bg-[var(--bg-color)] rounded-full flex items-center justify-center border border-[var(--border-color)]">
              <Clock size={40} className="opacity-50" />
            </div>
            <p className="text-lg font-medium">Şu an aktif sipariş bulunmuyor.</p>
          </div>
        ) : (
          <div className="space-y-12">
            {groupedOrders.map((group, idx) => {
              const isToday = group.dateStr === 'Bugün'
              
              return (
                <details 
                  key={idx} 
                  className="space-y-6 group"
                  open={isToday}
                >
                  <summary className="list-none cursor-pointer inline-flex items-center gap-3">
                    <h3 className="text-xl font-bold text-[var(--text-primary)] border-b border-[var(--border-color)] pb-2 inline-block">
                      {group.dateStr}
                    </h3>
                    <div className="bg-[var(--bg-surface)] border border-[var(--border-color)] rounded-full w-8 h-8 flex items-center justify-center transition-transform duration-300 group-open:rotate-180">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[var(--text-secondary)]">
                        <polyline points="6 9 12 15 18 9"></polyline>
                      </svg>
                    </div>
                  </summary>
                  
                  <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-10 mt-6 animate-fade-in">
                    {group.orders.map(order => (
                      <AdminOrderCard key={order.id} order={order} />
                    ))}
                  </div>
                </details>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
