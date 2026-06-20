'use client';
import { ArrowRight, Play } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="home"
      style={{
        minHeight: '100vh',
        background: '#0a0a0a',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '100px 32px 60px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background glow */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
        background: 'radial-gradient(ellipse 70% 50% at 50% 10%, rgba(168,212,245,0.12) 0%, transparent 65%)',
        pointerEvents: 'none',
      }} />

      {/* Grid lines subtle */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `
          linear-gradient(rgba(168,212,245,0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(168,212,245,0.04) 1px, transparent 1px)
        `,
        backgroundSize: '60px 60px',
        pointerEvents: 'none',
      }} />

      <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', maxWidth: '860px', margin: '0 auto' }}>
        {/* Badge */}
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: '8px',
          background: 'rgba(168,212,245,0.1)', border: '1px solid rgba(168,212,245,0.25)',
          borderRadius: '100px', padding: '6px 16px', marginBottom: '32px',
        }}>
          <div style={{ width: '6px', height: '6px', background: '#a8d4f5', borderRadius: '50%' }} />
          <span style={{ color: '#a8d4f5', fontSize: '0.8rem', fontWeight: '500', letterSpacing: '0.05em' }}>
            Digital Growth Partner
          </span>
        </div>

        {/* Headline */}
        <h1 style={{
          fontSize: 'clamp(2.8rem, 7vw, 5.2rem)',
          fontWeight: '800',
          color: 'white',
          lineHeight: '1.05',
          letterSpacing: '-0.04em',
          marginBottom: '28px',
        }}>
          Build. Grow.{' '}
          <span style={{
            background: 'linear-gradient(135deg, #a8d4f5 0%, #4fa8e8 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            Dominate Online.
          </span>
        </h1>

        {/* Subhead */}
        <p style={{
          color: 'rgba(255,255,255,0.55)',
          fontSize: 'clamp(1rem, 2vw, 1.2rem)',
          lineHeight: '1.7',
          maxWidth: '580px',
          margin: '0 auto 44px',
          fontWeight: '400',
        }}>
          We craft high-performance websites, drive organic growth through SEO, and build the brand identity your business deserves — all under one roof.
        </p>

        {/* CTAs */}
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <a href="#contact" className="btn-primary" style={{ background: '#a8d4f5', color: '#0a0a0a', fontSize: '0.95rem', padding: '14px 32px' }}>
            Start Your Project <ArrowRight size={16} />
          </a>
          <a href="#portfolio" className="btn-outline" style={{ fontSize: '0.95rem', padding: '14px 32px' }}>
            <Play size={16} /> View Our Work
          </a>
        </div>

        {/* Hero visual */}
        <div style={{
          marginTop: '64px',
          borderRadius: '20px',
          overflow: 'hidden',
          border: '1px solid rgba(168,212,245,0.2)',
          boxShadow: '0 0 80px rgba(168,212,245,0.1), 0 40px 120px rgba(0,0,0,0.5)',
          background: 'linear-gradient(135deg, #0d1117 0%, #161b22 100%)',
          padding: '40px',
          position: 'relative',
          animation: 'float 6s ease-in-out infinite',
        }}>
          {/* Mock browser bar */}
          <div style={{
            display: 'flex', gap: '8px', marginBottom: '24px', alignItems: 'center'
          }}>
            {['#ef4444', '#f59e0b', '#22c55e'].map(c => (
              <div key={c} style={{ width: '12px', height: '12px', borderRadius: '50%', background: c, opacity: 0.7 }} />
            ))}
            <div style={{
              flex: 1, height: '28px', background: 'rgba(255,255,255,0.06)',
              borderRadius: '6px', marginLeft: '12px',
              display: 'flex', alignItems: 'center', paddingLeft: '12px',
            }}>
              <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.75rem' }}>movastudio.com/dashboard</span>
            </div>
          </div>

          {/* Mock dashboard content */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px' }}>
            {[
              { label: 'Organic Traffic', value: '+247%', color: '#a8d4f5' },
              { label: 'Conversions', value: '+89%', color: '#e8f4fd' },
              { label: 'Page Speed', value: '98/100', color: '#a8d4f5' },
            ].map(item => (
              <div key={item.label} style={{
                background: 'rgba(255,255,255,0.04)',
                borderRadius: '12px', padding: '20px',
                border: '1px solid rgba(255,255,255,0.06)'
              }}>
                <div style={{ color: item.color, fontSize: '1.6rem', fontWeight: '700', letterSpacing: '-0.03em' }}>
                  {item.value}
                </div>
                <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.75rem', marginTop: '4px' }}>
                  {item.label}
                </div>
              </div>
            ))}
          </div>
          {/* Chart bars mock */}
          <div style={{
            marginTop: '20px', background: 'rgba(255,255,255,0.04)', borderRadius: '12px',
            padding: '20px', border: '1px solid rgba(255,255,255,0.06)',
            display: 'flex', alignItems: 'flex-end', gap: '8px', height: '80px'
          }}>
            {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 100].map((h, i) => (
              <div key={i} style={{
                flex: 1, background: i === 11 ? '#a8d4f5' : `rgba(168,212,245,${0.15 + i * 0.04})`,
                borderRadius: '4px 4px 0 0', height: `${h}%`, transition: 'height 0.3s ease'
              }} />
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div style={{ marginTop: '48px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
          <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Scroll</span>
          <div style={{ width: '1px', height: '40px', background: 'linear-gradient(to bottom, rgba(168,212,245,0.5), transparent)' }} />
        </div>
      </div>
    </section>
  );
}
