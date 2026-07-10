'use client';

import { useState, useEffect } from 'react';
import { useAuthStore } from '@/store/useAuthStore';
import { MapPin, Plus, Trash2, ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { getDistricts, getNeighborhoods } from '@/data/locations';
import AccountLayout from '@/components/AccountLayout';

interface Address {
  id: string;
  title: string;
  fullAddress: string;
}

export default function AdreslerimPage() {
  const { user } = useAuthStore();
  const router = useRouter();
  
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [error, setError] = useState('');

  // New Address Form
  const [title, setTitle] = useState('');
  const [district, setDistrict] = useState('');
  const [neighborhood, setNeighborhood] = useState('');
  const [street, setStreet] = useState('');
  const [buildingNo, setBuildingNo] = useState('');
  const [floor, setFloor] = useState('');
  const [apartmentNo, setApartmentNo] = useState('');

  useEffect(() => {
    if (user?.phone) {
      fetchAddresses();
    } else {
      setLoading(false);
    }
  }, [user]);

  const fetchAddresses = async () => {
    try {
      const res = await fetch(`/api/address?phone=${encodeURIComponent(user?.phone || '')}`);
      if (res.ok) {
        const data = await res.json();
        setAddresses(data.addresses || []);
      }
    } catch (err) {
      console.error('Failed to fetch addresses', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteAddress = async (id: string) => {
    try {
      const res = await fetch(`/api/address?id=${id}`, { method: 'DELETE' });
      if (res.ok) {
        setAddresses(prev => prev.filter(a => a.id !== id));
      }
    } catch (err) {
      console.error('Failed to delete address', err);
    }
  };

  const constructFullAddress = () => {
    return `${street}, Bina: ${buildingNo}, Kat: ${floor}, Daire: ${apartmentNo}, ${neighborhood}, ${district}, İstanbul, Türkiye`;
  };

  const handleSaveAddress = async () => {
    if (!title || !district || !neighborhood || !street || !buildingNo || !floor || !apartmentNo) {
      setError('Lütfen tüm adres alanlarını doldurunuz.');
      return;
    }
    setError('');
    
    try {
      const fullAddr = constructFullAddress();
      const addrRes = await fetch('/api/address', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phone: user?.phone || '', fullName: user?.fullName || '', 
          title, district, neighborhood, street, buildingNo, floor, apartmentNo, fullAddress: fullAddr
        })
      });
      
      if (!addrRes.ok) throw new Error('Adres kaydedilemedi.');
      
      await fetchAddresses();
      setIsAddingNew(false);
      setTitle(''); setDistrict(''); setNeighborhood(''); setStreet(''); setBuildingNo(''); setFloor(''); setApartmentNo('');
    } catch (err: any) {
      setError(err.message);
    }
  };

  if (!user) return null; // handled by layout

  const districts = getDistricts('İstanbul');
  const neighborhoods = district ? getNeighborhoods('İstanbul', district) : [];

  return (
    <AccountLayout title="Adreslerim">
      <div style={{ 
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '32px',
        backgroundColor: 'var(--bg-color)', padding: '24px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' 
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ 
            backgroundColor: 'rgba(168, 85, 247, 0.1)', color: '#a855f7', 
            padding: '16px', borderRadius: '16px' 
          }}>
            <MapPin size={32} />
          </div>
          <div>
            <h1 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '4px' }}>Adreslerim</h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>Teslimat adreslerinizi yönetin</p>
          </div>
        </div>
        {!isAddingNew && (
          <button onClick={() => setIsAddingNew(true)} className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Plus size={18} /> Yeni Adres Ekle
          </button>
        )}
      </div>

      <div style={{ 
        backgroundColor: 'var(--bg-color)', padding: '32px', borderRadius: 'var(--radius-md)', 
        border: '1px solid var(--border-color)', minHeight: '400px'
      }}>
        {loading ? (
           <p style={{ color: 'var(--text-secondary)', textAlign: 'center' }}>Yükleniyor...</p>
        ) : isAddingNew ? (
          <div className="animate-fade-in" style={{ maxWidth: '600px', margin: '0 auto' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
              <button onClick={() => setIsAddingNew(false)} style={{ color: 'var(--text-secondary)', background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
                <ArrowLeft size={20} />
              </button>
              <h2 style={{ fontSize: '1.25rem' }}>Yeni Adres Ekle</h2>
            </div>

            {error && <div style={{ backgroundColor: 'rgba(255, 71, 71, 0.1)', color: 'var(--brand-primary)', padding: '12px', borderRadius: 'var(--radius-sm)', marginBottom: '16px', fontSize: '0.9rem' }}>{error}</div>}

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <input 
                type="text" placeholder="Adres Başlığı (Ev, İş vb.)" 
                value={title} onChange={(e) => setTitle(e.target.value)}
                style={{ width: '100%', padding: '12px', borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-color)', color: 'var(--text-primary)' }}
              />
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <input type="text" value="Türkiye" disabled style={{ padding: '12px', borderRadius: 'var(--radius-sm)', backgroundColor: 'rgba(0,0,0,0.2)', border: '1px solid var(--border-color)', color: 'var(--text-secondary)' }} />
                <input type="text" value="İstanbul" disabled style={{ padding: '12px', borderRadius: 'var(--radius-sm)', backgroundColor: 'rgba(0,0,0,0.2)', border: '1px solid var(--border-color)', color: 'var(--text-secondary)' }} />
              </div>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <select 
                  value={district} onChange={(e) => { setDistrict(e.target.value); setNeighborhood(''); }}
                  style={{ padding: '12px', borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-color)', color: 'var(--text-primary)', appearance: 'none' }}
                >
                  <option value="">İlçe Seçiniz</option>
                  {districts.map(d => <option key={d} value={d}>{d}</option>)}
                </select>

                <select 
                  value={neighborhood} onChange={(e) => setNeighborhood(e.target.value)}
                  disabled={!district}
                  style={{ padding: '12px', borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-color)', color: 'var(--text-primary)', appearance: 'none', opacity: !district ? 0.5 : 1 }}
                >
                  <option value="">Mahalle Seçiniz</option>
                  {neighborhoods.map(n => <option key={n} value={n}>{n}</option>)}
                </select>
              </div>

              <textarea 
                placeholder="Sokak ve No (Örn: Lale Sokak No: 12)" 
                value={street} onChange={(e) => setStreet(e.target.value)}
                rows={2}
                style={{ width: '100%', padding: '12px', borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-color)', color: 'var(--text-primary)', resize: 'none' }}
              />

              <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr auto 1fr', alignItems: 'center', gap: '8px', backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)', padding: '4px 12px' }}>
                <input 
                  type="number" placeholder="Bina No" value={buildingNo} onChange={(e) => setBuildingNo(e.target.value)}
                  style={{ width: '100%', padding: '8px', backgroundColor: 'transparent', border: 'none', color: 'var(--text-primary)', outline: 'none', textAlign: 'center' }}
                />
                <span style={{ color: 'var(--text-secondary)' }}>/</span>
                <input 
                  type="number" placeholder="Kat" value={floor} onChange={(e) => setFloor(e.target.value)}
                  style={{ width: '100%', padding: '8px', backgroundColor: 'transparent', border: 'none', color: 'var(--text-primary)', outline: 'none', textAlign: 'center' }}
                />
                <span style={{ color: 'var(--text-secondary)' }}>/</span>
                <input 
                  type="number" placeholder="Daire" value={apartmentNo} onChange={(e) => setApartmentNo(e.target.value)}
                  style={{ width: '100%', padding: '8px', backgroundColor: 'transparent', border: 'none', color: 'var(--text-primary)', outline: 'none', textAlign: 'center' }}
                />
              </div>

              <button className="btn btn-primary" onClick={handleSaveAddress} style={{ width: '100%', padding: '14px', marginTop: '8px' }}>
                Kaydet
              </button>
            </div>
          </div>
        ) : addresses.length === 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', textAlign: 'center', minHeight: '300px' }}>
            <div style={{ 
              width: '80px', height: '80px', borderRadius: '50%', backgroundColor: 'var(--bg-surface)', 
              display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px', border: '1px solid var(--border-color)'
            }}>
              <MapPin size={40} color="var(--text-secondary)" />
            </div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '12px' }}>Kayıtlı adresiniz bulunmuyor</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '32px', fontSize: '0.95rem' }}>
              Siparişlerinizin teslimatı için adres ekleyebilirsiniz.
            </p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
            {addresses.map(addr => (
              <div key={addr.id} style={{ 
                border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', padding: '20px',
                backgroundColor: 'var(--bg-surface)', position: 'relative'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px', borderBottom: '1px solid var(--border-color)', paddingBottom: '12px' }}>
                  <div style={{ backgroundColor: 'rgba(168, 85, 247, 0.1)', color: '#a855f7', padding: '8px', borderRadius: '8px' }}>
                    <MapPin size={20} />
                  </div>
                  <div style={{ fontWeight: '600', fontSize: '1.1rem' }}>{addr.title}</div>
                </div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.5' }}>
                  {addr.fullAddress}
                </div>
                <button 
                  onClick={() => handleDeleteAddress(addr.id)}
                  style={{ position: 'absolute', top: '24px', right: '20px', background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', transition: 'color 0.2s' }}
                  onMouseEnter={(e) => e.currentTarget.style.color = 'var(--brand-primary)'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}
                >
                  <Trash2 size={20} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
      <style>{`
        input[type=number]::-webkit-inner-spin-button, 
        input[type=number]::-webkit-outer-spin-button { 
          -webkit-appearance: none; 
          margin: 0; 
        }
        input[type=number] {
          -moz-appearance: textfield;
        }
      `}</style>
    </AccountLayout>
  );
}
