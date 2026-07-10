'use client';

import { Product } from '@/data/products';
import { useCartStore } from '@/store/useCartStore';
import { X, Check } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'react-hot-toast';

interface ProductOptionsModalProps {
  product: Product;
  isOpen: boolean;
  onClose: () => void;
  editingItem?: any;
}

export default function ProductOptionsModal({ product, isOpen, onClose, editingItem }: ProductOptionsModalProps) {
  const { addItem, updateItem } = useCartStore(state => ({ addItem: state.addItem, updateItem: state.updateItem }));
  
  const [selectedWeight, setSelectedWeight] = useState(editingItem?.selectedWeight || product.weightOptions?.[0] || null);
  const [removedIngredients, setRemovedIngredients] = useState<string[]>(editingItem?.removedIngredients || []);

  if (!isOpen) return null;

  const handleToggleIngredient = (ingredient: string) => {
    setRemovedIngredients(prev => 
      prev.includes(ingredient) ? prev.filter(i => i !== ingredient) : [...prev, ingredient]
    );
  };

  const handleAddToCart = () => {
    if (editingItem) {
      updateItem(editingItem.cartItemId, product, {
        selectedWeight: selectedWeight || undefined,
        removedIngredients: removedIngredients.length > 0 ? removedIngredients : undefined
      });
    } else {
      addItem(product, {
        selectedWeight: selectedWeight || undefined,
        removedIngredients: removedIngredients.length > 0 ? removedIngredients : undefined
      });
    }
    onClose();
    
    // Toast notification
    toast.success(
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <span style={{ fontWeight: 'bold' }}>{editingItem ? 'Sepet Güncellendi' : 'Sepete Eklendi'}</span>
        <span style={{ fontSize: '0.9em', color: '#666' }}>
          {product.name} {selectedWeight ? `(${selectedWeight.label})` : ''} {editingItem ? 'güncellendi' : 'sepete eklendi'}.
        </span>
      </div>,
      {
        duration: 3000,
        style: {
          border: '1px solid #4ade80',
          padding: '16px',
          color: '#333',
        },
        iconTheme: {
          primary: '#4ade80',
          secondary: '#FFFAEE',
        },
      }
    );
  };

  const finalPrice = selectedWeight ? product.price * selectedWeight.ratio : product.price;

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center',
      backgroundColor: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)'
    }}>
      <div className="glass-panel" style={{ width: '100%', maxWidth: '500px', padding: '32px', position: 'relative', display: 'flex', flexDirection: 'column', maxHeight: '90vh' }}>
        <button onClick={onClose} style={{ position: 'absolute', top: '16px', right: '16px', color: 'var(--text-secondary)' }}>
          <X size={24} />
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
          <div style={{ fontSize: '3rem' }}>{product.imagePlaceholder}</div>
          <div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 600 }}>{product.name}</h2>
            <div style={{ color: 'var(--brand-secondary)', fontWeight: 600, fontSize: '1.25rem' }}>₺{finalPrice}</div>
          </div>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', paddingRight: '8px', marginBottom: '24px' }}>
          {product.weightOptions && product.weightOptions.length > 0 && (
            <div style={{ marginBottom: '24px' }}>
              <h3 style={{ fontSize: '1.1rem', marginBottom: '12px', color: 'var(--text-primary)' }}>Gramaj Seçiniz</h3>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                {product.weightOptions.map(option => (
                  <button
                    key={option.label}
                    onClick={() => setSelectedWeight(option)}
                    style={{
                      padding: '12px 24px',
                      borderRadius: 'var(--radius-sm)',
                      border: `1px solid ${selectedWeight?.label === option.label ? 'var(--brand-primary)' : 'var(--border-color)'}`,
                      backgroundColor: selectedWeight?.label === option.label ? 'rgba(255, 71, 71, 0.05)' : 'transparent',
                      color: selectedWeight?.label === option.label ? 'var(--brand-primary)' : 'var(--text-primary)',
                      fontWeight: selectedWeight?.label === option.label ? 600 : 400,
                      cursor: 'pointer',
                      transition: 'all 0.2s'
                    }}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {product.removableIngredients && product.removableIngredients.length > 0 && (
            <div>
              <h3 style={{ fontSize: '1.1rem', marginBottom: '4px', color: 'var(--text-primary)' }}>Malzemeler</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '12px' }}>Lütfen çıkarmak istediğiniz malzemeleri seçiniz.</p>
              
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '12px' }}>
                {product.removableIngredients.map(ingredient => {
                  const isRemoved = removedIngredients.includes(ingredient);
                  return (
                    <div
                      key={ingredient}
                      onClick={() => handleToggleIngredient(ingredient)}
                      style={{
                        padding: '12px',
                        borderRadius: 'var(--radius-sm)',
                        border: `1px solid ${isRemoved ? 'var(--brand-secondary)' : 'var(--border-color)'}`,
                        backgroundColor: isRemoved ? 'rgba(255, 171, 0, 0.05)' : 'transparent',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        cursor: 'pointer',
                        transition: 'all 0.2s'
                      }}
                    >
                      <span style={{ color: isRemoved ? 'var(--brand-secondary)' : 'var(--text-primary)', fontWeight: isRemoved ? 600 : 400 }}>
                        {ingredient}
                      </span>
                      {isRemoved && <X size={16} color="var(--brand-secondary)" />}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
          
          {(!product.weightOptions?.length && !product.removableIngredients?.length) && (
             <p style={{ color: 'var(--text-secondary)' }}>Bu ürün için ek seçenek bulunmamaktadır.</p>
          )}
        </div>

        <button 
          onClick={handleAddToCart}
          className="btn btn-primary" 
          style={{ width: '100%', padding: '16px', fontSize: '1.1rem' }}
        >
          {editingItem ? 'Kaydet' : 'Sepete Ekle'} - ₺{finalPrice}
        </button>
      </div>
    </div>
  );
}
