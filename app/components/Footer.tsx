'use client';
import { Mail, Phone, MapPin, Globe, Share2, Link, ExternalLink } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();

  const services = ['Web Development', 'Digital Marketing', 'SEO Optimisation', 'Content Creation', 'Graphic Design', 'Brand Promotion'];
  const company = ['About Us', 'Portfolio', 'Blog', 'Careers', 'Contact'];
  const legal = ['Privacy Policy', 'Terms of Service', 'Cookie Policy'];

  return (
    <footer style={{ background: '#0d1117', color: 'white' }}>
      {/* Main footer */}
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '72px 32px 48px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1.5fr', gap: '48px', marginBottom: '56px' }}>
          {/* Brand */}
          <div>
            <div style={{ marginBottom: '20px' }}>
              {/* Cropped container to strip white padding from JPEG */}
              <div style={{ width: '160px', height: '44px', overflow: 'hidden', position: 'relative' }}>
                <img
                  src="/logo.jpeg"
                  alt="Mova Studio"
                  style={{
                    position: 'absolute',
                    width: '340px',
                    height: 'auto',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    filter: 'invert(1)',
                  }}
                />
              </div>
            </div>
            <p style={{ color: 'rgba(255,255,255,0.45)', lineHeight: '1.75', fontSize: '0.88rem', marginBottom: '28px', maxWidth: '280px' }}>
              Your digital growth partner. We build websites, drive traffic, and grow brands that mean business.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {[
                { icon: Mail, text: 'hello@movastudio.com' },
                { icon: Phone, text: '+91 98765 43210' },
                { icon: MapPin, text: 'India — Worldwide' },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.text} style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                    <Icon size={14} color="#a8d4f5" />
                    <span style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.83rem' }}>{item.text}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 style={{ fontWeight: '700', fontSize: '0.9rem', marginBottom: '20px', letterSpacing: '-0.01em' }}>Services</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {services.map(s => (
                <li key={s}>
                  <a href="#services" style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.85rem', textDecoration: 'none', transition: 'color 0.2s' }}
                    onMouseEnter={e => (e.currentTarget.style.color = '#a8d4f5')}
                    onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.45)')}>
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 style={{ fontWeight: '700', fontSize: '0.9rem', marginBottom: '20px', letterSpacing: '-0.01em' }}>Company</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {company.map(c => (
                <li key={c}>
                  <a href={`#${c.toLowerCase().replace(' ', '')}`} style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.85rem', textDecoration: 'none', transition: 'color 0.2s' }}
                    onMouseEnter={e => (e.currentTarget.style.color = '#a8d4f5')}
                    onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.45)')}>
                    {c}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 style={{ fontWeight: '700', fontSize: '0.9rem', marginBottom: '12px' }}>Stay Updated</h4>
            <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.83rem', lineHeight: '1.6', marginBottom: '20px' }}>
              Get growth tips, case studies, and digital marketing insights direct to your inbox.
            </p>
            <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
              <input
                type="email"
                placeholder="your@email.com"
                style={{
                  flex: 1, padding: '11px 14px', background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px',
                  color: 'white', fontSize: '0.83rem', outline: 'none', fontFamily: 'inherit',
                }}
              />
              <button style={{
                background: '#a8d4f5', color: '#0a0a0a', border: 'none',
                padding: '11px 16px', borderRadius: '8px', cursor: 'pointer', fontWeight: '700', fontSize: '0.83rem',
              }}>
                Join
              </button>
            </div>
            <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.72rem' }}>No spam. Unsubscribe anytime.</p>
          </div>
        </div>

        {/* Divider */}
        <div style={{ height: '1px', background: 'rgba(255,255,255,0.07)', marginBottom: '32px' }} />

        {/* Bottom row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
          <div style={{ display: 'flex', gap: '24px', alignItems: 'center', flexWrap: 'wrap' }}>
            <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.8rem' }}>
              © {year} Movastudio. All rights reserved.
            </span>
            {legal.map(l => (
              <a key={l} href="#" style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.8rem', textDecoration: 'none' }}>
                {l}
              </a>
            ))}
          </div>

          <div style={{ display: 'flex', gap: '12px' }}>
            {[Globe, Share2, Link, ExternalLink].map((Icon, i) => (
              <a key={i} href="#" style={{
                width: '36px', height: '36px', background: 'rgba(255,255,255,0.06)',
                borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                textDecoration: 'none', transition: 'background 0.2s',
              }}
                onMouseEnter={e => (e.currentTarget.style.background = 'rgba(168,212,245,0.15)')}
                onMouseLeave={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.06)')}
              >
                <Icon size={15} color="rgba(255,255,255,0.5)" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          footer > div > div:first-child { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 600px) {
          footer > div > div:first-child { grid-template-columns: 1fr !important; }
          footer > div > div:last-child { flex-direction: column !important; align-items: flex-start !important; }
        }
      `}</style>
    </footer>
  );
}
