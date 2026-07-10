'use client';

import { X, AlertTriangle } from 'lucide-react';

interface ConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  type?: 'danger' | 'warning' | 'info';
}

export default function ConfirmationModal({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmText = 'Onayla',
  cancelText = 'İptal',
  type = 'danger'
}: ConfirmationModalProps) {
  if (!isOpen) return null;

  const getIconAndColor = () => {
    switch (type) {
      case 'danger':
        return { icon: <AlertTriangle size={24} />, color: 'var(--brand-primary)', bg: 'rgba(255, 71, 71, 0.1)' };
      case 'warning':
        return { icon: <AlertTriangle size={24} />, color: '#f59e0b', bg: 'rgba(245, 158, 11, 0.1)' };
      case 'info':
        return { icon: <AlertTriangle size={24} />, color: '#3b82f6', bg: 'rgba(59, 130, 246, 0.1)' };
    }
  };

  const { icon, color, bg } = getIconAndColor();

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center',
      backgroundColor: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)'
    }}>
      <div className="glass-panel" style={{
        width: '100%', maxWidth: '400px',
        padding: '24px', position: 'relative',
        animation: 'scaleIn 0.2s forwards'
      }}>
        <button onClick={onClose} style={{ position: 'absolute', top: '16px', right: '16px', color: 'var(--text-secondary)', background: 'none', border: 'none', cursor: 'pointer' }}>
          <X size={20} />
        </button>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
          <div style={{ 
            width: '64px', height: '64px', borderRadius: '50%', backgroundColor: bg, color: color,
            display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px'
          }}>
            {icon}
          </div>
          
          <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '8px' }}>{title}</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '24px', fontSize: '0.95rem', lineHeight: '1.5' }}>{message}</p>
          
          <div style={{ display: 'flex', gap: '12px', width: '100%' }}>
            <button 
              onClick={onClose}
              style={{
                flex: 1, padding: '12px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)',
                backgroundColor: 'var(--bg-surface)', color: 'var(--text-primary)', fontWeight: '600', cursor: 'pointer', transition: 'all 0.2s'
              }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--bg-color)'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'var(--bg-surface)'}
            >
              {cancelText}
            </button>
            <button 
              onClick={() => { onConfirm(); onClose(); }}
              style={{
                flex: 1, padding: '12px', borderRadius: 'var(--radius-sm)', border: 'none',
                backgroundColor: type === 'danger' ? 'var(--brand-primary)' : color, 
                color: 'white', fontWeight: '600', cursor: 'pointer', transition: 'opacity 0.2s'
              }}
              onMouseEnter={(e) => e.currentTarget.style.opacity = '0.9'}
              onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
            >
              {confirmText}
            </button>
          </div>
        </div>
      </div>
      
      <style>{`
        @keyframes scaleIn {
          from { transform: scale(0.95); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
