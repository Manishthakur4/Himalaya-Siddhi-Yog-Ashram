const quickLinks = ['Home', 'About', 'Rooms', 'Services', 'Gallery', 'Contact']
const accommodations = ['Luxury Rooms', 'Standard Rooms', 'Bhagwat Hall', 'Elderly Residency']

export default function Footer() {
  const scrollTo = (id) => document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">

          {/* Brand */}
          <div className="footer-brand">
            <div className="nav-logo" style={{ marginBottom: 16 }}>
              <span className="logo-om" style={{ color: '#FF6B35' }}>ॐ</span>
              <div className="logo-text">
                <span className="logo-main" style={{ color: '#fff' }}>Himalaya Siddhi</span>
                <span className="logo-sub" style={{ color: 'rgba(255,255,255,0.5)' }}>Yog Ashram</span>
              </div>
            </div>
            <p>A sacred space for spiritual seekers in the foothills of the Himalayas, Rishikesh, Uttarakhand.</p>
          </div>

          {/* Quick Links */}
          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              {quickLinks.map(l => (
                <li key={l}>
                  <a href={`#${l.toLowerCase()}`}
                     onClick={e => { e.preventDefault(); scrollTo(`#${l.toLowerCase()}`) }}>
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Accommodations */}
          <div className="footer-col">
            <h4>Stays</h4>
            <ul>
              {accommodations.map(a => (
                <li key={a}>
                  <a href="#rooms" onClick={e => { e.preventDefault(); scrollTo('#rooms') }}>{a}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-col">
            <h4>Contact</h4>
            <p>📍 Street No. 9, Near Veerbhadra Temple, Rishikesh, Uttarakhand</p>
            <p>📞 <a href="tel:+918755373778">+91 8755373778</a></p>
            <p>✉️ <a href="mailto:himalayasiddhiyogashram@gmail.com">himalayasiddhiyogashram@gmail.com</a></p>
          </div>

        </div>

        <div className="footer-bottom">
          <p>© 2024 Himalaya Siddhi Yog Ashram. All rights reserved. | Rishikesh, Uttarakhand</p>
          <p className="footer-mantra">ॐ शान्तिः शान्तिः शान्तिः</p>
        </div>
      </div>
    </footer>
  )
}
