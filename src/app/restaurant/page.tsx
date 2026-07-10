'use client';

import { products } from '@/data/products';
import ProductCard from '@/components/ProductCard';
import Link from 'next/link';
import { Check, ArrowLeft } from 'lucide-react';
import { useState } from 'react';

export default function RestaurantPage() {
  const restaurantProducts = products.filter(p => p.category === 'restaurant');
  const categories = Array.from(new Set(restaurantProducts.map(p => p.subCategory)));
  
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const scrollToCategory = (cat: string) => {
    setActiveCategory(cat);
    const el = document.getElementById(`category-${cat}`);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <div className="container" style={{ paddingTop: '40px', paddingBottom: '80px' }}>
      <header style={{ display: 'flex', alignItems: 'center', marginBottom: '40px', gap: '16px' }}>
        <Link href="/" style={{ color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '8px', transition: 'color 0.2s' }} className="hover:text-white">
          <ArrowLeft size={20} />
          Ana Sayfa
        </Link>
      </header>
      
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '3rem', color: 'var(--brand-primary)', marginBottom: '8px' }}>Restaurant Menüsü</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>Özel tariflerle hazırlanan nefis lezzetler</p>
      </div>

      <div style={{ 
        display: 'flex', overflowX: 'auto', gap: '16px', paddingBottom: '24px', marginBottom: '40px',
        scrollbarWidth: 'none', msOverflowStyle: 'none'
      }}>
        <style>{`
          div::-webkit-scrollbar { display: none; }
        `}</style>
        {categories.map(cat => {
          const isSelected = activeCategory === cat;
          const categoryProducts = restaurantProducts.filter(p => p.subCategory === cat);
          
          return (
            <button
              key={cat}
              onClick={() => scrollToCategory(cat)}
              style={{
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                minWidth: '160px',
                width: '160px',
                borderRadius: '16px',
                border: `2px solid ${isSelected ? '#eab308' : 'var(--border-color)'}`,
                backgroundColor: 'white',
                overflow: 'hidden',
                cursor: 'pointer',
                transition: 'all 0.2s',
                textAlign: 'left',
                padding: 0,
                boxShadow: isSelected ? '0 8px 16px rgba(234, 179, 8, 0.15)' : '0 4px 6px rgba(0,0,0,0.05)'
              }}
            >
              {isSelected && (
                <div style={{
                  position: 'absolute',
                  top: '8px',
                  right: '8px',
                  width: '28px',
                  height: '28px',
                  borderRadius: '50%',
                  backgroundColor: '#eab308',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  zIndex: 10
                }}>
                  <Check size={16} strokeWidth={3} />
                </div>
              )}

              <div style={{ width: '100%', height: '120px', backgroundColor: '#f0f0f0', overflow: 'hidden' }}>
                <img 
                  src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop" 
                  alt={cat}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>

              <div style={{ padding: '12px' }}>
                <div style={{ fontSize: '1rem', fontWeight: 700, color: isSelected ? '#eab308' : '#333', marginBottom: '4px', textTransform: 'uppercase' }}>
                  {cat}
                </div>
                <div style={{ fontSize: '0.9rem', color: '#666' }}>
                  {categoryProducts.length} ürün
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '48px' }}>
        {categories.map(cat => {
          const categoryProducts = restaurantProducts.filter(p => p.subCategory === cat);
          if (categoryProducts.length === 0) return null;
          
          return (
            <div key={cat} id={`category-${cat}`}>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '24px', color: 'var(--text-primary)', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px' }}>
                {cat}
              </h2>
              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', 
                gap: '24px' 
              }}>
                {categoryProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
