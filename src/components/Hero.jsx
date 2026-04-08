// Free stock video from Mixkit (yoga / nature theme) – swap URL for your own footage
const VIDEO_URL =
  'https://assets.mixkit.co/videos/preview/mixkit-woman-doing-yoga-at-sunset-696-large.mp4'

const PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  size: Math.random() * 6 + 3,
  left: Math.random() * 100,
  delay: Math.random() * 8,
  duration: Math.random() * 10 + 12,
  color: i % 3 === 0 ? '#FF6B35' : i % 3 === 1 ? '#F4A261' : '#2A9D8F',
}))

export default function Hero() {
  const scroll = (id) =>
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="home" className="hero">
      {/* ---- Video background ---- */}
      <video
        className="hero-video"
        src={VIDEO_URL}
        autoPlay
        muted
        loop
        playsInline
      />

      {/* Dark gradient overlay */}
      <div className="hero-overlay" />

      {/* Animated particles */}
      <div className="hero-particles" aria-hidden>
        {PARTICLES.map(p => (
          <div
            key={p.id}
            className="particle"
            style={{
              width: p.size,
              height: p.size,
              left: `${p.left}%`,
              background: p.color,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.duration}s`,
            }}
          />
        ))}
      </div>

      {/* Mountain silhouette SVG */}
      <div className="hero-mountain" aria-hidden>
        <svg viewBox="0 0 1440 220" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M0,220 L0,140 L120,80 L240,120 L360,40 L480,90 L600,20 L720,70 L840,10 L960,60 L1080,30 L1200,80 L1320,50 L1440,90 L1440,220 Z"
            fill="rgba(15,52,96,0.4)"
          />
          <path
            d="M0,220 L0,170 L180,120 L360,155 L540,90 L720,135 L900,70 L1080,110 L1260,80 L1440,125 L1440,220 Z"
            fill="rgba(26,26,46,0.3)"
          />
        </svg>
      </div>

      {/* Content */}
      <div className="hero-content">
        <div className="hero-eyebrow">
          <span>🏔</span> Rishikesh, Uttarakhand, India
        </div>

        <h1 className="hero-title">
          Find Your Inner
          <span className="highlight">Peace &amp; Balance</span>
        </h1>

        <p className="hero-desc">
          Nestled in the sacred Himalayan foothills where the holy Ganges flows,
          Himalaya Siddhi Yog Ashram is your sanctuary for spiritual awakening,
          yoga, and timeless healing.
        </p>

        <div className="hero-btns">
          <a href="#rooms" className="btn-primary"
            onClick={e => { e.preventDefault(); scroll('#rooms') }}>
            Explore Stays
          </a>
          <a href="#services" className="btn-outline"
            onClick={e => { e.preventDefault(); scroll('#services') }}>
            Our Services
          </a>
        </div>

        <div className="hero-stats">
          <div className="stat">
            <span className="stat-num">500+</span>
            <span className="stat-label">Happy Guests</span>
          </div>
          <div className="stat-divider" />
          <div className="stat">
            <span className="stat-num">10+</span>
            <span className="stat-label">Years of Service</span>
          </div>
          <div className="stat-divider" />
          <div className="stat">
            <span className="stat-num">4.9★</span>
            <span className="stat-label">Guest Rating</span>
          </div>
        </div>
      </div>

      <div className="scroll-indicator">Scroll</div>
    </section>
  )
}
