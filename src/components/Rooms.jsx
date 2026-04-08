import { Link } from 'react-router-dom'
import { rooms } from '../data/rooms'

function RoomCard({ room, wide }) {
  return (
    <div className={`room-card ${wide ? 'room-card-wide' : ''}`}>
      {room.badge && <div className="room-badge">{room.badge}</div>}

      {/* Room photo */}
      <div className="room-img-wrap">
        <img
          src={room.thumbnail}
          alt={room.title}
          className="room-img"
          loading="lazy"
        />
        <div className="room-img-overlay">
          <Link to={`/room/${room.id}`} className="room-view-btn">View Details</Link>
        </div>
      </div>

      <div className={`room-body ${wide ? 'room-body-wide' : ''}`}>
        <div className="room-body-left">
          <div className="room-icon-inline">{room.icon}</div>
          <h3>{room.title}</h3>
          <p>{room.desc}</p>
          <ul className="room-features">
            {room.amenities.slice(0, 4).map(a => (
              <li key={a.label}>{a.icon} {a.label}</li>
            ))}
          </ul>
        </div>
        <div className="room-body-right">
          <div className="room-price">
            <span className="price-from">{room.priceLabel}</span>
            <span className="price-val">
              {room.price}
              {room.unit && <span className="price-night">{room.unit}</span>}
            </span>
          </div>
          <Link to={`/room/${room.id}`} className="btn-room">
            View Room →
          </Link>
        </div>
      </div>
    </div>
  )
}

export default function Rooms() {
  const [first, ...rest] = rooms
  const standards = rooms.slice(0, 3)
  const longTerm  = rooms[3]

  return (
    <section id="rooms" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Accommodations</span>
          <h2 className="section-title">Rooms &amp; Spaces</h2>
          <p className="section-desc">
            From serene budget rooms to luxurious suites and long-term spiritual residences —
            we have the perfect space for your journey.
          </p>
        </div>

        <div className="rooms-grid">
          {standards.map(r => <RoomCard key={r.id} room={r} />)}
          <RoomCard room={longTerm} wide />
        </div>
      </div>
    </section>
  )
}
