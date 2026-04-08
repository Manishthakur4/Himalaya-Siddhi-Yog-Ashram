const testimonials = [
  {
    stars: '★★★★★',
    text: 'A truly transformative experience. The ashram is peaceful, the staff are warm, and the location near the Ganges is divine. I came seeking peace and found myself.',
    name: 'Rahul Sharma',
    location: 'Delhi, India',
    avatar: 'R',
  },
  {
    stars: '★★★★★',
    text: 'I spent a month here for my mother\'s long-term stay. The environment is incredibly sattvic — daily prayers, yoga, and the sound of the Ganges. Highly recommended for elderly devotees.',
    name: 'Priya Mehta',
    location: 'Mumbai, India',
    avatar: 'P',
    featured: true,
  },
  {
    stars: '★★★★★',
    text: 'The Bhagwat Hall is simply magnificent for events. We organized a satsang here and the atmosphere was absolutely magical. Every detail was taken care of beautifully.',
    name: 'Anand Gupta',
    location: 'Varanasi, India',
    avatar: 'A',
  },
]

export default function Testimonials() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Guest Words</span>
          <h2 className="section-title">What Our Guests Say</h2>
        </div>

        <div className="testimonials-grid">
          {testimonials.map(t => (
            <div key={t.name} className={`testi-card${t.featured ? ' testi-card--featured' : ''}`}>
              <div className="testi-stars">{t.stars}</div>
              <span className="quote-mark">"</span>
              <p className="testi-text">{t.text}</p>
              <div className="testi-author">
                <div className="testi-avatar">{t.avatar}</div>
                <div>
                  <strong className="testi-name">{t.name}</strong>
                  <span className="testi-location">{t.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
