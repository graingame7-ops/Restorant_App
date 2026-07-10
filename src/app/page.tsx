import Link from 'next/link';
import { ShieldCheck, Truck } from 'lucide-react';

export default function Home() {
  return (
    <div className="container flex flex-col" style={{
      minHeight: 'calc(100vh - 80px)', padding: '40px 24px', alignItems: 'center'
    }}>
      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '32px', width: '100%', minHeight: '600px', flex: 1
      }}>
        {/* Restaurant Section */}
        <Link href="/restaurant" style={{
          position: 'relative', overflow: 'hidden', borderRadius: 'var(--radius-lg)',
          cursor: 'pointer', textDecoration: 'none', border: '1px solid var(--border-color)',
          boxShadow: 'var(--shadow-md)'
        }} className="group">
          <div style={{
            position: 'absolute', inset: 0,
            backgroundImage: 'url(/burger_hero.png)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            transition: 'transform 0.7s cubic-bezier(0.4, 0, 0.2, 1)',
          }}
            className="group-hover:scale-105"
          />
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.2) 50%, rgba(0,0,0,0.6) 100%)',
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyItems: 'center',
            transition: 'background 0.5s',
            justifyContent: 'center'
          }}
            className="group-hover:bg-black/40"
          >
            <div className="animate-fade-in" style={{ textAlign: 'center', padding: '0 24px' }}>
              <h1 style={{ fontSize: '4rem', color: '#fff', marginBottom: '16px', textShadow: '0 4px 20px rgba(0,0,0,0.5)' }}>Restaurant</h1>
              <p style={{ fontSize: '1.25rem', color: '#ff9d00', fontWeight: '500', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '32px' }}>Ateşin Lezzeti</p>
              <span className="btn btn-primary" style={{ fontSize: '1.125rem', padding: '16px 40px' }}>Siparişe Başla</span>
            </div>
          </div>
        </Link>

        {/* Butcher Section */}
        <Link href="/kasap" style={{
          position: 'relative', overflow: 'hidden', borderRadius: 'var(--radius-lg)',
          cursor: 'pointer', textDecoration: 'none', border: '1px solid var(--border-color)',
          boxShadow: 'var(--shadow-md)'
        }} className="group">
          <div style={{
            position: 'absolute', inset: 0,
            backgroundImage: 'url(/butcher_hero.png)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            transition: 'transform 0.7s cubic-bezier(0.4, 0, 0.2, 1)',
          }}
            className="group-hover:scale-105"
          />
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.2) 50%, rgba(0,0,0,0.6) 100%)',
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyItems: 'center',
            transition: 'background 0.5s',
            justifyContent: 'center'
          }}
            className="group-hover:bg-black/40"
          >
            <div className="animate-fade-in" style={{ textAlign: 'center', padding: '0 24px', animationDelay: '0.2s' }}>
              <h1 style={{ fontSize: '4rem', color: '#fff', marginBottom: '16px', textShadow: '0 4px 20px rgba(0,0,0,0.5)' }}>Kasap</h1>
              <p style={{ fontSize: '1.25rem', color: '#ff4747', fontWeight: '500', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '32px' }}>Taze & Kaliteli Seçimler</p>
              <span className="btn btn-primary" style={{ fontSize: '1.125rem', padding: '16px 40px' }}>Siparişe Başla</span>
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
}
