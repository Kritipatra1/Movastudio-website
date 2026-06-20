'use client';
import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const projects = [
  {
    title: 'E-Commerce Platform',
    category: 'Web Development',
    desc: 'A full-stack online store with custom checkout, inventory management, and 300% sales growth in 6 months.',
    bg: '#0d1117',
    accent: '#a8d4f5',
    visual: 'ecom',
  },
  {
    title: 'SaaS Dashboard UI',
    category: 'UI/UX Design',
    desc: 'Clean, data-rich dashboard for a B2B analytics platform serving 12,000+ monthly active users.',
    bg: '#f5f5f5',
    accent: '#2563eb',
    visual: 'saas',
  },
  {
    title: 'Local SEO Campaign',
    category: 'SEO & Marketing',
    desc: 'Took a local dental practice from page 4 to #1 on Google in under 90 days — 5× more enquiries.',
    bg: '#e8f4fd',
    accent: '#0a0a0a',
    visual: 'seo',
  },
  {
    title: 'Brand Identity System',
    category: 'Graphic Design',
    desc: 'Complete visual identity including logo, typography, colour palette, and brand guidelines for a fintech startup.',
    bg: '#0a0a0a',
    accent: '#a8d4f5',
    visual: 'brand',
  },
];

function MockVisual({ type, accent, bg }: { type: string; accent: string; bg: string }) {
  const isDark = bg === '#0a0a0a' || bg === '#0d1117';
  const textColor = isDark ? 'rgba(255,255,255,0.6)' : 'rgba(0,0,0,0.5)';
  const cardBg = isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.04)';
  const borderColor = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)';

  if (type === 'ecom') return (
    <div style={{ padding: '24px', height: '100%', display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px' }}>
        {['Sneakers', 'Bags', 'Watches'].map(n => (
          <div key={n} style={{ background: cardBg, border: `1px solid ${borderColor}`, borderRadius: '8px', padding: '12px', textAlign: 'center' }}>
            <div style={{ width: '32px', height: '32px', background: accent, borderRadius: '6px', margin: '0 auto 6px', opacity: 0.3 }} />
            <span style={{ color: textColor, fontSize: '0.7rem' }}>{n}</span>
          </div>
        ))}
      </div>
      <div style={{ background: cardBg, border: `1px solid ${borderColor}`, borderRadius: '8px', padding: '16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
          <span style={{ color: textColor, fontSize: '0.75rem' }}>Total Sales</span>
          <span style={{ color: accent, fontSize: '0.75rem', fontWeight: '700' }}>+300%</span>
        </div>
        <div style={{ height: '4px', background: borderColor, borderRadius: '2px' }}>
          <div style={{ width: '75%', height: '100%', background: accent, borderRadius: '2px' }} />
        </div>
      </div>
    </div>
  );

  if (type === 'saas') return (
    <div style={{ padding: '24px', height: '100%' }}>
      <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
        {['Overview', 'Analytics', 'Reports'].map((t, i) => (
          <div key={t} style={{
            padding: '4px 12px', borderRadius: '20px', fontSize: '0.7rem', fontWeight: '600',
            background: i === 0 ? accent : 'transparent',
            color: i === 0 ? 'white' : textColor,
            border: `1px solid ${i === 0 ? accent : borderColor}`,
          }}>{t}</div>
        ))}
      </div>
      <div style={{ display: 'flex', gap: '8px', height: '80px', alignItems: 'flex-end' }}>
        {[60,80,45,90,70,55,85,75,65,95,80,100].map((h, i) => (
          <div key={i} style={{ flex: 1, background: i > 9 ? accent : cardBg, borderRadius: '3px 3px 0 0', height: `${h}%`, border: `1px solid ${borderColor}` }} />
        ))}
      </div>
    </div>
  );

  if (type === 'seo') return (
    <div style={{ padding: '24px', height: '100%', display: 'flex', flexDirection: 'column', gap: '10px' }}>
      {['#1 — movastudio.com', '#2 — competitor.co', '#3 — otherbrand.io'].map((r, i) => (
        <div key={i} style={{
          background: i === 0 ? accent : cardBg, border: `1px solid ${i === 0 ? accent : borderColor}`,
          borderRadius: '8px', padding: '12px 16px', display: 'flex', alignItems: 'center', gap: '10px'
        }}>
          <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: i === 0 ? '#0a0a0a' : textColor, flexShrink: 0 }} />
          <span style={{ fontSize: '0.78rem', color: i === 0 ? '#0a0a0a' : textColor, fontWeight: i === 0 ? '600' : '400' }}>{r}</span>
        </div>
      ))}
    </div>
  );

  return (
    <div style={{ padding: '24px', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '16px' }}>
      <div style={{ width: '100px', height: '48px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <img src="/logo.jpeg" alt="Mova Studio" style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain', filter: isDark ? 'invert(1)' : 'none' }} />
      </div>
      <div style={{ display: 'flex', gap: '8px' }}>
        {['#0a0a0a','#a8d4f5','#ffffff','#4fa8e8'].map(c => (
          <div key={c} style={{ width: '24px', height: '24px', borderRadius: '50%', background: c, border: '2px solid rgba(255,255,255,0.2)' }} />
        ))}
      </div>
      <div style={{ textAlign: 'center' }}>
        <div style={{ color: isDark ? 'white' : '#0a0a0a', fontWeight: '700', fontSize: '1rem', letterSpacing: '-0.02em' }}>movastudio</div>
        <div style={{ color: textColor, fontSize: '0.7rem' }}>Brand Identity System</div>
      </div>
    </div>
  );
}

export default function Portfolio() {
  const [active, setActive] = useState(0);

  return (
    <section id="portfolio" style={{ padding: '100px 32px', background: 'white' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '48px', flexWrap: 'wrap', gap: '24px' }}>
          <div>
            <span className="section-tag">Our Work</span>
            <h2 style={{
              fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: '800',
              color: '#0a0a0a', letterSpacing: '-0.03em', lineHeight: '1.15',
            }}>
              Projects We Have<br />Built For Clients
            </h2>
          </div>
          <div style={{ display: 'flex', gap: '12px' }}>
            <button
              onClick={() => setActive(Math.max(0, active - 1))}
              style={{
                width: '44px', height: '44px', borderRadius: '50%', border: '1.5px solid #e8e8e8',
                background: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                transition: 'all 0.2s',
              }}
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={() => setActive(Math.min(projects.length - 1, active + 1))}
              style={{
                width: '44px', height: '44px', borderRadius: '50%', border: 'none',
                background: '#0a0a0a', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                transition: 'all 0.2s',
              }}
            >
              <ChevronRight size={18} color="white" />
            </button>
          </div>
        </div>

        {/* Main project display */}
        <div style={{
          display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '32px', alignItems: 'stretch',
        }}>
          {/* Visual mockup */}
          <div style={{
            background: projects[active].bg,
            borderRadius: '20px',
            minHeight: '340px',
            border: '1px solid rgba(0,0,0,0.08)',
            overflow: 'hidden',
            transition: 'all 0.4s ease',
          }}>
            <MockVisual type={projects[active].visual} accent={projects[active].accent} bg={projects[active].bg} />
          </div>

          {/* Info + cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {/* Active project info */}
            <div style={{
              background: '#0a0a0a', color: 'white',
              borderRadius: '16px', padding: '28px', flex: 1,
            }}>
              <span style={{
                display: 'inline-block', background: 'rgba(168,212,245,0.15)', color: '#a8d4f5',
                fontSize: '0.72rem', fontWeight: '600', letterSpacing: '0.06em', textTransform: 'uppercase',
                padding: '4px 12px', borderRadius: '20px', marginBottom: '16px',
              }}>
                {projects[active].category}
              </span>
              <h3 style={{ fontSize: '1.4rem', fontWeight: '700', marginBottom: '12px', letterSpacing: '-0.02em' }}>
                {projects[active].title}
              </h3>
              <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.88rem', lineHeight: '1.65' }}>
                {projects[active].desc}
              </p>
              <a href="#contact" style={{
                display: 'inline-flex', alignItems: 'center', gap: '6px',
                color: '#a8d4f5', fontSize: '0.85rem', fontWeight: '600',
                textDecoration: 'none', marginTop: '20px',
              }}>
                View Case Study →
              </a>
            </div>

            {/* Mini project selector */}
            <div style={{ display: 'flex', gap: '10px' }}>
              {projects.map((p, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  style={{
                    flex: 1, height: '6px', borderRadius: '3px', border: 'none', cursor: 'pointer',
                    background: i === active ? '#0a0a0a' : '#e8e8e8',
                    transition: 'all 0.3s',
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #portfolio > div > div:last-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
