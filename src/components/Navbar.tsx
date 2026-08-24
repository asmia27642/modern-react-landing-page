import { useState, useEffect } from 'react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    const handleResize = () => {
      if (window.innerWidth > 768) setMenuOpen(false);
    };
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            {/* Logo */}
            <a href="#home" style={{ textDecoration: 'none' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <div style={{
                  width: '42px', height: '42px', borderRadius: '12px',
                  background: 'linear-gradient(135deg, #e63946, #f97316)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: 'Poppins, sans-serif', fontWeight: 800,
                  fontSize: '1.2rem', color: 'white',
                }}>
                  N
                </div>
                <span style={{
                  fontFamily: 'Poppins, sans-serif', fontWeight: 700,
                  fontSize: '1.3rem', color: 'white',
                }}>
                  Nexus<span style={{ color: '#e63946' }}>Digital</span>
                </span>
              </div>
            </a>

            {/* Desktop Nav */}
            <div className="desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
              {navLinks.map((link) => (
                <a key={link.name} href={link.href} className="nav-link" style={{
                  color: 'rgba(255,255,255,0.8)', textDecoration: 'none',
                  fontSize: '0.95rem', fontWeight: 500,
                }}>
                  {link.name}
                </a>
              ))}
              <a href="#contact" className="btn-primary" style={{ padding: '10px 24px', fontSize: '0.9rem' }}>
                Get a Quote
              </a>
            </div>

            {/* Hamburger */}
            <div className={`hamburger ${menuOpen ? 'active' : ''}`} onClick={() => setMenuOpen(!menuOpen)}>
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`mobile-overlay ${menuOpen ? 'active' : ''}`} onClick={() => setMenuOpen(false)} />
      <div className={`mobile-menu ${menuOpen ? 'active' : ''}`}>
        {navLinks.map((link) => (
          <a key={link.name} href={link.href} onClick={() => setMenuOpen(false)} style={{
            color: 'rgba(255,255,255,0.8)', textDecoration: 'none',
            fontSize: '1.2rem', fontWeight: 500, padding: '0.5rem 0',
            borderBottom: '1px solid rgba(255,255,255,0.1)',
          }}>
            {link.name}
          </a>
        ))}
        <a href="#contact" className="btn-primary" onClick={() => setMenuOpen(false)} style={{ marginTop: '1rem', justifyContent: 'center' }}>
          Get a Quote
        </a>
      </div>
    </>
  );
};

export default Navbar;
