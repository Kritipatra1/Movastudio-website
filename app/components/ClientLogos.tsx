export default function ClientLogos() {
  const clients = [
    'TechNova', 'PixelForge', 'BrightScale', 'DataFlow', 'CloudBase',
    'VentureX', 'NexaGroup', 'StratoMark', 'TechNova', 'PixelForge', 'BrightScale', 'DataFlow',
  ];

  return (
    <section style={{
      padding: '48px 0',
      background: 'white',
      borderTop: '1px solid #f0f0f0',
      borderBottom: '1px solid #f0f0f0',
      overflow: 'hidden',
    }}>
      <div style={{ textAlign: 'center', marginBottom: '32px' }}>
        <p style={{ color: '#9ca3af', fontSize: '0.8rem', fontWeight: '500', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
          Trusted by growing companies
        </p>
      </div>
      <div style={{ position: 'relative', overflow: 'hidden' }}>
        <div className="logo-strip" style={{ width: 'max-content', display: 'flex', gap: '64px', alignItems: 'center' }}>
          {[...clients, ...clients].map((name, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: '8px',
              opacity: 0.4, whiteSpace: 'nowrap', transition: 'opacity 0.2s',
            }}>
              <div style={{
                width: '28px', height: '28px',
                background: '#0a0a0a',
                borderRadius: '6px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <span style={{ color: '#a8d4f5', fontWeight: '700', fontSize: '11px' }}>
                  {name.charAt(0)}
                </span>
              </div>
              <span style={{ fontWeight: '600', fontSize: '0.9rem', color: '#0a0a0a', letterSpacing: '-0.01em' }}>
                {name}
              </span>
            </div>
          ))}
        </div>
        {/* Fade edges */}
        <div style={{
          position: 'absolute', top: 0, left: 0, width: '120px', height: '100%',
          background: 'linear-gradient(to right, white, transparent)',
          pointerEvents: 'none', zIndex: 1,
        }} />
        <div style={{
          position: 'absolute', top: 0, right: 0, width: '120px', height: '100%',
          background: 'linear-gradient(to left, white, transparent)',
          pointerEvents: 'none', zIndex: 1,
        }} />
      </div>
    </section>
  );
}
