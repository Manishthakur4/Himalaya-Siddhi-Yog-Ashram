const items = [
  '🕉 Yoga Retreats', '✦', '🌿 Spiritual Healing', '✦',
  '🏔 Himalayan Serenity', '✦', '🕉 Bhagwat Hall', '✦',
  '🌊 Ganges Blessings', '✦', '🪷 Meditation Sessions', '✦',
  '🙏 Sacred Rishikesh', '✦', '🧘 Daily Yoga', '✦',
]

export default function Marquee() {
  const doubled = [...items, ...items]
  return (
    <div className="marquee-strip">
      <div className="marquee-track">
        {doubled.map((item, i) => (
          <span key={i}>{item}</span>
        ))}
      </div>
    </div>
  )
}
