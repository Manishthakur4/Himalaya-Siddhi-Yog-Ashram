import { useState } from 'react'

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', phone: '', email: '', checkin: '', room: '', message: '' })

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = e => {
    e.preventDefault()
    setSubmitted(true)
    setForm({ name: '', phone: '', email: '', checkin: '', room: '', message: '' })
    setTimeout(() => setSubmitted(false), 5000)
  }

  return (
    <section id="contact" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Get In Touch</span>
          <h2 className="section-title">Book Your Stay</h2>
          <p className="section-desc">
            We would love to welcome you. Reach out and we will help you plan your perfect retreat.
          </p>
        </div>

        <div className="contact-grid">
          {/* Info */}
          <div className="contact-info">
            <div className="info-card">
              <div className="info-icon">📍</div>
              <div>
                <h4>Our Location</h4>
                <p>Street No. 9, Near Veerbhadra Temple,<br />Rishikesh, Uttarakhand, India</p>
              </div>
            </div>
            <div className="info-card">
              <div className="info-icon">📞</div>
              <div>
                <h4>Call Us</h4>
                <p><a href="tel:+918755373778">+91 8755373778</a></p>
              </div>
            </div>
            <div className="info-card">
              <div className="info-icon">✉️</div>
              <div>
                <h4>Email Us</h4>
                <p><a href="mailto:himalayasiddhiyogashram@gmail.com">himalayasiddhiyogashram@gmail.com</a></p>
              </div>
            </div>

            <div className="social-row">
              {/* Facebook */}
              <a href="#" className="social-btn" aria-label="Facebook">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>
              </a>
              {/* Instagram */}
              <a href="#" className="social-btn" aria-label="Instagram">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                </svg>
              </a>
              {/* Twitter / X */}
              <a href="#" className="social-btn" aria-label="Twitter">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/></svg>
              </a>
            </div>
          </div>

          {/* Form */}
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input id="name" name="name" type="text" placeholder="Your name" required value={form.name} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input id="phone" name="phone" type="tel" placeholder="+91 00000 00000" value={form.phone} onChange={handleChange} />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input id="email" name="email" type="email" placeholder="you@example.com" required value={form.email} onChange={handleChange} />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="checkin">Check-in Date</label>
                <input id="checkin" name="checkin" type="date" value={form.checkin} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label htmlFor="room">Room Type</label>
                <select id="room" name="room" value={form.room} onChange={handleChange}>
                  <option value="">Select room type</option>
                  <option>Luxury Room – ₹2,599/night</option>
                  <option>Standard Room – ₹899/night</option>
                  <option>Bhagwat Hall – Enquire</option>
                  <option>Long-term Residency – ₹20,000/month</option>
                </select>
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" rows={4} placeholder="Tell us about your visit, special requirements, or questions..." value={form.message} onChange={handleChange} />
            </div>
            <button type="submit" className="btn-primary btn-full">Send Enquiry 🙏</button>
            {submitted && (
              <div className="form-success">
                ✅ Thank you! We will get back to you soon. Hari Om!
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
