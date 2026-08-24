const services = [
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#e63946" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8"></circle>
        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
        <line x1="11" y1="8" x2="11" y2="14"></line>
        <line x1="8" y1="11" x2="14" y2="11"></line>
      </svg>
    ),
    title: 'SEO Optimization',
    description: 'Boost your search engine rankings and drive organic traffic with our proven SEO strategies and technical optimization.',
    gradient: 'linear-gradient(135deg, rgba(230, 57, 70, 0.1), rgba(230, 57, 70, 0.05))',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#e63946" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
        <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
      </svg>
    ),
    title: 'Social Media Marketing',
    description: 'Engage your audience across all platforms with compelling content strategies and targeted social campaigns.',
    gradient: 'linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(59, 130, 246, 0.05))',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#e63946" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
        <line x1="8" y1="21" x2="16" y2="21"></line>
        <line x1="12" y1="17" x2="12" y2="21"></line>
      </svg>
    ),
    title: 'Web Design & Development',
    description: 'Create stunning, high-converting websites that deliver exceptional user experiences and drive results.',
    gradient: 'linear-gradient(135deg, rgba(168, 85, 247, 0.1), rgba(168, 85, 247, 0.05))',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#e63946" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
      </svg>
    ),
    title: 'PPC Advertising',
    description: 'Maximize your ROI with precisely targeted pay-per-click campaigns on Google, Facebook, and beyond.',
    gradient: 'linear-gradient(135deg, rgba(34, 197, 94, 0.1), rgba(34, 197, 94, 0.05))',
  },
];

const Services = () => {
  return (
    <section id="services" style={{ padding: '6rem 1.5rem', background: '#f8f9fa' }}>
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-tag">What We Offer</span>
          <h2 className="section-title">
            Services That Drive <span className="gradient-text">Results</span>
          </h2>
          <p className="section-subtitle">
            We offer a comprehensive suite of digital marketing services designed to help your business grow and succeed online.
          </p>
        </div>

        {/* Service Cards Grid */}
        <div className="grid-4" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon" style={{ background: service.gradient }}>
                {service.icon}
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#0f172a', marginBottom: '0.75rem', fontFamily: 'Poppins' }}>
                {service.title}
              </h3>
              <p style={{ color: '#6b7280', lineHeight: 1.7, fontSize: '0.95rem' }}>
                {service.description}
              </p>
              <a href="#contact" className="learn-more-link" style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
                marginTop: '1.5rem', color: '#e63946', textDecoration: 'none',
                fontWeight: 600, fontSize: '0.9rem', transition: 'gap 0.3s ease',
              }}>
                Learn More
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
