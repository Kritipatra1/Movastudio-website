import { ArrowRight } from 'lucide-react';

export default function CTABanner2() {
  return (
    <section style={{
      padding: '80px 32px',
      background: 'linear-gradient(135deg, #0a0a0a 0%, #0d1117 50%, #0a0a0a 100%)',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Diagonal light accent */}
      <div style={{
        position: 'absolute', top: '-100px', right: '-100px',
        width: '400px', height: '400px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(168,212,245,0.08) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', bottom: '-80px', left: '-80px',
        width: '300px', height: '300px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(79,168,232,0.06) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: '760px', margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 1 }}>
        <h2 style={{
          fontSize: 'clamp(2rem, 5vw, 3.2rem)',
          fontWeight: '800',
          color: 'white',
          letterSpacing: '-0.04em',
          lineHeight: '1.1',
          marginBottom: '20px',
        }}>
          Apply For A Free Guide.<br />
          <span style={{
            background: 'linear-gradient(135deg, #a8d4f5 0%, #4fa8e8 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            Build Yourself With This Free Guide.
          </span>
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.45)', marginBottom: '36px', fontSize: '0.95rem', lineHeight: '1.7' }}>
          Download our free digital growth playbook — the same framework we use for every client.
        </p>
        <a href="#contact" style={{
          background: 'linear-gradient(135deg, #a8d4f5 0%, #4fa8e8 100%)',
          color: '#0a0a0a', padding: '14px 36px', borderRadius: '8px',
          fontWeight: '700', fontSize: '0.95rem',
          display: 'inline-flex', alignItems: 'center', gap: '8px',
          textDecoration: 'none', transition: 'opacity 0.2s',
        }}>
          Get Free Guide <ArrowRight size={16} />
        </a>
      </div>
    </section>
  );
}
