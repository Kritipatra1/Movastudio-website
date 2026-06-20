'use client';
import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    q: 'How Does It Work?',
    a: 'We start with a free discovery call to understand your business goals. From there, we create a custom strategy, present a proposal, and once approved, our team gets to work. You\'ll have a dedicated point of contact and regular progress updates throughout.',
  },
  {
    q: 'What Platforms Do You Advertise On?',
    a: 'We run campaigns across Google, Meta (Facebook & Instagram), LinkedIn, TikTok, and YouTube depending on where your audience spends time. We\'re platform-agnostic and always choose channels that drive the best ROI for your specific business.',
  },
  {
    q: 'What Is The Commission?',
    a: 'Our pricing is transparent and project-based — no hidden commissions or percentage-of-spend fees. We\'ll give you a clear, fixed quote before any work begins. Retainer packages are also available for ongoing services.',
  },
  {
    q: 'How Do We Start?',
    a: 'Simply fill out the contact form below or book a free strategy call. We\'ll get back to you within one business day to schedule a consultation, learn about your goals, and map out the best path forward.',
  },
  {
    q: 'What Will Be The Revisions System?',
    a: 'Every project includes a defined number of revision rounds (typically 2–3 depending on scope). We use a clear feedback system so changes are captured precisely. Additional revisions beyond the agreed scope can be arranged at our standard hourly rate.',
  },
  {
    q: 'Do You Sign NDAs?',
    a: 'Absolutely. Client confidentiality is something we take seriously. We\'re happy to sign an NDA before any project discussions if required. Just mention it when you reach out.',
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" style={{ padding: '100px 32px', background: 'white' }}>
      <div style={{ maxWidth: '780px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <span className="section-tag">FAQ</span>
          <h2 style={{
            fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: '800',
            color: '#0a0a0a', letterSpacing: '-0.03em', lineHeight: '1.15',
          }}>
            Frequently Asked<br />Questions.
          </h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {faqs.map((faq, i) => (
            <div key={i} className="faq-item">
              <button
                className="faq-question"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span style={{ paddingRight: '24px' }}>{faq.q}</span>
                <div style={{
                  width: '32px', height: '32px', flexShrink: 0,
                  background: open === i ? '#0a0a0a' : '#f5f5f5',
                  borderRadius: '50%',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  transition: 'background 0.2s',
                }}>
                  {open === i
                    ? <Minus size={14} color="white" />
                    : <Plus size={14} color="#0a0a0a" />
                  }
                </div>
              </button>
              <div className="faq-answer" style={{
                maxHeight: open === i ? '300px' : '0',
                paddingBottom: open === i ? '20px' : '0',
              }}>
                <p style={{ color: '#6b7280', lineHeight: '1.75', fontSize: '0.93rem' }}>
                  {faq.a}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
