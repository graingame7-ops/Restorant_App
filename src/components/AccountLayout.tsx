'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/useAuthStore';
import { useEffect } from 'react';
import { User, ShoppingBag, MapPin, LogOut } from 'lucide-react';

export default function AccountLayout({ children, title }: { children: React.ReactNode, title: string }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, setUser } = useAuthStore();

  const handleLogout = () => {
    setUser(null);
    router.push('/');
  };

  const navItems = [
    { href: '/hesabim', icon: User, label: 'Hesap Bilgilerim' },
    { href: '/siparislerim', icon: ShoppingBag, label: 'Siparişlerim' },
    { href: '/adreslerim', icon: MapPin, label: 'Adreslerim' },
  ];

  useEffect(() => {
    if (!user) {
      router.push('/login?redirect=' + pathname);
    }
  }, [user, router, pathname]);

  if (!user) {
    return null;
  }

  const firstLetter = user.fullName ? user.fullName.charAt(0).toUpperCase() : 'M';

  return (
    <div className="container" style={{ paddingTop: '40px', paddingBottom: '80px', maxWidth: '1200px' }}>
      <h1 style={{ fontSize: '1.75rem', marginBottom: '32px', fontWeight: '700' }}>{title}</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: '32px' }}>
        {/* Left Sidebar */}
        <div style={{ 
          backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-color)', 
          borderRadius: 'var(--radius-md)', padding: '24px 0', height: 'fit-content'
        }}>
          <div style={{ padding: '0 24px 24px', borderBottom: '1px solid var(--border-color)', marginBottom: '16px', display: 'flex', gap: '16px', alignItems: 'center' }}>
            <div style={{
              width: '48px', height: '48px', borderRadius: '50%', backgroundColor: 'rgba(255, 71, 71, 0.1)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--brand-primary)', fontWeight: 'bold', fontSize: '1.5rem'
            }}>
              {firstLetter}
            </div>
            <div>
              <div style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>{user?.fullName}</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{user?.phone}</div>
            </div>
          </div>

          <nav style={{ display: 'flex', flexDirection: 'column' }}>
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              const Icon = item.icon;
              return (
                <Link 
                  key={item.href} 
                  href={item.href}
                  style={{ 
                    display: 'flex', alignItems: 'center', gap: '16px', padding: '16px 24px',
                    color: isActive ? 'var(--brand-primary)' : 'var(--text-primary)',
                    backgroundColor: isActive ? 'rgba(255, 71, 71, 0.05)' : 'transparent',
                    borderLeft: `4px solid ${isActive ? 'var(--brand-primary)' : 'transparent'}`,
                    fontWeight: isActive ? '600' : '500', transition: 'all 0.2s'
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.02)';
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) e.currentTarget.style.backgroundColor = 'transparent';
                  }}
                >
                  <Icon size={20} style={{ color: isActive ? 'var(--brand-primary)' : 'var(--text-secondary)' }} />
                  {item.label}
                </Link>
              );
            })}

            <button 
              onClick={handleLogout}
              style={{ 
                display: 'flex', alignItems: 'center', gap: '16px', padding: '16px 24px', width: '100%',
                color: 'var(--brand-primary)', borderLeft: '4px solid transparent', cursor: 'pointer', background: 'none',
                fontWeight: '500', transition: 'all 0.2s', marginTop: '16px', borderTop: '1px solid var(--border-color)', textAlign: 'left'
              }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 71, 71, 0.05)'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
            >
              <LogOut size={20} />
              Çıkış Yap
            </button>
          </nav>
        </div>

        {/* Right Content */}
        <div style={{ 
          backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-color)', 
          borderRadius: 'var(--radius-md)', padding: '32px'
        }}>
          {children}
        </div>
      </div>
      
      <style>{`
        @media (max-width: 768px) {
          .container > div:nth-child(2) {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
