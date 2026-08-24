const CTA = () => {
  return (
    <section id="contact" className="cta-section" style={{ padding: '6rem 1.5rem', position: 'relative' }}>
      <div className="container" style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
          padding: '8px 18px', borderRadius: '50px',
          background: 'rgba(230, 57, 70, 0.15)', border: '1px solid rgba(230, 57, 70, 0.3)',
          marginBottom: '1.5rem',
        }}>
          <span style={{ fontSize: '1.2rem' }}>🎯</span>
          <span style={{ color: '#e63946', fontSize: '0.85rem', fontWeight: 600 }}>Let's Talk</span>
        </div>

        <h2 style={{
          fontSize: '3rem', fontWeight: 800, color: 'white',
          marginBottom: '1.5rem', lineHeight: 1.2, fontFamily: 'Poppins, sans-serif',
        }}>
          Ready to <span className="gradient-text">Grow</span> Your Business?
        </h2>

        <p style={{
          color: 'rgba(255,255,255,0.65)', fontSize: '1.15rem', lineHeight: 1.7,
          marginBottom: '3rem', maxWidth: '600px', margin: '0 auto 3rem',
        }}>
          Get a free consultation and discover how we can help you achieve your digital marketing goals. No commitment required.
        </p>

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '2rem' }}>
          <a href="#" className="btn-primary" style={{ padding: '16px 40px', fontSize: '1.1rem' }}>
            Book Free Consultation
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </a>
        </div>

        {/* Trust indicators */}
        <div className="cta-trust" style={{ display: 'flex', justifyContent: 'center', gap: '2rem', flexWrap: 'wrap' }}>
          {[
            { icon: '✅', text: 'Free Consultation' },
            { icon: '🔒', text: 'No Commitment' },
            { icon: '⚡', text: 'Quick Response' },
          ].map((item, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span>{item.icon}</span>
              <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem' }}>{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CTA;
