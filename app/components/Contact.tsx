'use client';
import { useState } from 'react';
import { Send, Mail, Phone, MapPin } from 'lucide-react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', service: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({ name: '', email: '', service: '', message: '' });
  };

  const inputStyle = {
    width: '100%',
    padding: '14px 16px',
    border: '1.5px solid #e8e8e8',
    borderRadius: '10px',
    fontSize: '0.92rem',
    outline: 'none',
    fontFamily: 'inherit',
    color: '#0a0a0a',
    background: 'white',
    transition: 'border-color 0.2s',
  };

  return (
    <section id="contact" style={{ padding: '100px 32px', background: '#f9fafb' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '64px' }}>
          <span className="section-tag">Get In Touch</span>
          <h2 style={{
            fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: '800',
            color: '#0a0a0a', letterSpacing: '-0.03em', lineHeight: '1.15',
          }}>
            Let's Start Your<br />Project Today
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: '64px', alignItems: 'start' }}>
          {/* Left: info */}
          <div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: '700', color: '#0a0a0a', marginBottom: '16px' }}>
              Ready to grow your business?
            </h3>
            <p style={{ color: '#6b7280', lineHeight: '1.75', marginBottom: '40px', fontSize: '0.95rem' }}>
              Tell us about your project and we'll get back to you within one business day with a custom plan and transparent quote.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {[
                { icon: Mail, label: 'Email Us', value: 'hello@movastudio.com' },
                { icon: Phone, label: 'Call Us', value: '+91 98765 43210' },
                { icon: MapPin, label: 'Location', value: 'India — Serving Clients Worldwide' },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                    <div style={{
                      width: '44px', height: '44px', borderRadius: '10px',
                      background: '#0a0a0a', display: 'flex', alignItems: 'center', justifyContent: 'center',
                      flexShrink: 0,
                    }}>
                      <Icon size={18} color="#a8d4f5" />
                    </div>
                    <div>
                      <div style={{ fontWeight: '600', fontSize: '0.85rem', color: '#0a0a0a', marginBottom: '2px' }}>{item.label}</div>
                      <div style={{ color: '#6b7280', fontSize: '0.88rem' }}>{item.value}</div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Trust badges */}
            <div style={{
              marginTop: '48px', background: '#0a0a0a', borderRadius: '16px', padding: '24px',
              display: 'flex', flexDirection: 'column', gap: '12px',
            }}>
              {['Free initial consultation', 'Response within 24 hours', 'No obligation quote', 'Transparent pricing always'].map(t => (
                <div key={t} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#a8d4f5', flexShrink: 0 }} />
                  <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.85rem' }}>{t}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: form */}
          <div style={{
            background: 'white', borderRadius: '20px', padding: '40px',
            border: '1px solid #e8e8e8',
            boxShadow: '0 4px 24px rgba(0,0,0,0.04)',
          }}>
            {sent ? (
              <div style={{ textAlign: 'center', padding: '40px 0' }}>
                <div style={{
                  width: '64px', height: '64px', borderRadius: '50%',
                  background: '#e8f4fd', margin: '0 auto 20px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <Send size={24} color="#4fa8e8" />
                </div>
                <h3 style={{ fontWeight: '700', color: '#0a0a0a', marginBottom: '8px' }}>Message Sent!</h3>
                <p style={{ color: '#6b7280', fontSize: '0.9rem' }}>We'll get back to you within one business day.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div>
                    <label style={{ display: 'block', fontWeight: '600', fontSize: '0.82rem', color: '#374151', marginBottom: '8px' }}>
                      Your Name *
                    </label>
                    <input
                      style={inputStyle}
                      placeholder="kriti"
                      value={form.name}
                      onChange={e => setForm({ ...form, name: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontWeight: '600', fontSize: '0.82rem', color: '#374151', marginBottom: '8px' }}>
                      Email Address *
                    </label>
                    <input
                      style={inputStyle}
                      type="email"
                      placeholder="kriti@.com"
                      value={form.email}
                      onChange={e => setForm({ ...form, email: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontWeight: '600', fontSize: '0.82rem', color: '#374151', marginBottom: '8px' }}>
                    Service Needed
                  </label>
                  <select
                    style={{ ...inputStyle, cursor: 'pointer' }}
                    value={form.service}
                    onChange={e => setForm({ ...form, service: e.target.value })}
                  >
                    <option value="">Select a service...</option>
                    <option>Web Development</option>
                    <option>Digital Marketing</option>
                    <option>SEO Optimisation</option>
                    <option>Content Creation</option>
                    <option>Graphic Design</option>
                    <option>Brand Promotion</option>
                    <option>Full Package</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontWeight: '600', fontSize: '0.82rem', color: '#374151', marginBottom: '8px' }}>
                    Tell Us About Your Project *
                  </label>
                  <textarea
                    style={{ ...inputStyle, height: '140px', resize: 'vertical' }}
                    placeholder="Describe your goals, challenges, and what success looks like for you..."
                    value={form.message}
                    onChange={e => setForm({ ...form, message: e.target.value })}
                    required
                  />
                </div>

                <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '15px' }}>
                  Send Message <Send size={16} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #contact > div > div:last-child { grid-template-columns: 1fr !important; gap: 40px !important; }
        }
      `}</style>
    </section>
  );
}
