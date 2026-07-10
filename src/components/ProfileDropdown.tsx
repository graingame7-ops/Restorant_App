'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { useAuthStore } from '@/store/useAuthStore';
import { User, ShoppingBag, MapPin, LogOut } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function ProfileDropdown() {
  const { user, setUser } = useAuthStore();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    setUser(null);
    setIsOpen(false);
    router.push('/');
  };

  const firstLetter = user?.fullName ? user.fullName.charAt(0).toUpperCase() : 'M';

  return (
    <div ref={dropdownRef} style={{ position: 'relative' }}>
      {!user ? (
        <button
          onClick={() => router.push('/login')}
          style={{
            position: 'relative', width: '40px', height: '40px', borderRadius: '50%',
            backgroundColor: 'var(--brand-primary)', color: 'white',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: 'var(--shadow-glow)', transition: 'transform 0.2s', border: 'none', cursor: 'pointer'
          }}
          onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
        >
          <User size={20} />
        </button>
      ) : (
        <button
          onClick={() => setIsOpen(!isOpen)}
          style={{
            width: '40px', height: '40px', borderRadius: '50%',
            backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-color)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'var(--brand-primary)', fontWeight: 'bold', fontSize: '1.2rem',
            cursor: 'pointer', transition: 'all 0.2s'
          }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 71, 71, 0.1)'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'var(--bg-surface)'}
        >
          {firstLetter}
        </button>
      )}

      {isOpen && (
        <div className="glass-panel animate-fade-in" style={{
          position: 'absolute', top: 'calc(100% + 8px)', right: 0,
          width: '280px', borderRadius: 'var(--radius-md)',
          boxShadow: 'var(--shadow-md)', overflow: 'hidden',
          display: 'flex', flexDirection: 'column'
        }}>
          <div style={{ padding: '20px', background: 'linear-gradient(135deg, var(--brand-primary), var(--brand-secondary))', color: 'white' }}>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <div style={{
                width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.2)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '1.2rem'
              }}>
                {firstLetter}
              </div>
              <div>
                <div style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>{user?.fullName}</div>
                <div style={{ fontSize: '0.85rem', opacity: 0.9 }}>{user?.phone}</div>
              </div>
            </div>
          </div>

          <div style={{ padding: '8px', backgroundColor: 'var(--bg-color)' }}>
            <Link href="/hesabim" onClick={() => setIsOpen(false)} style={{
              display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px',
              borderRadius: 'var(--radius-sm)', transition: 'background 0.2s', color: 'var(--text-primary)'
            }} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(128,128,128,0.1)'} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}>
              <div style={{ backgroundColor: 'rgba(59, 130, 246, 0.1)', padding: '8px', borderRadius: '8px', color: '#3b82f6' }}><User size={18} /></div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: '500' }}>Hesabım</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Profil ve ayarlar</div>
              </div>
            </Link>

            <Link href="/siparislerim" onClick={() => setIsOpen(false)} style={{
              display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px',
              borderRadius: 'var(--radius-sm)', transition: 'background 0.2s', color: 'var(--text-primary)'
            }} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(128,128,128,0.1)'} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}>
              <div style={{ backgroundColor: 'rgba(34, 197, 94, 0.1)', padding: '8px', borderRadius: '8px', color: '#22c55e' }}><ShoppingBag size={18} /></div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: '500' }}>Siparişlerim</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Geçmiş siparişler</div>
              </div>
            </Link>

            <Link href="/adreslerim" onClick={() => setIsOpen(false)} style={{
              display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px',
              borderRadius: 'var(--radius-sm)', transition: 'background 0.2s', color: 'var(--text-primary)'
            }} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(128,128,128,0.1)'} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}>
              <div style={{ backgroundColor: 'rgba(168, 85, 247, 0.1)', padding: '8px', borderRadius: '8px', color: '#a855f7' }}><MapPin size={18} /></div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: '500' }}>Adreslerim</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Teslimat adresleri</div>
              </div>
            </Link>

            <div style={{ height: '1px', backgroundColor: 'var(--border-color)', margin: '8px 0' }} />

            <button onClick={handleLogout} style={{
              display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', width: '100%',
              borderRadius: 'var(--radius-sm)', transition: 'background 0.2s', color: 'var(--brand-primary)', textAlign: 'left'
            }} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 71, 71, 0.05)'} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}>
              <div style={{ backgroundColor: 'rgba(255, 71, 71, 0.1)', padding: '8px', borderRadius: '8px' }}><LogOut size={18} /></div>
              <div style={{ fontWeight: '500' }}>Çıkış Yap</div>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
