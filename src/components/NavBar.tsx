'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCartStore } from '@/store/useCartStore';
import { useThemeStore } from '@/store/useThemeStore';
import { ShoppingCart, Phone, Sun, Moon } from 'lucide-react';
import { useState, useEffect } from 'react';
import ProfileDropdown from './ProfileDropdown';

export default function NavBar() {
  const pathname = usePathname();
  const { items, setDrawerOpen } = useCartStore();
  const { theme, toggleTheme } = useThemeStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  const isAdminOrCourier = pathname?.startsWith('/admin') || pathname?.startsWith('/kurye');

  if (isAdminOrCourier) {
    return (
      <nav style={{
        position: 'sticky', top: 0, zIndex: 40,
        backgroundColor: 'var(--bg-color)', borderBottom: '1px solid var(--border-color)',
        padding: '16px 0'
      }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%' }}>
          <Link href="/" style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--brand-primary)', letterSpacing: '1px' }}>
            RESTORANT ADI
          </Link>
        </div>
      </nav>
    );
  }

  return (
    <nav style={{
      position: 'sticky', top: 0, zIndex: 40,
      backgroundColor: 'var(--bg-color)', borderBottom: '1px solid var(--border-color)',
      padding: '16px 0'
    }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
          <Link href="/" style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--brand-primary)', letterSpacing: '1px' }}>
            RESTORANT ADI
          </Link>

          <div style={{ display: 'flex', gap: '24px' }}>
            <Link
              href="/restaurant"
              style={{
                color: pathname.includes('/restaurant') ? 'var(--text-primary)' : 'var(--text-secondary)',
                fontWeight: '500',
                transition: 'all 0.2s',
                padding: '8px 16px',
                borderRadius: 'var(--radius-sm)',
                backgroundColor: pathname.includes('/restaurant') ? 'rgba(128, 128, 128, 0.15)' : 'transparent'
              }}
              onMouseEnter={(e) => {
                if (!pathname.includes('/restaurant')) {
                  e.currentTarget.style.color = 'var(--text-primary)';
                  e.currentTarget.style.backgroundColor = 'rgba(128, 128, 128, 0.15)';
                }
              }}
              onMouseLeave={(e) => {
                if (!pathname.includes('/restaurant')) {
                  e.currentTarget.style.color = 'var(--text-secondary)';
                  e.currentTarget.style.backgroundColor = 'transparent';
                }
              }}
            >
              Menü
            </Link>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: '8px',
            padding: '8px 16px', backgroundColor: 'var(--bg-surface)',
            borderRadius: 'var(--radius-full)', color: 'var(--text-secondary)', border: '1px solid var(--border-color)'
          }}>
            <Phone size={16} />
            <span style={{ fontWeight: '600', color: 'var(--text-primary)' }}>000 00 00</span>
          </div>

          {pathname !== '/' && (
            <button
              onClick={() => setDrawerOpen(true)}
              style={{
                position: 'relative', width: '40px', height: '40px', borderRadius: '50%',
                backgroundColor: 'var(--brand-primary)', color: 'white',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: 'var(--shadow-glow)', transition: 'transform 0.2s', border: 'none', cursor: 'pointer'
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
            >
              <ShoppingCart size={20} />
              {totalItems > 0 && (
                <span style={{
                  position: 'absolute', top: '-4px', right: '-4px',
                  backgroundColor: 'white', color: 'var(--brand-primary)',
                  width: '18px', height: '18px', borderRadius: '50%',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '0.7rem', fontWeight: 'bold'
                }}>
                  {totalItems}
                </span>
              )}
            </button>
          )}

          {mounted && (
            <button
              onClick={toggleTheme}
              style={{
                width: '40px', height: '40px', borderRadius: '50%',
                backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-color)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'var(--text-secondary)', cursor: 'pointer', transition: 'all 0.2s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--brand-primary)';
                e.currentTarget.style.backgroundColor = 'rgba(255, 71, 71, 0.05)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'var(--text-secondary)';
                e.currentTarget.style.backgroundColor = 'var(--bg-surface)';
              }}
              title={theme === 'dark' ? 'Açık Temaya Geç' : 'Koyu Temaya Geç'}
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          )}

          <ProfileDropdown />
        </div>
      </div>
    </nav>
  );
}
