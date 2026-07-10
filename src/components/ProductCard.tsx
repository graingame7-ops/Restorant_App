'use client';

import { Product } from '@/data/products';
import { useCartStore } from '@/store/useCartStore';
import { Plus } from 'lucide-react';
import { useState } from 'react';
import ProductOptionsModal from './ProductOptionsModal';
import { toast } from 'react-hot-toast';

export default function ProductCard({ product }: { product: Product }) {
  const addItem = useCartStore((state) => state.addItem);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const hasOptions = (product.weightOptions && product.weightOptions.length > 0) || 
                     (product.removableIngredients && product.removableIngredients.length > 0);

  const handleAddToCart = () => {
    if (hasOptions) {
      setIsModalOpen(true);
    } else {
      addItem(product);
      // Toast notification
      toast.success(
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontWeight: 'bold' }}>Sepete Eklendi</span>
          <span style={{ fontSize: '0.9em', color: '#666' }}>
            {product.name} (1 adet) sepete eklendi.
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
    }
  };

  return (
    <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden', transition: 'transform 0.3s' }}>
      <div style={{ height: '200px', backgroundColor: '#111', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '5rem' }}>
        {product.imagePlaceholder}
      </div>
      <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', flex: 1 }}>
        <div style={{ marginBottom: '12px' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--text-primary)' }}>{product.name}</h3>
        </div>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '24px', flex: 1 }}>
          {product.description}
        </p>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
          <span style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--brand-secondary)' }}>₺{product.price}</span>
          <button 
            onClick={handleAddToCart}
            style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              width: '44px', height: '44px', borderRadius: '50%',
              backgroundColor: 'var(--brand-primary)', color: 'white',
              border: 'none', cursor: 'pointer', transition: 'all 0.2s',
              boxShadow: '0 4px 12px rgba(255, 71, 71, 0.3)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'scale(1.05)';
              e.currentTarget.style.backgroundColor = '#ff2a2a';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
              e.currentTarget.style.backgroundColor = 'var(--brand-primary)';
            }}
          >
            <Plus size={24} />
          </button>
        </div>
      </div>

      <ProductOptionsModal 
        product={product} 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </div>
  );
}
