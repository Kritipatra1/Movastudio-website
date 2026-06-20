import { Shield, Users } from 'lucide-react';

const stats = [
  { number: '32K+', label: 'Leads Generated' },
  { number: '24+', label: 'Years Combined Exp.' },
  { number: '124+', label: 'Team Members' },
  { number: '400+', label: 'Satisfied Clients' },
];

const testimonials = [
  {
    name: 'Sarah Mitchell',
    role: 'CEO, BrightScale',
    text: 'Movastudio completely transformed our online presence. Within 3 months of launching our new site, we saw a 180% increase in qualified leads.',
  },
  {
    name: 'James Okafor',
    role: 'Founder, NexaGroup',
    text: 'Their SEO work is phenomenal. We went from page 5 to #1 for our main keyword in just 10 weeks. The ROI has been incredible.',
  },
];

export default function StatsTestimonials() {
  return (
    <section style={{ padding: '100px 32px', background: 'white' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>

        {/* Two-column layout */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center', marginBottom: '80px' }}>
          {/* Left: image placeholder + badges */}
          <div style={{ position: 'relative' }}>
            <div style={{
              background: '#f5f5f5',
              borderRadius: '20px',
              height: '360px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              overflow: 'hidden',
              border: '1px solid #e8e8e8',
            }}>
              {/* Team illustration mock */}
              <div style={{ display: 'flex', alignItems: 'center', flexDirection: 'column', gap: '16px' }}>
                <div style={{ display: 'flex', gap: '12px' }}>
                  {['#0a0a0a','#a8d4f5','#4b5563'].map((c, i) => (
                    <div key={i} style={{
                      width: '56px', height: '56px', borderRadius: '50%',
                      background: c, border: '3px solid white',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      <Users size={20} color={c === '#0a0a0a' ? '#a8d4f5' : c === '#a8d4f5' ? '#0a0a0a' : 'white'} />
                    </div>
                  ))}
                </div>
                <p style={{ color: '#4b5563', fontWeight: '600', fontSize: '0.9rem' }}>Our Expert Team</p>
                <div style={{ display: 'flex', gap: '8px' }}>
                  {['Design', 'Dev', 'SEO', 'Content'].map(t => (
                    <span key={t} style={{
                      background: '#0a0a0a', color: 'white',
                      padding: '4px 10px', borderRadius: '20px', fontSize: '0.7rem', fontWeight: '500',
                    }}>{t}</span>
                  ))}
                </div>
              </div>

              {/* Background decoration */}
              <div style={{
                position: 'absolute', top: '-40px', right: '-40px',
                width: '200px', height: '200px', borderRadius: '50%',
                background: 'rgba(168,212,245,0.15)',
                pointerEvents: 'none',
              }} />
            </div>

            {/* Floating badges */}
            <div style={{
              position: 'absolute', top: '20px', right: '-20px',
              background: '#0a0a0a', color: 'white',
              borderRadius: '12px', padding: '14px 18px',
              boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Shield size={16} color="#a8d4f5" />
                <span style={{ fontSize: '0.78rem', fontWeight: '600' }}>High Standard</span>
              </div>
              <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.7rem', marginTop: '4px' }}>Quality-first delivery</p>
            </div>

            <div style={{
              position: 'absolute', bottom: '20px', left: '-20px',
              background: 'white', border: '1px solid #e8e8e8',
              borderRadius: '12px', padding: '14px 18px',
              boxShadow: '0 8px 24px rgba(0,0,0,0.08)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Users size={16} color="#4fa8e8" />
                <span style={{ fontSize: '0.78rem', fontWeight: '600', color: '#0a0a0a' }}>Focus On People</span>
              </div>
              <p style={{ color: '#9ca3af', fontSize: '0.7rem', marginTop: '4px' }}>Client relationships first</p>
            </div>
          </div>

          {/* Right: text + testimonials */}
          <div>
            <span className="section-tag">Social Proof</span>
            <h2 style={{
              fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)', fontWeight: '800',
              color: '#0a0a0a', letterSpacing: '-0.03em', lineHeight: '1.15', marginBottom: '20px',
            }}>
              Clients Adore Our Support Staff, And You Will Too
            </h2>
            <p style={{ color: '#6b7280', lineHeight: '1.75', marginBottom: '32px', fontSize: '0.95rem' }}>
              We don't just deliver projects — we build partnerships. Our clients stay because we listen, adapt, and always put their growth first.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {testimonials.map((t, i) => (
                <div key={i} style={{
                  background: '#f9fafb', borderRadius: '14px', padding: '24px',
                  border: '1px solid #e8e8e8',
                }}>
                  <p style={{ color: '#374151', fontSize: '0.9rem', lineHeight: '1.65', marginBottom: '16px', fontStyle: 'italic' }}>
                    "{t.text}"
                  </p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{
                      width: '36px', height: '36px', borderRadius: '50%',
                      background: '#0a0a0a', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      <span style={{ color: '#a8d4f5', fontWeight: '700', fontSize: '14px' }}>{t.name[0]}</span>
                    </div>
                    <div>
                      <div style={{ fontWeight: '700', fontSize: '0.85rem', color: '#0a0a0a' }}>{t.name}</div>
                      <div style={{ color: '#9ca3af', fontSize: '0.75rem' }}>{t.role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Stats row */}
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '32px', padding: '48px 40px',
          background: '#0a0a0a', borderRadius: '20px',
        }}>
          {stats.map((s, i) => (
            <div key={i} style={{ textAlign: 'center' }}>
              <div style={{
                fontSize: 'clamp(2rem, 4vw, 2.8rem)', fontWeight: '800',
                color: '#a8d4f5', letterSpacing: '-0.04em', lineHeight: '1',
              }}>
                {s.number}
              </div>
              <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem', marginTop: '8px' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          section > div > div:first-child { grid-template-columns: 1fr !important; gap: 48px !important; }
          section > div > div:last-child { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 480px) {
          section > div > div:last-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
