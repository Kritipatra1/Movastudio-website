import { Globe, Megaphone, Search, PenTool, BarChart3, Smartphone, ArrowRight } from 'lucide-react';

const services = [
  {
    icon: Globe,
    title: 'Web Development',
    desc: 'Fast, responsive, and beautifully crafted websites that work as hard as you do — optimised from day one.',
  },
  {
    icon: Megaphone,
    title: 'Digital Marketing',
    desc: 'Data-driven campaigns across social, email, and paid channels that bring the right audience to your door.',
  },
  {
    icon: Search,
    title: 'SEO Optimisation',
    desc: 'We make search engines love your website so you rank higher, attract more traffic, and grow organically.',
  },
  {
    icon: PenTool,
    title: 'Content Creation',
    desc: 'Compelling copy, blogs, and video scripts that tell your story, educate your audience, and drive action.',
  },
  {
    icon: BarChart3,
    title: 'Graphic Design',
    desc: 'Brand identities, social assets, and marketing materials that look as sharp as the business behind them.',
  },
  {
    icon: Smartphone,
    title: 'Brand Promotion',
    desc: 'Full-funnel promotion strategies that build recognition, create buzz, and keep your brand front-of-mind.',
  },
];

export default function Services() {
  return (
    <section id="services" style={{ padding: '100px 32px', background: '#f9fafb' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '64px' }}>
          <span className="section-tag">What We Do</span>
          <h2 style={{
            fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: '800',
            color: '#0a0a0a', letterSpacing: '-0.03em', lineHeight: '1.15',
          }}>
            We Offer A Wide Range<br />Of Digital Services.
          </h2>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '24px',
        }}>
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <div key={i} className="service-card" style={{ background: i === 1 ? '#0a0a0a' : 'white' }}>
                <div style={{
                  width: '48px', height: '48px',
                  background: i === 1 ? 'rgba(168,212,245,0.15)' : '#e8f4fd',
                  borderRadius: '12px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginBottom: '20px',
                }}>
                  <Icon size={22} color={i === 1 ? '#a8d4f5' : '#2563eb'} />
                </div>
                <h3 style={{
                  fontSize: '1.1rem', fontWeight: '700',
                  color: i === 1 ? 'white' : '#0a0a0a',
                  marginBottom: '10px', letterSpacing: '-0.02em',
                }}>
                  {s.title}
                </h3>
                <p style={{
                  color: i === 1 ? 'rgba(255,255,255,0.5)' : '#6b7280',
                  fontSize: '0.88rem', lineHeight: '1.65', marginBottom: '20px',
                }}>
                  {s.desc}
                </p>
                <a href="#contact" style={{
                  display: 'inline-flex', alignItems: 'center', gap: '6px',
                  color: i === 1 ? '#a8d4f5' : '#2563eb',
                  fontSize: '0.85rem', fontWeight: '600', textDecoration: 'none',
                  transition: 'gap 0.2s',
                }}>
                  Get Started <ArrowRight size={14} />
                </a>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #services .services-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 1024px) {
          #services > div > div:last-child { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 600px) {
          #services > div > div:last-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
