'use client';

import { Suspense, useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuthStore } from '@/store/useAuthStore';
import { useCartStore } from '@/store/useCartStore';
import { auth } from '@/lib/firebase';
import { RecaptchaVerifier, signInWithPhoneNumber, ConfirmationResult } from 'firebase/auth';
import { ShieldCheck, KeyRound, LockKeyhole, Send, ArrowRight } from 'lucide-react';

declare global {
  interface Window {
    recaptchaVerifier: any;
  }
}

function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectUrl = searchParams.get('redirect');
  const { user, setUser } = useAuthStore();
  const { setDrawerOpen } = useCartStore();

  const [step, setStep] = useState<1 | 2>(1); // 1: Telefon, 2: Doğrulama
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('+90');
  const [otp, setOtp] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [confirmationResult, setConfirmationResult] = useState<ConfirmationResult | null>(null);

  // If already logged in, redirect away
  useEffect(() => {
    if (user) {
      handleRedirect();
    }
  }, [user]);

  const handleRedirect = () => {
    if (redirectUrl === 'checkout') {
      setDrawerOpen(true);
      router.push('/');
    } else if (redirectUrl) {
      router.push(redirectUrl);
    } else {
      router.push('/');
    }
  };

  useEffect(() => {
    if (step === 1 && !window.recaptchaVerifier && auth) {
      window.recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
        size: 'invisible'
      });
    }
  }, [step]);

  const handleSendCode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || phone.length < 10) {
      setError('Lütfen adınızı ve geçerli bir telefon numarası giriniz.');
      return;
    }
    setError('');
    setLoading(true);
    
    try {
      if (auth && window.recaptchaVerifier) {
        const confirmation = await signInWithPhoneNumber(auth, phone, window.recaptchaVerifier);
        setConfirmationResult(confirmation);
        setStep(2);
      } else {
        console.warn('Firebase is not configured. Mocking SMS sent.');
        setStep(2);
      }
    } catch (err: any) {
      setError('SMS gönderilemedi: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyCode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length < 6) return;
    setLoading(true);
    setError('');

    try {
      if (confirmationResult) {
        await confirmationResult.confirm(otp);
      }
      setUser({ fullName, phone });
      handleRedirect();
    } catch (err: any) {
      if (!auth) {
        setUser({ fullName, phone });
        handleRedirect();
      } else {
        setError('Doğrulama kodu hatalı.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px',
      backgroundColor: 'var(--bg-color)',
      backgroundImage: 'radial-gradient(circle at 50% 0%, rgba(255, 71, 71, 0.05), transparent 70%)'
    }}>
      <div style={{
        maxWidth: '900px',
        width: '100%',
        backgroundColor: 'var(--bg-surface)',
        borderRadius: '20px',
        overflow: 'hidden',
        boxShadow: 'var(--shadow-lg)'
      }} className="login-container">
        
        <style>{`
          .login-container {
            display: flex;
            flex-direction: column;
          }
          .login-left, .login-right {
            padding: 24px;
          }
          @media (min-width: 768px) {
            .login-container {
              flex-direction: row;
              min-height: 480px;
            }
            .login-left {
              flex: 1.1;
              padding: 40px;
            }
            .login-right {
              flex: 0.9;
              padding: 40px;
            }
          }
        `}</style>

        {/* LEFT SIDE: Login Form */}
        <div className="login-left" style={{
          backgroundColor: 'white',
          color: '#1a1a1a',
          display: 'flex',
          flexDirection: 'column'
        }}>
          {/* Progress Bar */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '40px', fontSize: '0.85rem', color: '#666', fontWeight: '500' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ width: '24px', height: '24px', borderRadius: '50%', backgroundColor: step === 1 ? 'var(--brand-primary)' : '#f1f5f9', color: step === 1 ? 'white' : '#94a3b8', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>1</div>
              <span style={{ color: step === 1 ? 'var(--brand-primary)' : '#94a3b8' }}>Telefon</span>
            </div>
            <div style={{ flex: 1, height: '1px', backgroundColor: '#e2e8f0', margin: '0 12px' }}></div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ width: '24px', height: '24px', borderRadius: '50%', backgroundColor: step === 2 ? 'var(--brand-primary)' : '#f1f5f9', color: step === 2 ? 'white' : '#94a3b8', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>2</div>
              <span style={{ color: step === 2 ? 'var(--brand-primary)' : '#94a3b8' }}>Doğrulama</span>
            </div>
            <div style={{ flex: 1, height: '1px', backgroundColor: '#e2e8f0', margin: '0 12px' }}></div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', opacity: 0.5 }}>
              <div style={{ width: '24px', height: '24px', borderRadius: '50%', backgroundColor: '#f1f5f9', color: '#94a3b8', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>3</div>
              <span>Bilgiler</span>
            </div>
          </div>

          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <h1 style={{ fontSize: '1.75rem', fontWeight: '800', marginBottom: '8px', color: '#0f172a' }}>Hoş Geldiniz!</h1>
            <p style={{ color: '#64748b', marginBottom: '24px', fontSize: '0.95rem' }}>
              {step === 1 ? 'Adınızı ve telefon numaranızı girin, size bir doğrulama kodu gönderelim.' : `${phone} numarasına gönderilen doğrulama kodunu girin.`}
            </p>

            {error && (
              <div style={{ padding: '10px', backgroundColor: '#fee2e2', color: '#ef4444', borderRadius: '8px', marginBottom: '20px', fontSize: '0.9rem' }}>
                {error}
              </div>
            )}

            {step === 1 ? (
              <form onSubmit={handleSendCode} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', marginBottom: '6px', color: '#334155' }}>Ad Soyad</label>
                  <input
                    type="text"
                    placeholder="Adınız Soyadınız"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    style={{ width: '100%', padding: '12px 16px', borderRadius: '10px', border: '1px solid #cbd5e1', backgroundColor: '#f8fafc', fontSize: '0.95rem', color: '#0f172a', outline: 'none', transition: 'border-color 0.2s' }}
                    onFocus={(e) => e.target.style.borderColor = 'var(--brand-primary)'}
                    onBlur={(e) => e.target.style.borderColor = '#cbd5e1'}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', marginBottom: '6px', color: '#334155' }}>Telefon Numarası</label>
                  <input
                    type="tel"
                    placeholder="+90 5XX XXX XX XX"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    style={{ width: '100%', padding: '12px 16px', borderRadius: '10px', border: '1px solid #cbd5e1', backgroundColor: '#f8fafc', fontSize: '1rem', color: '#0f172a', fontWeight: '500', outline: 'none', transition: 'border-color 0.2s', letterSpacing: '1px' }}
                    onFocus={(e) => e.target.style.borderColor = 'var(--brand-primary)'}
                    onBlur={(e) => e.target.style.borderColor = '#cbd5e1'}
                  />
                </div>
                
                <div id="recaptcha-container"></div>
                
                <button 
                  type="submit" 
                  disabled={loading}
                  className="btn btn-primary"
                  style={{ marginTop: '8px', width: '100%', padding: '14px', borderRadius: '10px', cursor: loading ? 'not-allowed' : 'pointer' }}
                >
                  {loading ? 'İşleniyor...' : (
                    <>
                      <Send size={18} /> Doğrulama Kodu Gönder
                    </>
                  )}
                </button>
              </form>
            ) : (
              <form onSubmit={handleVerifyCode} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', marginBottom: '6px', color: '#334155' }}>Doğrulama Kodu</label>
                  <input
                    type="text"
                    placeholder="000000"
                    maxLength={6}
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid #cbd5e1', backgroundColor: '#f8fafc', fontSize: '1.75rem', color: '#0f172a', fontWeight: '700', outline: 'none', textAlign: 'center', letterSpacing: '12px', transition: 'border-color 0.2s' }}
                    onFocus={(e) => e.target.style.borderColor = 'var(--brand-primary)'}
                    onBlur={(e) => e.target.style.borderColor = '#cbd5e1'}
                  />
                </div>
                
                <button 
                  type="submit" 
                  disabled={loading}
                  className="btn btn-primary"
                  style={{ marginTop: '8px', width: '100%', padding: '14px', borderRadius: '10px', cursor: loading ? 'not-allowed' : 'pointer' }}
                >
                  {loading ? 'Doğrulanıyor...' : (
                    <>
                      Doğrula ve Devam Et <ArrowRight size={18} />
                    </>
                  )}
                </button>
                <button 
                  type="button"
                  onClick={() => setStep(1)}
                  style={{ background: 'none', border: 'none', color: '#64748b', fontSize: '0.9rem', cursor: 'pointer', textDecoration: 'underline' }}
                >
                  Numarayı Değiştir
                </button>
              </form>
            )}
          </div>

          <div style={{ marginTop: '40px', fontSize: '0.75rem', color: '#94a3b8', textAlign: 'center', lineHeight: '1.6' }}>
            Giriş yaparak <span style={{ color: 'var(--brand-primary)' }}>Kullanım Koşulları</span> ve <span style={{ color: 'var(--brand-primary)' }}>Gizlilik Politikası</span>'nı kabul etmiş olursunuz.
            <br />
            Bu site Google reCAPTCHA ile korunur. <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--brand-primary)', textDecoration: 'none' }}>Privacy Policy</a> ve <a href="https://policies.google.com/terms" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--brand-primary)', textDecoration: 'none' }}>Terms of Service</a> geçerlidir.
          </div>
        </div>

        {/* RIGHT SIDE: Info / Brand */}
        <div className="login-right" style={{
          backgroundColor: '#0f172a',
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          color: 'white',
          backgroundImage: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
          borderLeft: '1px solid rgba(255,255,255,0.1)'
        }}>
          {/* Decorative Pattern Background */}
          <div style={{ position: 'absolute', inset: 0, opacity: 0.03, backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
          
          <div style={{ position: 'relative', zIndex: 1 }}>
            <h2 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '12px', lineHeight: '1.2' }}>
              Lezzetin adresi, <br />
              <span style={{ color: 'var(--brand-secondary)' }}>bir tık uzağınızda.</span>
            </h2>
            <p style={{ fontSize: '1rem', color: '#94a3b8', marginBottom: '32px', lineHeight: '1.5' }}>
              Telefon numaranızla hızlıca giriş yapın, siparişlerinizi takip edin ve lezzet dolu anların tadını çıkarın.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '10px', backgroundColor: 'rgba(245, 158, 11, 0.1)', color: 'var(--brand-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <ShieldCheck size={18} />
                </div>
                <span style={{ fontSize: '0.9rem', fontWeight: '500', color: '#cbd5e1' }}>SMS ile güvenli doğrulama</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '10px', backgroundColor: 'rgba(245, 158, 11, 0.1)', color: 'var(--brand-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <KeyRound size={18} />
                </div>
                <span style={{ fontSize: '0.9rem', fontWeight: '500', color: '#cbd5e1' }}>Şifre gerektirmez</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '10px', backgroundColor: 'rgba(245, 158, 11, 0.1)', color: 'var(--brand-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <LockKeyhole size={18} />
                </div>
                <span style={{ fontSize: '0.9rem', fontWeight: '500', color: '#cbd5e1' }}>KVKK uyumlu veri koruma</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
export default function LoginPage() {
  return (
    <Suspense fallback={<div>Yükleniyor...</div>}>
      <LoginContent />
    </Suspense>
  );
}
