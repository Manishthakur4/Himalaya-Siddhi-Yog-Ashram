const ABOUT_IMG = 'https://images.unsplash.com/photo-1524230572899-a752b3835840?auto=format&fit=crop&w=900&q=85'

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="about-grid">

          {/* Visual */}
          <div className="about-visual">
            <div className="bg-circle-1" />
            <div className="bg-circle-2" />

            {/* Real photograph */}
            <div className="about-img-wrap">
              <img
                src={ABOUT_IMG}
                alt="Rishikesh — holy Ganges and Himalayan foothills"
                className="about-img"
                loading="lazy"
              />
              <div className="about-img-badge">
                <span>🕉</span>
                <span>Rishikesh, India</span>
              </div>
            </div>

            <div className="float-card float-card-1">
              <span className="fc-icon">🧘</span>
              <span>Daily Yoga &amp; Meditation</span>
            </div>
            <div className="float-card float-card-2">
              <span className="fc-icon">🌿</span>
              <span>Organic Sattvic Meals</span>
            </div>
            <div className="float-card float-card-3">
              <span className="fc-icon">🙏</span>
              <span>Near Veerbhadra Temple</span>
            </div>
            <div className="float-card float-card-4">
              <span className="fc-icon">🌊</span>
              <span>Holy Ganga Views</span>
            </div>
          </div>

          {/* Text */}
          <div className="about-text">
            <span className="section-label">Our Story</span>
            <h2 className="section-title">
              More Than a Stay —<br /><em>A Spiritual Experience</em>
            </h2>
            <p>
              Himalaya Siddhi Yog Ashram is a sacred space set in the mystical city of
              Rishikesh, Uttarakhand — where the mighty Ganges cuts through the foothills
              of the Himalayas. We are not just an accommodation; we are a journey inward.
            </p>
            <p>
              Whether you seek yoga, meditation, spiritual wisdom, or simply the peace of nature —
              our ashram opens its doors to seekers from every walk of life. Elderly residents find
              comfort and community, pilgrims find purpose, and travellers find stillness.
            </p>

            <div className="about-features">
              <div className="feature-item">
                <div className="feature-icon">📍</div>
                <div>
                  <h4>Prime Location</h4>
                  <p>Street No. 9, Near Veerbhadra Temple, Rishikesh, Uttarakhand</p>
                </div>
              </div>
              <div className="feature-item">
                <div className="feature-icon">📞</div>
                <div>
                  <h4>Always Available</h4>
                  <p>+91 8755373778 — Ready to assist you anytime</p>
                </div>
              </div>
            </div>

            <a href="#contact" className="btn-primary"
              onClick={e => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }}>
              Connect With Us
            </a>
          </div>

        </div>
      </div>
    </section>
  )
}
