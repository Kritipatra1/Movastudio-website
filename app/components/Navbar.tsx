'use client';
import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = ['Services', 'Portfolio', 'About', 'Blog', 'Contact'];

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: '0 32px',
        height: '72px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: scrolled ? 'rgba(255,255,255,0.95)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(0,0,0,0.06)' : 'none',
        transition: 'all 0.3s ease',
      }}
    >
      {/* Logo — cropped container to strip white padding from JPEG */}
      <a href="#" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', flexShrink: 0 }}>
        <div style={{
          width: '170px',
          height: '48px',
          overflow: 'hidden',
          position: 'relative',
        }}>
          <img
            src="/logo.jpeg"
            alt="Mova Studio"
            style={{
              position: 'absolute',
              width: '360px',
              height: 'auto',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              filter: scrolled ? 'none' : 'invert(1)',
              transition: 'filter 0.3s ease',
            }}
          />
        </div>
      </a>

      {/* Desktop Links */}
      <div style={{ display: 'flex', gap: '32px', alignItems: 'center' }} className="desktop-nav">
        {links.map(link => (
          <a key={link} href={`#${link.toLowerCase()}`} className="nav-link">{link}</a>
        ))}
      </div>

      {/* CTA */}
      <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }} className="desktop-nav">
        <a href="#contact" className="btn-primary" style={{ padding: '9px 22px', fontSize: '0.85rem' }}>
          Get Started
        </a>
      </div>

      {/* Mobile hamburger */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'none' }}
        className="mobile-menu-btn"
      >
        {menuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{
          position: 'absolute', top: '72px', left: 0, right: 0,
          background: 'white', padding: '24px 32px', borderBottom: '1px solid #e8e8e8',
          display: 'flex', flexDirection: 'column', gap: '20px'
        }}>
          {links.map(link => (
            <a key={link} href={`#${link.toLowerCase()}`} className="nav-link" onClick={() => setMenuOpen(false)}>
              {link}
            </a>
          ))}
          <a href="#contact" className="btn-primary" style={{ alignSelf: 'flex-start' }}>Get Started</a>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }
      `}</style>
    </nav>
  );
}
