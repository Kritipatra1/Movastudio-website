import { ArrowRight, Clock } from 'lucide-react';

const posts = [
  {
    date: 'June 10, 2025',
    readTime: '5 min',
    title: '10 SEO Mistakes That Are Killing Your Google Rankings',
    excerpt: 'Most businesses make the same avoidable SEO errors. Here\'s how to fix them before they cost you more traffic.',
    category: 'SEO',
    bg: '#0d1117',
    accent: '#a8d4f5',
  },
  {
    date: 'May 28, 2025',
    readTime: '7 min',
    title: 'Why Your Website Isn\'t Converting (And How To Fix It)',
    excerpt: 'Traffic without conversions is just noise. We break down the conversion killers hiding on your site right now.',
    category: 'Web Design',
    bg: '#f5f5f5',
    accent: '#2563eb',
  },
  {
    date: 'May 14, 2025',
    readTime: '4 min',
    title: 'The Content Strategy That Grew Our Client\'s Traffic 400%',
    excerpt: 'One client. Six months. A simple, repeatable content strategy that delivered massive organic growth.',
    category: 'Content',
    bg: '#e8f4fd',
    accent: '#0a0a0a',
  },
];

export default function Blog() {
  return (
    <section id="blog" style={{ padding: '100px 32px', background: '#f9fafb' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <span className="section-tag">Insights</span>
          <h2 style={{
            fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: '800',
            color: '#0a0a0a', letterSpacing: '-0.03em', lineHeight: '1.15',
          }}>
            Our Latest News<br />And Articles
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
          {posts.map((post, i) => {
            const isDark = post.bg === '#0d1117';
            return (
              <article key={i} className="blog-card" style={{ background: 'white' }}>
                {/* Visual header */}
                <div style={{
                  background: post.bg, height: '180px', position: 'relative', overflow: 'hidden',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  {/* Decorative background */}
                  <div style={{
                    position: 'absolute', inset: 0,
                    backgroundImage: `linear-gradient(${isDark ? 'rgba(168,212,245,0.05)' : 'rgba(0,0,0,0.03)'} 1px, transparent 1px), linear-gradient(90deg, ${isDark ? 'rgba(168,212,245,0.05)' : 'rgba(0,0,0,0.03)'} 1px, transparent 1px)`,
                    backgroundSize: '32px 32px',
                  }} />
                  <span style={{
                    background: isDark ? 'rgba(168,212,245,0.15)' : `${post.accent}18`,
                    color: isDark ? '#a8d4f5' : post.accent,
                    padding: '6px 16px', borderRadius: '20px',
                    fontSize: '0.75rem', fontWeight: '700',
                    letterSpacing: '0.06em', textTransform: 'uppercase',
                    position: 'relative', zIndex: 1,
                    border: `1px solid ${isDark ? 'rgba(168,212,245,0.2)' : `${post.accent}30`}`,
                  }}>
                    {post.category}
                  </span>
                </div>

                {/* Content */}
                <div style={{ padding: '24px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '14px' }}>
                    <span style={{ color: '#9ca3af', fontSize: '0.75rem' }}>{post.date}</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#9ca3af' }}>
                      <Clock size={12} />
                      <span style={{ fontSize: '0.75rem' }}>{post.readTime} read</span>
                    </div>
                  </div>
                  <h3 style={{
                    fontSize: '1rem', fontWeight: '700', color: '#0a0a0a',
                    lineHeight: '1.4', marginBottom: '10px', letterSpacing: '-0.01em',
                  }}>
                    {post.title}
                  </h3>
                  <p style={{ color: '#6b7280', fontSize: '0.85rem', lineHeight: '1.65', marginBottom: '20px' }}>
                    {post.excerpt}
                  </p>
                  <a href="#" style={{
                    display: 'inline-flex', alignItems: 'center', gap: '6px',
                    color: '#0a0a0a', fontSize: '0.83rem', fontWeight: '700',
                    textDecoration: 'none',
                  }}>
                    Read Article <ArrowRight size={14} />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        <div style={{ textAlign: 'center', marginTop: '48px' }}>
          <a href="#" className="btn-primary">
            View All Articles <ArrowRight size={16} />
          </a>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          #blog > div > div:nth-child(2) { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 600px) {
          #blog > div > div:nth-child(2) { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
