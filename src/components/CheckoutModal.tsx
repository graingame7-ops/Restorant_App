'use client';

import { useState, useEffect } from 'react';
import { useAuthStore } from '@/store/useAuthStore';
import { useCartStore } from '@/store/useCartStore';
import { X, Plus, MapPin, Trash2, ArrowLeft } from 'lucide-react';
import { getDistricts, getNeighborhoods } from '@/data/locations';

interface CheckoutModalProps {
  onClose: () => void;
}

interface Address {
  id: string;
  title: string;
  fullAddress: string;
}

export default function CheckoutModal({ onClose }: CheckoutModalProps) {
  const { user } = useAuthStore();
  const { items, clearCart, setDrawerOpen } = useCartStore();
  
  const [step, setStep] = useState<'ADDRESS' | 'SUCCESS'>('ADDRESS');
  
  const fullName = user?.fullName || '';
  const phone = user?.phone || '';
  
  // Address State
  const [savedAddresses, setSavedAddresses] = useState<Address[]>([]);
  const [selectedAddressId, setSelectedAddressId] = useState<string | null>(null);
  const [isAddingNew, setIsAddingNew] = useState(false);
  
  // Order Note
  const [orderNote, setOrderNote] = useState('');
  
  // New Address Form
  const [title, setTitle] = useState('');
  const [district, setDistrict] = useState('');
  const [neighborhood, setNeighborhood] = useState('');
  const [street, setStreet] = useState('');
  const [buildingNo, setBuildingNo] = useState('');
  const [floor, setFloor] = useState('');
  const [apartmentNo, setApartmentNo] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const constructFullAddress = () => {
    return `${street}, Bina: ${buildingNo}, Kat: ${floor}, Daire: ${apartmentNo}, ${neighborhood}, ${district}, İstanbul, Türkiye`;
  };

  useEffect(() => {
    if (phone) {
      setLoading(true);
      fetch(`/api/address?phone=${encodeURIComponent(phone)}`)
        .then(res => res.json())
        .then(data => {
          if (data.addresses && data.addresses.length > 0) {
            setSavedAddresses(data.addresses);
            setSelectedAddressId(data.addresses[0].id);
          } else {
            setIsAddingNew(true);
          }
        })
        .catch(err => console.error(err))
        .finally(() => setLoading(false));
    } else {
      setIsAddingNew(true);
    }
  }, [phone]);

  const handleDeleteAddress = async (e: React.MouseEvent, addressId: string) => {
    e.stopPropagation();
    try {
      const res = await fetch(`/api/address?id=${addressId}`, { method: 'DELETE' });
      if (res.ok) {
        setSavedAddresses(prev => prev.filter(a => a.id !== addressId));
        if (selectedAddressId === addressId) {
          setSelectedAddressId(null);
        }
        if (savedAddresses.length <= 1) {
          setIsAddingNew(true);
        }
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmitOrder = async () => {
    setLoading(true);
    setError('');

    try {
      let finalAddress = '';

      if (isAddingNew || savedAddresses.length === 0) {
        if (!title || !district || !neighborhood || !street || !buildingNo || !floor || !apartmentNo) {
          throw new Error('Lütfen tüm adres alanlarını doldurunuz.');
        }

        const fullAddr = constructFullAddress();
        
        // Save new address
        const addrRes = await fetch('/api/address', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            phone, fullName, title, district, neighborhood, street, buildingNo, floor, apartmentNo, fullAddress: fullAddr
          })
        });
        
        if (!addrRes.ok) throw new Error('Adres kaydedilemedi.');
        const newAddressData = await addrRes.json();
        
        finalAddress = fullAddr;
        
        if (newAddressData.address) {
          setSavedAddresses(prev => [...prev, newAddressData.address]);
          setSelectedAddressId(newAddressData.address.id);
        }
        setIsAddingNew(false);
        setTitle(''); setStreet(''); setBuildingNo(''); setFloor(''); setApartmentNo('');
      } else {
        const selected = savedAddresses.find(a => a.id === selectedAddressId);
        if (!selected) throw new Error('Lütfen bir adres seçiniz.');
        finalAddress = selected.fullAddress;
      }

      const total = items.reduce((sum, i) => sum + i.finalPrice * i.quantity, 0);

      const response = await fetch('/api/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          phone,
          address: finalAddress,
          items,
          total,
          note: orderNote
        }),
      });
      
      if (!response.ok) throw new Error('Sipariş oluşturulamadı');
      
      setStep('SUCCESS');
      clearCart();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const districts = getDistricts('İstanbul');
  const neighborhoods = district ? getNeighborhoods('İstanbul', district) : [];

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center',
      backgroundColor: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)'
    }}>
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
      <div className="glass-panel" style={{ 
        width: '100%', maxWidth: step === 'ADDRESS' ? '600px' : '400px', 
        maxHeight: '90vh', overflowY: 'auto',
        padding: '32px', position: 'relative',
        transition: 'max-width 0.3s ease'
      }}>
        <button onClick={onClose} style={{ position: 'absolute', top: '16px', right: '16px', color: 'var(--text-secondary)' }}>
          <X size={24} />
        </button>

        {error && <div style={{ backgroundColor: 'rgba(255, 71, 71, 0.1)', color: 'var(--brand-primary)', padding: '12px', borderRadius: 'var(--radius-sm)', marginBottom: '16px', fontSize: '0.9rem' }}>{error}</div>}

        {step === 'ADDRESS' && (
          <div className="animate-fade-in">
            <h2 style={{ fontSize: '1.5rem', marginBottom: '8px' }}>Teslimat Adresi</h2>
            
            {savedAddresses.length > 0 && !isAddingNew && (
              <div style={{ marginBottom: '24px' }}>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '12px', fontSize: '0.9rem' }}>Kayıtlı adreslerinizden birini seçin:</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {savedAddresses.map(addr => (
                    <div 
                      key={addr.id} 
                      onClick={() => setSelectedAddressId(addr.id)}
                      style={{ 
                        padding: '16px', borderRadius: 'var(--radius-sm)', 
                        border: `1px solid ${selectedAddressId === addr.id ? 'var(--brand-primary)' : 'var(--border-color)'}`,
                        backgroundColor: selectedAddressId === addr.id ? 'rgba(255, 71, 71, 0.05)' : 'transparent',
                        cursor: 'pointer', display: 'flex', gap: '12px', alignItems: 'flex-start'
                      }}
                    >
                      <MapPin color={selectedAddressId === addr.id ? 'var(--brand-primary)' : 'var(--text-secondary)'} />
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 600, color: selectedAddressId === addr.id ? 'var(--brand-primary)' : 'var(--text-primary)' }}>{addr.title}</div>
                        <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '4px' }}>{addr.fullAddress}</div>
                      </div>
                      <button 
                        onClick={(e) => handleDeleteAddress(e, addr.id)}
                        style={{
                          background: 'none', border: 'none', cursor: 'pointer', padding: '4px',
                          color: 'var(--text-secondary)', transition: 'color 0.2s',
                          display: 'flex', alignItems: 'center', justifyContent: 'center'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.color = 'var(--brand-primary)'}
                        onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}
                        title="Adresi Sil"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  ))}
                  
                  <button 
                    onClick={() => setIsAddingNew(true)}
                    style={{ 
                      padding: '16px', borderRadius: 'var(--radius-sm)', border: '1px dashed var(--brand-secondary)',
                      color: 'var(--brand-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', cursor: 'pointer', backgroundColor: 'transparent'
                    }}
                  >
                    <Plus size={18} /> Yeni Adres Ekle
                  </button>
                </div>
              </div>
            )}

            {(isAddingNew || savedAddresses.length === 0) && (
              <div style={{ marginBottom: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {savedAddresses.length > 0 && (
                  <button onClick={() => setIsAddingNew(false)} style={{ 
                    color: 'var(--text-secondary)', fontSize: '0.9rem', textAlign: 'left', marginBottom: '8px',
                    display: 'flex', alignItems: 'center', gap: '6px', background: 'none', border: 'none', cursor: 'pointer', padding: '0',
                    transition: 'color 0.2s'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = 'white'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}>
                    <ArrowLeft size={16} /> Kayıtlı Adreslere Dön
                  </button>
                )}
                
                <input 
                  type="text" placeholder="Adres Başlığı (Ev, İş vb.)" 
                  value={title} onChange={(e) => setTitle(e.target.value)}
                  style={{ width: '100%', padding: '12px', borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-color)', color: 'var(--text-primary)' }}
                />
                
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  <input type="text" value="Türkiye" disabled style={{ padding: '12px', borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-color)', color: 'var(--text-secondary)' }} />
                  <input type="text" value="İstanbul" disabled style={{ padding: '12px', borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-color)', color: 'var(--text-secondary)' }} />
                </div>
                
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  <select 
                    value={district} onChange={(e) => { setDistrict(e.target.value); setNeighborhood(''); }}
                    style={{ padding: '12px', borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-color)', color: 'var(--text-primary)', appearance: 'none' }}
                  >
                    <option value="">İlçe Seçiniz</option>
                    {districts.map(d => <option key={d} value={d}>{d}</option>)}
                  </select>

                  <select 
                    value={neighborhood} onChange={(e) => setNeighborhood(e.target.value)}
                    disabled={!district}
                    style={{ padding: '12px', borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-color)', color: 'var(--text-primary)', appearance: 'none', opacity: !district ? 0.5 : 1 }}
                  >
                    <option value="">Mahalle Seçiniz</option>
                    {neighborhoods.map(n => <option key={n} value={n}>{n}</option>)}
                  </select>
                </div>

                <textarea 
                  placeholder="Sokak ve No (Örn: Lale Sokak No: 12)" 
                  value={street} onChange={(e) => setStreet(e.target.value)}
                  rows={2}
                  style={{ width: '100%', padding: '12px', borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-color)', color: 'var(--text-primary)', resize: 'none' }}
                />

                <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr auto 1fr', alignItems: 'center', gap: '8px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)', padding: '4px 12px' }}>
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
              </div>
            )}
            
            {!(isAddingNew || savedAddresses.length === 0) && (
              <div style={{ marginBottom: '24px' }}>
                <textarea 
                  placeholder="Sipariş Notu (İsteğe Bağlı)" 
                  value={orderNote} onChange={(e) => setOrderNote(e.target.value)}
                  rows={2}
                  style={{ width: '100%', padding: '12px', borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-color)', color: 'var(--text-primary)', resize: 'none' }}
                />
              </div>
            )}
            
            <button className="btn btn-primary" onClick={handleSubmitOrder} disabled={loading} style={{ width: '100%', padding: '16px' }}>
              {loading ? 'İşleniyor...' : 'Siparişi Onayla'}
            </button>
          </div>
        )}

        {step === 'SUCCESS' && (
          <div className="animate-fade-in" style={{ textAlign: 'center', padding: '16px 0' }}>
            <div style={{ fontSize: '4rem', marginBottom: '16px' }}>🎉</div>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '8px', color: '#4ade80' }}>Siparişiniz Alındı!</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '24px', fontSize: '0.9rem' }}>Siparişiniz en kısa sürede adresinize teslim edilecektir. Bizi tercih ettiğiniz için teşekkürler!</p>
            <button className="btn btn-secondary" onClick={() => { onClose(); setDrawerOpen(false); }} style={{ width: '100%' }}>Kapat</button>
          </div>
        )}

      </div>
    </div>
  );
}
