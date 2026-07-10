'use client';

import { useCartStore } from '@/store/useCartStore';
import { useAuthStore } from '@/store/useAuthStore';
import { X, Plus, Minus, ShoppingCart, Trash2, Edit2 } from 'lucide-react';
import { useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import CheckoutModal from './CheckoutModal';
import ProductOptionsModal from './ProductOptionsModal';
import ConfirmationModal from './ConfirmationModal';

export default function CartDrawer() {
  const { items, isDrawerOpen, setDrawerOpen, updateQuantity, removeItem } = useCartStore();
  const { user } = useAuthStore();
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [editingItem, setEditingItem] = useState<any>(null);
  const [itemToDelete, setItemToDelete] = useState<string | null>(null);
  const pathname = usePathname();
  const router = useRouter();

  const total = items.reduce((sum, item) => sum + item.finalPrice * item.quantity, 0);
  
  const isAdminOrCourier = pathname?.startsWith('/admin') || pathname?.startsWith('/kurye');

  if (isAdminOrCourier) return null;

  if (!isDrawerOpen) {
    if (pathname === '/') return null;

    return (
      <button 
        onClick={() => setDrawerOpen(true)}
        style={{
          position: 'fixed', bottom: '24px', right: '24px',
          width: '64px', height: '64px', borderRadius: '50%',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          zIndex: 40,
        }}
        className="btn-primary"
      >
        <ShoppingCart size={24} />
        {items.length > 0 && (
          <span style={{
            position: 'absolute', top: '-4px', right: '-4px',
            background: 'white', color: 'var(--brand-primary)',
            width: '24px', height: '24px', borderRadius: '50%',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '0.8rem', fontWeight: 'bold'
          }}>
            {items.length}
          </span>
        )}
      </button>
    );
  }

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 50, display: 'flex', justifyContent: 'flex-end',
      backgroundColor: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)'
    }}>
      <div style={{
        width: '100%', maxWidth: '400px', height: '100%',
        backgroundColor: 'var(--bg-surface)', borderLeft: '1px solid var(--border-color)',
        display: 'flex', flexDirection: 'column',
        boxShadow: 'var(--shadow-md)',
        animation: 'slideIn 0.3s forwards'
      }}>
        <div style={{ padding: '24px', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: '600' }}>Sepetiniz</h2>
          <button onClick={() => setDrawerOpen(false)} style={{ color: 'var(--text-secondary)' }}><X size={24} /></button>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {items.length === 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', marginTop: '40px' }}>
              <div style={{ width: '80px', height: '80px', borderRadius: '50%', backgroundColor: 'var(--bg-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
                <ShoppingCart size={40} color="var(--text-secondary)" />
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '8px' }}>Sepetiniz boş</h3>
              <p style={{ color: 'var(--text-secondary)', textAlign: 'center', fontSize: '0.95rem' }}>Lezzetli ürünlerimizi inceleyip sepetinize ekleyebilirsiniz.</p>
              <button 
                onClick={() => { setDrawerOpen(false); router.push('/restaurant'); }}
                className="btn btn-primary" 
                style={{ marginTop: '24px', padding: '12px 24px' }}
              >
                Menüye Göz At
              </button>
            </div>
          ) : (
            items.map(item => (
              <div key={item.cartItemId} style={{ display: 'flex', gap: '16px', alignItems: 'center', backgroundColor: 'var(--bg-color)', padding: '12px', borderRadius: 'var(--radius-sm)' }}>
                <div style={{ fontSize: '2rem' }}>{item.imagePlaceholder}</div>
                <div style={{ flex: 1 }}>
                  <h4 style={{ fontWeight: '500', marginBottom: '4px' }}>{item.name}</h4>
                  {item.selectedWeight && <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Gramaj: {item.selectedWeight.label}</div>}
                  {item.removedIngredients && item.removedIngredients.length > 0 && <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Çıkarılanlar: {item.removedIngredients.join(', ')}</div>}
                  <div style={{ color: 'var(--brand-secondary)', fontWeight: '600' }}>₺{item.finalPrice}</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: 'var(--bg-surface)', borderRadius: 'var(--radius-full)', padding: '4px' }}>
                  <button onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)} style={{ padding: '4px', color: 'var(--text-secondary)' }}><Minus size={16} /></button>
                  <span style={{ width: '20px', textAlign: 'center', fontWeight: '500' }}>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)} style={{ padding: '4px', color: 'var(--text-primary)' }}><Plus size={16} /></button>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <button 
                    onClick={() => setItemToDelete(item.cartItemId)} 
                    style={{ padding: '8px', color: 'var(--brand-primary)', backgroundColor: 'rgba(255, 71, 71, 0.1)', borderRadius: 'var(--radius-sm)', border: 'none', cursor: 'pointer', transition: 'all 0.2s' }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = 'var(--brand-primary)';
                      e.currentTarget.style.color = 'white';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'rgba(255, 71, 71, 0.1)';
                      e.currentTarget.style.color = 'var(--brand-primary)';
                    }}
                    title="Sil"
                  >
                    <Trash2 size={16} />
                  </button>
                  <button 
                    onClick={() => {
                      setEditingItem(item);
                    }} 
                    style={{ padding: '8px', color: 'var(--text-primary)', backgroundColor: 'var(--bg-surface)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)', cursor: 'pointer', transition: 'all 0.2s' }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = 'var(--bg-color)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'var(--bg-surface)';
                    }}
                    title="Düzenle"
                  >
                    <Edit2 size={16} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <div style={{ padding: '24px', borderTop: '1px solid var(--border-color)', backgroundColor: 'var(--bg-color)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px', fontSize: '1.25rem', fontWeight: '600' }}>
            <span>Toplam</span>
            <span style={{ color: 'var(--brand-primary)' }}>₺{total}</span>
          </div>
          <button 
            disabled={items.length === 0}
            className="btn btn-primary" 
            style={{ width: '100%', padding: '16px', opacity: items.length === 0 ? 0.5 : 1, cursor: items.length === 0 ? 'not-allowed' : 'pointer' }}
            onClick={() => {
              if (!user) {
                setDrawerOpen(false);
                router.push('/login?redirect=checkout');
              } else {
                setIsCheckingOut(true);
              }
            }}
          >
            Siparişi Tamamla (Kapıda Ödeme)
          </button>
        </div>
      </div>
      
      {isCheckingOut && <CheckoutModal onClose={() => setIsCheckingOut(false)} />}
      
      {editingItem && (
        <ProductOptionsModal 
          product={editingItem} 
          isOpen={true} 
          onClose={() => setEditingItem(null)} 
          editingItem={editingItem}
        />
      )}

      <ConfirmationModal 
        isOpen={!!itemToDelete}
        onClose={() => setItemToDelete(null)}
        onConfirm={() => {
          if (itemToDelete) removeItem(itemToDelete);
        }}
        title="Ürünü Sil"
        message="Bu ürünü sepetinizden kaldırmak istediğinize emin misiniz?"
        confirmText="Sil"
        cancelText="İptal"
      />
      
      <style>{`
        @keyframes slideIn {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
      `}</style>
    </div>
  );
}
