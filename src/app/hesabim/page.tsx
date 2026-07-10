'use client';

import { useState } from 'react';
import { useAuthStore } from '@/store/useAuthStore';
import { User, ShieldAlert } from 'lucide-react';
import { useRouter } from 'next/navigation';
import AccountLayout from '@/components/AccountLayout';

export default function HesabimPage() {
  const { user, setUser } = useAuthStore();
  const router = useRouter();
  
  const [fullName, setFullName] = useState(user?.fullName || '');
  const [deleteConfirmText, setDeleteConfirmText] = useState('');

  if (!user) return null; // handled by layout

  const handleSave = () => {
    setUser({ ...user, fullName });
    alert('Değişiklikler kaydedildi!');
  };

  const handleDelete = () => {
    if (deleteConfirmText.toLowerCase() === 'hesabimi sil') {
      setUser(null);
      alert('Hesabınız pasife alındı ve çıkış yapıldı.');
      router.push('/');
    } else {
      alert('Lütfen kutucuğa "hesabimi sil" yazın.');
    }
  };

  return (
    <AccountLayout title="Hesap Bilgilerim">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }}>
        {/* Sol Kolon - Kişisel Bilgiler */}
        <div>
          <h2 style={{ fontSize: '1.1rem', marginBottom: '16px', fontWeight: '600' }}>Kişisel Bilgiler</h2>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Ad Soyad</label>
              <input 
                type="text" 
                value={fullName} 
                onChange={(e) => setFullName(e.target.value)}
                style={{ 
                  width: '100%', padding: '12px 16px', borderRadius: 'var(--radius-sm)', 
                  backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-color)', 
                  color: 'var(--text-primary)', fontSize: '1rem' 
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Telefon</label>
              <input 
                type="text" 
                value={user?.phone || ''} 
                disabled
                style={{ 
                  width: '100%', padding: '12px 16px', borderRadius: 'var(--radius-sm)', 
                  backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-color)', 
                  color: 'var(--text-secondary)', fontSize: '1rem', cursor: 'not-allowed'
                }}
              />
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '8px' }}>
                Telefon numaranızı değiştirmek için müşteri hizmetlerimizle iletişime geçin.
              </p>
            </div>

            <div style={{ 
              backgroundColor: 'rgba(34, 197, 94, 0.05)', border: '1px solid rgba(34, 197, 94, 0.2)', 
              borderRadius: 'var(--radius-sm)', padding: '16px' 
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <div style={{ fontWeight: '600', fontSize: '0.95rem' }}>KVKK Aydınlatma Metni Onayı</div>
                <div style={{ backgroundColor: 'rgba(34, 197, 94, 0.2)', color: '#4ade80', padding: '4px 12px', borderRadius: 'var(--radius-full)', fontSize: '0.75rem', fontWeight: '600' }}>
                  Onaylı
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                <input type="checkbox" checked disabled style={{ accentColor: '#4ade80' }} />
                <span><span style={{ color: '#4ade80' }}>KVKK aydınlatma metnini</span> okudunuz ve onayladınız.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Sağ Kolon - Hesap Bilgileri */}
        <div>
          <h2 style={{ fontSize: '1.1rem', marginBottom: '16px', fontWeight: '600' }}>Hesap Bilgileri</h2>
          
          <div style={{ 
            backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-color)', 
            borderRadius: 'var(--radius-sm)', padding: '20px', marginBottom: '24px' 
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '16px', marginBottom: '16px' }}>
              <div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>Hesap Bilgileri</div>
                <div style={{ fontSize: '0.95rem' }}>Üyelik Tarihi: <span style={{ color: 'var(--text-secondary)' }}>—</span></div>
              </div>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#4ade80', fontSize: '0.9rem', fontWeight: '500' }}>
              <User size={16} /> Bireysel Hesap
            </div>
          </div>

          <button onClick={handleSave} className="btn btn-primary" style={{ width: '100%', padding: '16px', marginBottom: '32px' }}>
            Değişiklikleri Kaydet
          </button>

          <div style={{ 
            backgroundColor: 'rgba(255, 71, 71, 0.05)', border: '1px solid rgba(255, 71, 71, 0.3)', 
            borderRadius: 'var(--radius-sm)', padding: '20px' 
          }}>
            <h3 style={{ color: 'var(--brand-primary)', fontSize: '1rem', fontWeight: '600', marginBottom: '8px' }}>Hesabı Sil</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '16px', lineHeight: '1.5' }}>
              Bu işlem hesabınızı siler ve aktif oturumlarınızı kapatır. Daha sonra aynı telefon numarasıyla yeniden kayıt olabilir veya tekrar giriş akışını başlatabilirsiniz.
            </p>
            
            <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '8px' }}>Onay için <span style={{ fontWeight: 'bold' }}>hesabimi sil</span> yazın</label>
            <input 
              type="text" 
              placeholder="hesabimi sil"
              value={deleteConfirmText}
              onChange={(e) => setDeleteConfirmText(e.target.value)}
              style={{ 
                width: '100%', padding: '12px 16px', borderRadius: 'var(--radius-sm)', 
                backgroundColor: 'var(--bg-color)', border: '1px solid rgba(255, 71, 71, 0.5)', 
                color: 'var(--text-primary)', fontSize: '0.95rem', marginBottom: '16px' 
              }}
            />
            
            <button 
              onClick={handleDelete}
              style={{ 
                width: '100%', padding: '14px', borderRadius: 'var(--radius-sm)',
                backgroundColor: 'var(--brand-primary)', color: 'white', fontWeight: '600',
                border: 'none', cursor: 'pointer', transition: 'background 0.2s'
              }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--brand-primary-hover)'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'var(--brand-primary)'}
            >
              Hesabımı Pasife Al
            </button>
          </div>

        </div>
      </div>
    </AccountLayout>
  );
}
