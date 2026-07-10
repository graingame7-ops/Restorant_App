'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import {
  LayoutDashboard,
  CalendarDays,
  Users,
  Package,
  Tags,
  LogOut,
  Menu,
  X,
  ShieldCheck
} from 'lucide-react'

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const pathname = usePathname()
  const router = useRouter()

  const handleLogout = async () => {
    try {
      await fetch('/api/admin/auth/logout', { method: 'POST' })
      router.push('/admin/login')
    } catch (error) {
      console.error(error)
    }
  }

  const menuItems = [
    { name: 'Dashboard', href: '/admin', icon: LayoutDashboard },
    { name: 'Sipariş Geçmişi', href: '/admin/calendar', icon: CalendarDays },
    { name: 'Kuryeler', href: '/admin/couriers', icon: Users },
    { name: 'Ürünlerimiz', href: '/admin/products', icon: Package },
  ]

  return (
    <div className="min-h-screen bg-[var(--bg-color)] flex">
      {/* Mobile sidebar overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-[var(--bg-surface)] border-r border-[var(--border-color)] transform transition-transform duration-300 ease-in-out ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
          } flex flex-col shadow-2xl lg:shadow-none`}
      >
        <div className="h-20 flex items-center justify-between px-6 border-b border-[var(--border-color)]">
          <div className="flex items-center gap-3 text-[var(--brand-primary)]">
            <ShieldCheck size={28} />
            <span className="text-xl font-bold text-[var(--text-primary)]">Admin Panel</span>
          </div>
          <button
            className="lg:hidden text-[var(--text-secondary)] hover:text-[var(--brand-primary)] transition-colors"
            onClick={() => setIsSidebarOpen(false)}
          >
            <X size={24} />
          </button>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
          {menuItems.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center px-4 py-3.5 text-sm font-semibold rounded-xl transition-all ${isActive
                    ? 'bg-[var(--brand-primary)] text-white shadow-md shadow-[var(--brand-primary)]/20'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--bg-color)] hover:text-[var(--text-primary)]'
                  }`}
                onClick={() => setIsSidebarOpen(false)}
              >
                <item.icon className={`mr-3 h-5 w-5 ${isActive ? 'text-white' : ''}`} />
                {item.name}
              </Link>
            )
          })}
        </nav>

        <div className="p-4 border-t border-[var(--border-color)]">
          <button
            onClick={handleLogout}
            className="flex items-center w-full px-4 py-3.5 text-sm font-semibold text-red-500 rounded-xl hover:bg-red-500/10 transition-colors"
          >
            <LogOut className="mr-3 h-5 w-5" />
            Çıkış Yap
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-20 flex items-center justify-between px-6 border-b border-[var(--border-color)] bg-[var(--bg-surface)]/80 backdrop-blur-md sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="text-[var(--text-primary)] hover:text-[var(--brand-primary)] transition-colors lg:hidden"
            >
              <Menu size={28} />
            </button>
            <div className="flex items-center gap-2 text-[var(--brand-primary)] lg:hidden">
              <ShieldCheck size={24} />
              <span className="font-bold text-[var(--text-primary)]">Admin</span>
            </div>
          </div>
          <div className="flex items-center gap-4 ml-auto">
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 text-red-500 hover:text-red-600 hover:bg-red-500/10 transition-colors px-4 py-2 rounded-xl font-semibold border border-red-500/20"
              title="Çıkış Yap"
            >
              <LogOut size={20} />
              <span className="hidden sm:inline">Çıkış Yap</span>
            </button>
          </div>
        </header>

        <div className="flex-1 p-6 lg:p-10 overflow-y-auto animate-fade-in">
          <div className="container mx-auto max-w-6xl">
            {children}
          </div>
        </div>
      </main>
    </div>
  )
}
