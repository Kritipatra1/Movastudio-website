import { CheckCircle, Star } from 'lucide-react';

export default function About() {
  const values = [
    'Results-first approach to every project',
    'Transparent communication, always',
    'Designs built to convert, not just impress',
    'Long-term growth over short-term gains',
  ];

  return (
    <section id="about" style={{ padding: '100px 32px', background: 'white' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center' }}>
        {/* Left: Text */}
        <div>
          <span className="section-tag">Who We Are</span>
          <h2 style={{
            fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: '800',
            color: '#0a0a0a', letterSpacing: '-0.03em', lineHeight: '1.15', marginBottom: '24px',
          }}>
            Our Journey,<br />Vision, And Values
          </h2>
          <p style={{ color: '#4b5563', lineHeight: '1.75', marginBottom: '24px', fontSize: '1rem' }}>
            Movastudio was founded with a simple belief: every business deserves a powerful digital presence. We combine strategy, design, and technology to help brands break through the noise and grow with intention.
          </p>
          <p style={{ color: '#4b5563', lineHeight: '1.75', marginBottom: '36px', fontSize: '1rem' }}>
            From startups to established companies, we've partnered with clients across industries — delivering websites that perform, campaigns that convert, and content that connects.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '36px' }}>
            {values.map(v => (
              <div key={v} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <CheckCircle size={18} color="#a8d4f5" style={{ flexShrink: 0 }} />
                <span style={{ color: '#374151', fontSize: '0.95rem' }}>{v}</span>
              </div>
            ))}
          </div>

          <a href="#contact" className="btn-primary">
            Work With Us →
          </a>
        </div>

        {/* Right: Visual card */}
        <div style={{ position: 'relative' }}>
          {/* Main card */}
          <div style={{
            background: '#0d1117',
            borderRadius: '20px',
            padding: '40px',
            color: 'white',
            border: '1px solid rgba(168,212,245,0.15)',
          }}>
            <div style={{ display: 'flex', gap: '24px', marginBottom: '32px' }}>
              <div style={{
                width: '80px', height: '80px', borderRadius: '50%',
                background: 'white',
                flexShrink: 0,
                overflow: 'hidden',
                position: 'relative',
              }}>
                <img
                  src="/logo.jpeg"
                  alt="Mova Studio"
                  style={{
                    position: 'absolute',
                    width: '200px',
                    height: 'auto',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                  }}
                />
              </div>
              <div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: '700', marginBottom: '4px' }}>Movastudio</h3>
                <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem' }}>Digital Growth Agency</p>
                <div style={{ display: 'flex', gap: '2px', marginTop: '8px' }}>
                  {[1,2,3,4,5].map(i => (
                    <Star key={i} size={14} fill="#a8d4f5" color="#a8d4f5" />
                  ))}
                  <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.8rem', marginLeft: '6px' }}>5.0 rating</span>
                </div>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              {[
                { n: '3+', l: 'Years Active' },
                { n: '60+', l: 'Projects Done' },
                { n: '98%', l: 'Client Retention' },
                { n: '15+', l: 'Industries Served' },
              ].map(item => (
                <div key={item.l} style={{
                  background: 'rgba(168,212,245,0.06)',
                  borderRadius: '12px', padding: '20px',
                  border: '1px solid rgba(168,212,245,0.1)'
                }}>
                  <div style={{ fontSize: '1.6rem', fontWeight: '800', color: '#a8d4f5', letterSpacing: '-0.03em' }}>
                    {item.n}
                  </div>
                  <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.78rem', marginTop: '4px' }}>{item.l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Floating badge */}
          <div style={{
            position: 'absolute', bottom: '-20px', right: '-20px',
            background: 'white', borderRadius: '12px', padding: '16px 20px',
            border: '1px solid #e8e8e8',
            boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
          }}>
            <div style={{ fontSize: '1.4rem', fontWeight: '800', color: '#0a0a0a', letterSpacing: '-0.03em' }}>100%</div>
            <div style={{ color: '#9ca3af', fontSize: '0.78rem' }}>Client Satisfaction</div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #about > div { grid-template-columns: 1fr !important; gap: 48px !important; }
        }
      `}</style>
    </section>
  );
}
