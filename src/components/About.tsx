const About = () => {
  return (
    <section id="about" className="about-section" style={{ padding: '6rem 1.5rem', background: '#ffffff' }}>
      <div className="container">
        <div className="grid-2">
          {/* Left - Image/Visual */}
          <div className="about-image">
            <div className="about-img-section" style={{
              background: 'linear-gradient(135deg, #0f172a, #1e293b)',
              borderRadius: '24px', padding: '2.5rem', position: 'relative',
              overflow: 'hidden', minHeight: '400px', display: 'flex',
              alignItems: 'center', justifyContent: 'center',
            }}>
              {/* Decorative elements */}
              <div style={{ position: 'absolute', top: '-50px', right: '-50px', width: '200px', height: '200px', borderRadius: '50%', background: 'rgba(230, 57, 70, 0.15)' }} />
              <div style={{ position: 'absolute', bottom: '-30px', left: '-30px', width: '150px', height: '150px', borderRadius: '50%', background: 'rgba(59, 130, 246, 0.1)' }} />

              <div style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
                <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🚀</div>
                <h3 style={{ color: 'white', fontSize: '1.5rem', fontWeight: 700, fontFamily: 'Poppins', marginBottom: '0.5rem' }}>10+ Years of</h3>
                <h3 className="gradient-text" style={{ fontSize: '2rem', fontWeight: 800, fontFamily: 'Poppins' }}>Digital Excellence</h3>

                <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginTop: '2rem', flexWrap: 'wrap' }}>
                  {[
                    { icon: '🎯', label: 'Strategy' },
                    { icon: '💡', label: 'Innovation' },
                    { icon: '📊', label: 'Analytics' },
                    { icon: '🤝', label: 'Partnership' },
                  ].map((item, i) => (
                    <div key={i} style={{
                      background: 'rgba(255,255,255,0.08)', borderRadius: '12px',
                      padding: '1rem', textAlign: 'center', minWidth: '80px',
                    }}>
                      <div style={{ fontSize: '1.5rem' }}>{item.icon}</div>
                      <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.75rem', marginTop: '0.3rem' }}>{item.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <div style={{
              position: 'absolute', bottom: '-15px', right: '20px',
              background: 'white', borderRadius: '16px', padding: '1rem 1.5rem',
              boxShadow: '0 10px 40px rgba(0,0,0,0.1)', display: 'flex',
              alignItems: 'center', gap: '0.75rem',
            }}>
              <div style={{
                width: '45px', height: '45px', borderRadius: '50%',
                background: 'linear-gradient(135deg, #e63946, #f97316)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem',
              }}>🏆</div>
              <div>
                <div style={{ fontWeight: 700, color: '#0f172a', fontFamily: 'Poppins', fontSize: '1.1rem' }}>500+</div>
                <div style={{ color: '#6b7280', fontSize: '0.8rem' }}>Happy Clients</div>
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div>
            <span className="section-tag">About Us</span>
            <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '1.5rem' }}>
              We're Passionate About
              <br />
              <span className="gradient-text">Digital Growth</span>
            </h2>
            <p style={{ color: '#6b7280', lineHeight: 1.8, marginBottom: '1.5rem', fontSize: '1rem' }}>
              Founded in 2014, NexusDigital has been at the forefront of digital marketing innovation.
              We're a team of strategists, designers, developers, and marketers who share one common
              goal — helping businesses thrive in the digital landscape.
            </p>
            <p style={{ color: '#6b7280', lineHeight: 1.8, marginBottom: '2.5rem', fontSize: '1rem' }}>
              We believe in a data-driven approach combined with creative excellence. Every campaign we
              launch is backed by thorough research, strategic planning, and a commitment to delivering
              measurable results for our clients.
            </p>

            {/* Feature list */}
            <div className="feature-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2.5rem' }}>
              {['Data-Driven Strategies', 'Creative Excellence', 'Transparent Reporting', 'Dedicated Support'].map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{
                    width: '24px', height: '24px', borderRadius: '50%',
                    background: 'rgba(34, 197, 94, 0.1)', display: 'flex',
                    alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                  }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </div>
                  <span style={{ color: '#0f172a', fontWeight: 500, fontSize: '0.95rem' }}>{item}</span>
                </div>
              ))}
            </div>

            <a href="#contact" className="btn-primary">
              Work With Us
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
