const services = [
  {
    icon: '🧘',
    title: 'Yoga Classes',
    desc: 'Traditional Hatha and Ashtanga yoga sessions led by experienced teachers in the heart of Rishikesh.',
  },
  {
    icon: '🪬',
    title: 'Meditation & Pranayama',
    desc: 'Guided breathwork and meditation practices to quiet the mind and awaken inner awareness.',
  },
  {
    icon: '📿',
    title: 'Satsang & Discourse',
    desc: 'Evening spiritual gatherings with kirtan, chanting, and wisdom from sacred scriptures.',
  },
  {
    icon: '🌊',
    title: 'Ganga Aarti Experience',
    desc: 'Participate in the mesmerizing evening Aarti on the banks of the sacred Ganges river.',
  },
  {
    icon: '🍃',
    title: 'Sattvic Cuisine',
    desc: 'Pure vegetarian meals prepared with love and intention — nourishing body, mind and spirit.',
  },
  {
    icon: '🏔',
    title: 'Himalayan Excursions',
    desc: 'Guided visits to sacred temples, pilgrimage sites and nature trails in the Himalayan foothills.',
  },
]

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-label">What We Offer</span>
          <h2 className="section-title">Spiritual Services</h2>
          <p className="section-desc">
            Rooted in ancient tradition, our offerings help you reconnect with your true self.
          </p>
        </div>

        <div className="services-grid">
          {services.map(s => (
            <div className="service-card" key={s.title}>
              <div className="service-icon-wrap">{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
