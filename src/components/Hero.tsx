const Hero = () => {
  return (
    <section id="home" className="hero-gradient hero-section" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', position: 'relative' }}>
      <div className="container">
        <div className="grid-2" style={{ position: 'relative' }}>
          {/* Left Content */}
          <div className="hero-text-center" style={{ position: 'relative', zIndex: 1 }}>
            {/* Badge */}
            <div className="hero-badge animate-fade-in-up" style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
              padding: '8px 18px', borderRadius: '50px',
              background: 'rgba(230, 57, 70, 0.15)', border: '1px solid rgba(230, 57, 70, 0.3)',
              marginBottom: '1.5rem',
            }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#e63946', animation: 'pulse 2s infinite' }}></span>
              <span style={{ color: '#e63946', fontSize: '0.85rem', fontWeight: 600 }}>
                #1 Digital Marketing Agency
              </span>
            </div>

            <h1 className="animate-fade-in-up delay-100" style={{
              fontSize: '3.5rem', fontWeight: 800, color: 'white',
              lineHeight: 1.15, fontFamily: 'Poppins, sans-serif', marginBottom: '1.5rem',
            }}>
              We Build Brands
              <br />
              That{' '}
              <span className="gradient-text">Dominate</span>{' '}
              Digital
            </h1>

            <p className="animate-fade-in-up delay-200" style={{
              color: 'rgba(255,255,255,0.65)', fontSize: '1.15rem',
              lineHeight: 1.7, marginBottom: '2.5rem', maxWidth: '500px',
            }}>
              Transform your online presence with data-driven strategies that deliver
              real results. From SEO to social media, we've got you covered.
            </p>

            <div className="hero-btns animate-fade-in-up delay-300" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <a href="#contact" className="btn-primary">
                Get Started Free
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </a>
              <a href="#services" className="btn-secondary">Our Services</a>
            </div>

            {/* Stats */}
            <div className="hero-stats animate-fade-in-up delay-400" style={{ display: 'flex', gap: '3rem', marginTop: '3.5rem', flexWrap: 'wrap' }}>
              {[
                { number: '500+', label: 'Clients Served' },
                { number: '98%', label: 'Success Rate' },
                { number: '10+', label: 'Years Experience' },
              ].map((stat, i) => (
                <div key={i}>
                  <div style={{ fontSize: '2rem', fontWeight: 800, color: 'white', fontFamily: 'Poppins' }}>
                    {stat.number}
                  </div>
                  <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem', marginTop: '0.25rem' }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Dashboard Illustration */}
          <div className="hero-illustration animate-fade-in-right delay-200" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', position: 'relative' }}>
            <div style={{ position: 'relative', width: '100%', maxWidth: '500px' }}>
              <div style={{
                background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(20px)',
                borderRadius: '24px', border: '1px solid rgba(255,255,255,0.1)', padding: '2rem',
                position: 'relative',
              }}>
                {/* Chart Bars */}
                <div style={{ display: 'flex', alignItems: 'flex-end', gap: '12px', height: '180px', marginBottom: '1.5rem' }}>
                  {[40, 65, 45, 80, 55, 90, 70].map((h, i) => (
                    <div key={i} style={{
                      flex: 1, height: `${h}%`, borderRadius: '8px',
                      background: i === 5
                        ? 'linear-gradient(to top, #e63946, #f97316)'
                        : 'linear-gradient(to top, rgba(230, 57, 70, 0.3), rgba(249, 115, 22, 0.3))',
                    }} />
                  ))}
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                  {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => (
                    <span key={day} style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.75rem', flex: 1, textAlign: 'center' }}>{day}</span>
                  ))}
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div style={{ background: 'rgba(255,255,255,0.05)', borderRadius: '12px', padding: '1rem' }}>
                    <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.75rem' }}>Revenue</div>
                    <div style={{ color: '#22c55e', fontSize: '1.3rem', fontWeight: 700, fontFamily: 'Poppins' }}>+147%</div>
                  </div>
                  <div style={{ background: 'rgba(255,255,255,0.05)', borderRadius: '12px', padding: '1rem' }}>
                    <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.75rem' }}>Growth</div>
                    <div style={{ color: '#e63946', fontSize: '1.3rem', fontWeight: 700, fontFamily: 'Poppins' }}>+89%</div>
                  </div>
                </div>
              </div>

              {/* Floating Badge 1 */}
              <div style={{
                position: 'absolute', top: '-20px', right: '-20px',
                background: 'linear-gradient(135deg, #e63946, #f97316)',
                borderRadius: '16px', padding: '1rem 1.2rem',
                boxShadow: '0 10px 30px rgba(230, 57, 70, 0.3)',
              }}>
                <div style={{ color: 'white', fontSize: '0.7rem', opacity: 0.9 }}>Traffic</div>
                <div style={{ color: 'white', fontSize: '1.3rem', fontWeight: 800, fontFamily: 'Poppins' }}>📈 2.4M</div>
              </div>

              {/* Floating Badge 2 */}
              <div style={{
                position: 'absolute', bottom: '-15px', left: '-20px',
                background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(20px)',
                borderRadius: '16px', border: '1px solid rgba(255,255,255,0.15)',
                padding: '0.8rem 1.2rem', display: 'flex', alignItems: 'center', gap: '0.5rem',
              }}>
                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#22c55e' }}></div>
                <span style={{ color: 'white', fontSize: '0.85rem', fontWeight: 600 }}>Live Campaign</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
