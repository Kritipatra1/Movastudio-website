import { ArrowRight } from 'lucide-react';

export default function CTABanner() {
  return (
    <section style={{
      padding: '80px 32px',
      background: '#0a0a0a',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Background glow */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse 60% 80% at 50% 50%, rgba(168,212,245,0.08) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      {/* Grid */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `
          linear-gradient(rgba(168,212,245,0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(168,212,245,0.03) 1px, transparent 1px)
        `,
        backgroundSize: '48px 48px',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: '760px', margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 1 }}>
        <h2 style={{
          fontSize: 'clamp(2rem, 5vw, 3.4rem)',
          fontWeight: '800',
          color: 'white',
          letterSpacing: '-0.04em',
          lineHeight: '1.1',
          marginBottom: '20px',
        }}>
          Ready To Grow Your<br />Business Online?
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '1rem', marginBottom: '40px', lineHeight: '1.7' }}>
          Get a free strategy session. We'll audit your digital presence and show you exactly how we'd grow it.
        </p>
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <a href="#contact" style={{
            background: '#a8d4f5', color: '#0a0a0a',
            padding: '14px 32px', borderRadius: '8px',
            fontWeight: '700', fontSize: '0.95rem',
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            textDecoration: 'none', transition: 'all 0.2s',
          }}>
            Get Free Consultation <ArrowRight size={16} />
          </a>
          <a href="#services" className="btn-outline" style={{ fontSize: '0.95rem', padding: '14px 32px' }}>
            Explore Services
          </a>
        </div>
      </div>
    </section>
  );
}
