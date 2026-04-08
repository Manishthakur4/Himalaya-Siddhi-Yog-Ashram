const U = 'https://images.unsplash.com/photo-'
const q = '?auto=format&fit=crop&q=80'

const items = [
  {
    src: `${U}1570168007204-dfb528c6958f${q}&w=800&h=900`,
    label: 'Himalayan Landscape',
    emoji: '🏔',
    tall: true,
  },
  {
    src: `${U}1544367567-0f2fcb009e0b${q}&w=700&h=420`,
    label: 'Morning Yoga',
    emoji: '🧘',
  },
  {
    src: `${U}1518495973542-4542c06a5843${q}&w=700&h=420`,
    label: 'Sacred Forest',
    emoji: '🌿',
  },
  {
    src: `${U}1524230572899-a752b3835840${q}&w=1000&h=420`,
    label: 'Holy Rishikesh',
    emoji: '🌊',
    wide: true,
  },
  {
    src: `${U}1545389336-cf090694435e${q}&w=700&h=420`,
    label: 'Meditation',
    emoji: '📿',
  },
  {
    src: `${U}1591019052241-e4d84ee90666${q}&w=700&h=420`,
    label: 'Spiritual India',
    emoji: '🕉',
  },
  {
    src: `${U}1605524803536-3b1cf95eb8b4${q}&w=700&h=420`,
    label: 'Bhagwat Hall',
    emoji: '🪷',
  },
]

export default function Gallery() {
  return (
    <section id="gallery" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Visual Journey</span>
          <h2 className="section-title">Gallery</h2>
          <p className="section-desc">
            Glimpses of serenity, spirituality and life at our ashram.
          </p>
        </div>

        <div className="gallery-grid">
          {items.map(item => (
            <div
              key={item.label}
              className={`gallery-item${item.tall ? ' g-tall' : ''}${item.wide ? ' g-wide' : ''}`}
            >
              <img
                src={item.src}
                alt={item.label}
                className="gallery-photo"
                loading="lazy"
              />
              <div className="gallery-overlay">
                <span>{item.emoji}</span>
                <p>{item.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
