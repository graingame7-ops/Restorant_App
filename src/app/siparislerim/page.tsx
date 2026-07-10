'use client';

import { useState, useEffect } from 'react';
import { useAuthStore } from '@/store/useAuthStore';
import { ShoppingBag, Search, Clock, ChevronDown } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import AccountLayout from '@/components/AccountLayout';

interface Order {
  id: string;
  total: number;
  items: string; // JSON string
  status: string;
  createdAt: string;
}

export default function SiparislerimPage() {
  const { user } = useAuthStore();
  const router = useRouter();
  
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedOrderId, setExpandedOrderId] = useState<string | null>(null);

  useEffect(() => {
    if (user?.phone) {
      fetchOrders();
    } else {
      setLoading(false);
    }
  }, [user]);

  const fetchOrders = async () => {
    try {
      const res = await fetch(`/api/order/user?phone=${encodeURIComponent(user?.phone || '')}`);
      if (res.ok) {
        const data = await res.json();
        setOrders(data.orders || []);
      }
    } catch (error) {
      console.error("Failed to fetch orders:", error);
    } finally {
      setLoading(false);
    }
  };

  if (!user) return null; // handled by layout

  return (
    <AccountLayout title="Siparişlerim">
      <div style={{ 
        display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '24px',
        backgroundColor: 'var(--bg-color)', padding: '20px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)'
      }}>
        <div>
          <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '600', color: 'var(--text-secondary)', marginBottom: '8px', textTransform: 'uppercase' }}>Arama</label>
          <div style={{ position: 'relative' }}>
            <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
            <input type="text" placeholder="Sipariş no, ürün..." style={{ width: '100%', padding: '10px 12px 10px 36px', borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-color)', color: 'var(--text-primary)' }} />
          </div>
        </div>
        
        <div>
          <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '600', color: 'var(--text-secondary)', marginBottom: '8px', textTransform: 'uppercase' }}>Durum</label>
          <select style={{ width: '100%', padding: '10px 12px', borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-color)', color: 'var(--text-primary)', appearance: 'none' }}>
            <option>Tüm Siparişler</option>
          </select>
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '600', color: 'var(--text-secondary)', marginBottom: '8px', textTransform: 'uppercase' }}>Zaman</label>
          <select style={{ width: '100%', padding: '10px 12px', borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-color)', color: 'var(--text-primary)', appearance: 'none' }}>
            <option>Tüm Zamanlar</option>
          </select>
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: '600', color: 'var(--text-secondary)', marginBottom: '8px', textTransform: 'uppercase' }}>Sıralama</label>
          <select style={{ width: '100%', padding: '10px 12px', borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-color)', color: 'var(--text-primary)', appearance: 'none' }}>
            <option>En Yeni</option>
          </select>
        </div>
      </div>

      <div style={{ 
        backgroundColor: 'var(--bg-color)', padding: '40px', borderRadius: 'var(--radius-md)', 
        border: '1px solid var(--border-color)', minHeight: '400px', display: 'flex', flexDirection: 'column'
      }}>
        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', flex: 1 }}>
            <p style={{ color: 'var(--text-secondary)' }}>Yükleniyor...</p>
          </div>
        ) : orders.length === 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flex: 1, textAlign: 'center' }}>
            <div style={{ 
              width: '80px', height: '80px', borderRadius: '50%', backgroundColor: 'var(--bg-surface)', 
              display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px', border: '1px solid var(--border-color)'
            }}>
              <ShoppingBag size={40} color="var(--text-secondary)" />
            </div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '12px' }}>Henüz hiç sipariş vermediniz</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '32px', fontSize: '0.95rem' }}>
              Menümüze göz atarak hemen ilk siparişinizi oluşturabilirsiniz.
            </p>
            <Link href="/restaurant" className="btn btn-primary" style={{ padding: '12px 32px' }}>
              Menüye Göz At
            </Link>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {orders.map(order => {
              let parsedItems = [];
              try {
                parsedItems = JSON.parse(order.items || '[]');
              } catch (e) {}

              return (
              <div key={order.id} style={{ 
                border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--bg-surface)', overflow: 'hidden',
                transition: 'all 0.3s ease',
                boxShadow: expandedOrderId === order.id ? 'var(--shadow-md)' : 'var(--shadow-sm)'
              }}>
                <div style={{ padding: '24px 28px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '12px' }}>
                      <span 
                        onClick={() => {
                          navigator.clipboard.writeText(order.id);
                          // Optional: Toast message can be added here if there's a global toast system.
                          alert('Sipariş numarası kopyalandı!');
                        }}
                        style={{ fontWeight: '700', fontSize: '1.1rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}
                        title="Kopyalamak için tıklayın"
                      >
                        #{order.id.slice(-6).toUpperCase()}
                      </span>
                      <span style={{ backgroundColor: 'rgba(255, 157, 0, 0.1)', color: 'var(--brand-secondary)', padding: '6px 12px', borderRadius: 'var(--radius-full)', fontSize: '0.85rem', fontWeight: '600' }}>
                        {order.status}
                      </span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                      <Clock size={16} /> {new Date(order.createdAt).toLocaleString('tr-TR')}
                    </div>
                  </div>
                  <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '12px' }}>
                    <div style={{ fontSize: '1.4rem', fontWeight: '800', color: 'var(--brand-primary)', letterSpacing: '-0.5px' }}>
                      ₺{order.total.toFixed(2)}
                    </div>
                    <button 
                      onClick={() => setExpandedOrderId(expandedOrderId === order.id ? null : order.id)}
                      className="btn btn-secondary"
                      style={{ fontSize: '0.9rem', padding: '8px 16px', borderRadius: 'var(--radius-full)' }}
                    >
                      {expandedOrderId === order.id ? 'Detayları Gizle' : 'Detayları Gör'} 
                      <ChevronDown size={16} style={{ transform: expandedOrderId === order.id ? 'rotate(180deg)' : 'none', transition: 'transform 0.3s ease' }} />
                    </button>
                  </div>
                </div>
                
                <div style={{ 
                  maxHeight: expandedOrderId === order.id ? '1000px' : '0', 
                  opacity: expandedOrderId === order.id ? 1 : 0, 
                  overflow: 'hidden', 
                  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)' 
                }}>
                  <div style={{ padding: '0 28px 28px 28px', borderTop: '1px solid var(--border-color)' }}>
                    <h4 style={{ fontSize: '1.05rem', fontWeight: '700', marginBottom: '16px', marginTop: '20px', color: 'var(--text-primary)' }}>Sipariş İçeriği</h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      {parsedItems.map((item: any, idx: number) => (
                        <div key={idx} style={{ 
                          display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)', fontSize: '0.95rem',
                          backgroundColor: 'var(--bg-color)', padding: '12px 16px', borderRadius: 'var(--radius-sm)'
                        }}>
                          <div>
                            <span style={{ color: 'var(--text-primary)', fontWeight: '700', marginRight: '8px' }}>{item.quantity}x</span> 
                            <span style={{ fontWeight: '500' }}>{item.name}</span>
                            {item.removedIngredients && item.removedIngredients.length > 0 && (
                              <div style={{ fontSize: '0.85rem', marginTop: '6px', color: 'var(--brand-primary)', fontWeight: '500' }}>
                                - Çıkarılanlar: {item.removedIngredients.join(', ')}
                              </div>
                            )}
                          </div>
                          <div style={{ color: 'var(--text-primary)', fontWeight: '600' }}>₺{(item.finalPrice * item.quantity).toFixed(2)}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )})}
          </div>
        )}
      </div>
    </AccountLayout>
  );
}
