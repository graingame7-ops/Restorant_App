'use client'

import { useRouter } from 'next/navigation'
import { LogOut, Package } from 'lucide-react'

export default function CourierLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const router = useRouter()

  const handleLogout = async () => {
    try {
      await fetch('/api/admin/auth/logout', { method: 'POST' })
      router.push('/admin/login')
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <div className="min-h-screen bg-[var(--bg-color)] flex flex-col">
      <header className="bg-[var(--bg-surface)]/90 backdrop-blur-md border-b border-[var(--border-color)] p-4 flex justify-between items-center sticky top-0 z-30 shadow-md">
        <div className="flex items-center gap-3 text-[var(--brand-secondary)] font-bold text-xl">
          <div className="w-10 h-10 rounded-full bg-[var(--brand-secondary)]/10 flex items-center justify-center">
            <Package size={22} />
          </div>
          <span className="tracking-tight">Kurye Paneli</span>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center text-red-500 hover:text-red-600 font-semibold bg-red-500/10 hover:bg-red-500/20 px-4 py-2 rounded-xl transition-all"
        >
          <LogOut size={18} className="mr-2" />
          Çıkış
        </button>
      </header>
      
      <main className="flex-1 w-full flex flex-col items-center p-4 sm:p-6 lg:p-10 animate-fade-in relative z-10">
        <div className="w-full max-w-3xl">
          {children}
        </div>
      </main>

      {/* Background elements */}
      <div className="fixed top-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-[var(--brand-secondary)] opacity-5 blur-[120px] pointer-events-none z-0"></div>
    </div>
  )
}
