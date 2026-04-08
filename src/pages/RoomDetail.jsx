import { useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { getRoomById, rooms } from '../data/rooms'

export default function RoomDetail() {
  const { id }       = useParams()
  const navigate     = useNavigate()
  const room         = getRoomById(id)
  const [active, setActive]       = useState(0)
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', phone: '', checkin: '', checkout: '', guests: '1', message: '' })

  if (!room) {
    return (
      <div className="not-found">
        <h2>Room not found</h2>
        <Link to="/" className="btn-primary">← Back to Home</Link>
      </div>
    )
  }

  const otherRooms = rooms.filter(r => r.id !== id)

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  const handleSubmit = e => {
    e.preventDefault()
    setSubmitted(true)
    setForm({ name: '', email: '', phone: '', checkin: '', checkout: '', guests: '1', message: '' })
    setTimeout(() => setSubmitted(false), 5000)
  }

  return (
    <div className="detail-page">

      {/* ── Hero ── */}
      <div className="detail-hero">
        <img
          src={room.heroImage}
          alt={room.title}
          className="detail-hero-img"
        />
        <div className="detail-hero-overlay" />
        <div className="detail-hero-content">
          <button className="back-btn" onClick={() => navigate(-1)}>← Back</button>
          <span className="detail-icon">{room.icon}</span>
          <h1>{room.title}</h1>
          <p>{room.subtitle}</p>
          <div className="detail-price-pill">
            {room.priceLabel} <strong>{room.price}</strong>{room.unit}
          </div>
        </div>
      </div>

      <div className="container">

        {/* ── Gallery ── */}
        <section className="detail-gallery-section">
          <div className="detail-gallery-main">
            <img
              src={room.gallery[active]}
              alt={`${room.title} view ${active + 1}`}
              className="detail-main-photo"
            />
            <div className="gallery-nav">
              <button
                className="gnav-btn"
                onClick={() => setActive(a => (a - 1 + room.gallery.length) % room.gallery.length)}
              >‹</button>
              <span>{active + 1} / {room.gallery.length}</span>
              <button
                className="gnav-btn"
                onClick={() => setActive(a => (a + 1) % room.gallery.length)}
              >›</button>
            </div>
          </div>
          <div className="detail-gallery-thumbs">
            {room.gallery.map((src, i) => (
              <button
                key={i}
                className={`thumb-btn ${active === i ? 'thumb-active' : ''}`}
                onClick={() => setActive(i)}
              >
                <img src={src.replace('w=1200', 'w=300')} alt={`view ${i + 1}`} loading="lazy" />
              </button>
            ))}
          </div>
        </section>

        {/* ── Main content grid ── */}
        <div className="detail-grid">

          {/* Left column */}
          <div className="detail-left">

            {/* Description */}
            <section className="detail-section">
              <h2 className="detail-section-title">About This Room</h2>
              {room.longDesc.split('\n').filter(Boolean).map((para, i) => (
                <p key={i} className="detail-para">{para.trim()}</p>
              ))}
            </section>

            {/* Amenities */}
            <section className="detail-section">
              <h2 className="detail-section-title">Amenities &amp; Features</h2>
              <div className="amenities-grid">
                {room.amenities.map(a => (
                  <div key={a.label} className="amenity-chip">
                    <span className="amenity-icon">{a.icon}</span>
                    <span>{a.label}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Rules */}
            <section className="detail-section">
              <h2 className="detail-section-title">Room Rules</h2>
              <ul className="rules-list">
                {room.rules.map(r => (
                  <li key={r}>
                    <span className="rule-dot">●</span> {r}
                  </li>
                ))}
              </ul>
            </section>

            {/* ── VIDEO TOUR ── */}
            <section className="detail-section">
              <h2 className="detail-section-title">📽 Virtual Tour</h2>
              <p className="detail-para" style={{ marginBottom: 20 }}>
                Take a virtual tour of our ashram and experience the sacred atmosphere of
                Rishikesh from wherever you are.
              </p>
              <div className="video-wrap">
                <iframe
                  src={`https://www.youtube.com/embed/${room.videoId}?rel=0&modestbranding=1&color=white`}
                  title={`${room.title} – Virtual Tour`}
                  className="video-iframe"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </section>

          </div>

          {/* Right column — Booking */}
          <div className="detail-right">
            <div className="booking-card">
              <div className="booking-card-header">
                <div>
                  <span className="booking-price">{room.price}</span>
                  <span className="booking-unit">{room.unit || ' — Enquire'}</span>
                </div>
                <div className="booking-stars">★★★★★</div>
              </div>

              <form onSubmit={handleSubmit} className="booking-form">
                <div className="form-group">
                  <label htmlFor="b-name">Full Name</label>
                  <input id="b-name" name="name" type="text" placeholder="Your name" required value={form.name} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label htmlFor="b-email">Email</label>
                  <input id="b-email" name="email" type="email" placeholder="you@example.com" required value={form.email} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label htmlFor="b-phone">Phone</label>
                  <input id="b-phone" name="phone" type="tel" placeholder="+91 00000 00000" value={form.phone} onChange={handleChange} />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="b-ci">Check-in</label>
                    <input id="b-ci" name="checkin" type="date" value={form.checkin} onChange={handleChange} />
                  </div>
                  <div className="form-group">
                    <label htmlFor="b-co">Check-out</label>
                    <input id="b-co" name="checkout" type="date" value={form.checkout} onChange={handleChange} />
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="b-guests">Guests</label>
                  <select id="b-guests" name="guests" value={form.guests} onChange={handleChange}>
                    {[1,2,3,4].map(n => <option key={n}>{n}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="b-msg">Special Requests</label>
                  <textarea id="b-msg" name="message" rows={3} placeholder="Any special requirements..." value={form.message} onChange={handleChange} />
                </div>
                <button type="submit" className="btn-primary btn-full">
                  Send Booking Request 🙏
                </button>
                {submitted && (
                  <div className="form-success">
                    ✅ Request received! We will confirm within 24 hours. Hari Om!
                  </div>
                )}
              </form>

              <div className="booking-contact">
                <p>Or call us directly:</p>
                <a href="tel:+918755373778" className="booking-phone">📞 +91 8755373778</a>
              </div>
            </div>

            {/* Price summary */}
            <div className="price-summary">
              <h4>Price Includes</h4>
              <ul>
                <li>✓ All taxes &amp; fees</li>
                <li>✓ Morning yoga session</li>
                <li>✓ Wi-Fi access</li>
                <li>✓ Daily housekeeping</li>
              </ul>
            </div>
          </div>

        </div>

        {/* ── Other Rooms ── */}
        <section className="detail-section" style={{ marginTop: 80 }}>
          <h2 className="detail-section-title">Other Accommodations</h2>
          <div className="other-rooms-grid">
            {otherRooms.map(r => (
              <Link to={`/room/${r.id}`} key={r.id} className="other-room-card">
                <img src={r.thumbnail} alt={r.title} loading="lazy" />
                <div className="other-room-info">
                  <span className="other-room-icon">{r.icon}</span>
                  <div>
                    <strong>{r.title}</strong>
                    <span>{r.price}{r.unit}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

      </div>
    </div>
  )
}
