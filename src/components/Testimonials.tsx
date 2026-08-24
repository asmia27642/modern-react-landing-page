const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'CEO, TechVenture Inc.',
    quote: 'NexusDigital completely transformed our online presence. Our organic traffic increased by 300% in just 6 months. Their team is incredibly knowledgeable and always goes above and beyond.',
    rating: 5,
    avatar: '👩‍💼',
    avatarBg: 'linear-gradient(135deg, #e63946, #f97316)',
  },
  {
    name: 'Michael Chen',
    role: 'Founder, GrowthStack',
    quote: 'Working with NexusDigital was the best decision we made. Their PPC campaigns delivered a 5x ROI within the first quarter. Highly recommended for any growing business!',
    rating: 5,
    avatar: '👨‍💻',
    avatarBg: 'linear-gradient(135deg, #3b82f6, #6366f1)',
  },
  {
    name: 'Emily Rodriguez',
    role: 'Marketing Director, FreshBite',
    quote: 'The social media strategy they developed helped us grow our following by 150% and increased our engagement rate by 200%. They truly understand what works in the digital space.',
    rating: 5,
    avatar: '👩‍🎨',
    avatarBg: 'linear-gradient(135deg, #22c55e, #10b981)',
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials" style={{ padding: '6rem 1.5rem', background: '#f8f9fa' }}>
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-tag">Testimonials</span>
          <h2 className="section-title">
            What Our <span className="gradient-text">Clients Say</span>
          </h2>
          <p className="section-subtitle">
            Don't just take our word for it. Here's what our amazing clients have to say about working with us.
          </p>
        </div>

        {/* Testimonial Cards */}
        <div className="grid-3" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
          {testimonials.map((testimonial, index) => (
            <div key={index} className="testimonial-card">
              {/* Stars */}
              <div className="stars" style={{ marginBottom: '1.25rem' }}>
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="star">★</span>
                ))}
              </div>

              {/* Quote */}
              <p style={{ color: '#4b5563', lineHeight: 1.8, marginBottom: '2rem', fontSize: '0.95rem', fontStyle: 'italic' }}>
                "{testimonial.quote}"
              </p>

              {/* Author */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{
                  width: '50px', height: '50px', borderRadius: '50%',
                  background: testimonial.avatarBg,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem',
                }}>
                  {testimonial.avatar}
                </div>
                <div>
                  <div style={{ fontWeight: 700, color: '#0f172a', fontFamily: 'Poppins', fontSize: '1rem' }}>
                    {testimonial.name}
                  </div>
                  <div style={{ color: '#6b7280', fontSize: '0.85rem' }}>{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
