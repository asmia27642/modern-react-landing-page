const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer" style={{ padding: '5rem 1.5rem 0', color: 'rgba(255,255,255,0.7)' }}>
      <div className="container">
        {/* Main Footer */}
        <div className="footer-grid" style={{ paddingBottom: '3rem', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
          {/* Brand Column */}
          <div className="footer-brand">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.25rem' }}>
              <div style={{
                width: '42px', height: '42px', borderRadius: '12px',
                background: 'linear-gradient(135deg, #e63946, #f97316)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'Poppins, sans-serif', fontWeight: 800,
                fontSize: '1.2rem', color: 'white',
              }}>
                N
              </div>
              <span style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '1.3rem', color: 'white' }}>
                Nexus<span style={{ color: '#e63946' }}>Digital</span>
              </span>
            </div>
            <p style={{ lineHeight: 1.7, marginBottom: '1.5rem', fontSize: '0.9rem', maxWidth: '300px' }}>
              Your trusted partner in digital growth. We help businesses build powerful online presences that drive real results.
            </p>

            {/* Social Icons */}
            <div className="footer-social" style={{ display: 'flex', gap: '0.75rem' }}>
              <a className="social-icon" href="#" style={{ textDecoration: 'none', color: 'white' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                </svg>
              </a>
              <a className="social-icon" href="#" style={{ textDecoration: 'none', color: 'white' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path>
                </svg>
              </a>
              <a className="social-icon" href="#" style={{ textDecoration: 'none', color: 'white' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
              <a className="social-icon" href="#" style={{ textDecoration: 'none', color: 'white' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                  <rect x="2" y="9" width="4" height="12"></rect>
                  <circle cx="4" cy="4" r="2"></circle>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ color: 'white', fontFamily: 'Poppins', fontWeight: 700, fontSize: '1.05rem', marginBottom: '1.25rem' }}>Quick Links</h4>
            {['Home', 'About Us', 'Services', 'Portfolio', 'Contact'].map((link) => (
              <a key={link} className="footer-link" href={`#${link.toLowerCase().replace(' ', '-')}`} style={{
                display: 'block', color: 'rgba(255,255,255,0.6)',
                textDecoration: 'none', marginBottom: '0.75rem', fontSize: '0.9rem',
              }}>
                {link}
              </a>
            ))}
          </div>

          {/* Services */}
          <div>
            <h4 style={{ color: 'white', fontFamily: 'Poppins', fontWeight: 700, fontSize: '1.05rem', marginBottom: '1.25rem' }}>Services</h4>
            {['SEO Optimization', 'Social Media', 'Web Design', 'PPC Ads', 'Content Marketing'].map((link) => (
              <a key={link} className="footer-link" href="#services" style={{
                display: 'block', color: 'rgba(255,255,255,0.6)',
                textDecoration: 'none', marginBottom: '0.75rem', fontSize: '0.9rem',
              }}>
                {link}
              </a>
            ))}
          </div>

          {/* Contact Info */}
          <div>
            <h4 style={{ color: 'white', fontFamily: 'Poppins', fontWeight: 700, fontSize: '1.05rem', marginBottom: '1.25rem' }}>Contact Us</h4>
            <div style={{ marginBottom: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', marginBottom: '0.75rem' }}>
                <span style={{ fontSize: '1rem', marginTop: '2px' }}>📍</span>
                <span style={{ fontSize: '0.9rem', lineHeight: 1.5 }}>123 Marketing Street, Digital City, 10001</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                <span>📧</span>
                <span style={{ fontSize: '0.9rem' }}>hello@nexusdigital.com</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <span>📞</span>
                <span style={{ fontSize: '0.9rem' }}>+1 (555) 123-4567</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.5rem 0', flexWrap: 'wrap', gap: '1rem' }}>
          <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.4)' }}>
            © {currentYear} NexusDigital. All rights reserved.
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <span style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.4)' }}>Crafted with</span>
            <span style={{ color: '#e63946', fontSize: '0.85rem' }}>❤</span>
            <span style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.4)' }}>by</span>
            <span style={{
              background: 'linear-gradient(135deg, #e63946, #f97316)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
              fontWeight: 700, fontFamily: 'Poppins, sans-serif', fontSize: '0.95rem',
            }}>
              Umme Asmia
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
