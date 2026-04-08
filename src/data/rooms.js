const U = 'https://images.unsplash.com/photo-'
const q = '?auto=format&fit=crop&w=1200&q=80'
const qSm = '?auto=format&fit=crop&w=600&q=80'

export const rooms = [
  {
    id: 'luxury',
    icon: '🌟',
    badge: 'Most Popular',
    title: 'Luxury Rooms',
    subtitle: 'Himalayan Elegance Meets Modern Comfort',
    desc: 'Beautifully designed for a restful stay with all essential amenities and a touch of Himalayan elegance. Wake up to mountain breezes and birdsong, with every comfort carefully curated for your relaxation.',
    longDesc: `Our Luxury Rooms combine the serenity of the Himalayas with the comforts of modern hospitality.
Each room is thoughtfully decorated with warm tones, natural textures, and spiritual accents that create
an atmosphere of calm and renewal. Large windows frame the mountains, letting you wake up to the golden
light of the Himalayan sunrise every morning. Whether you are here for a yoga retreat or a spiritual
pilgrimage, our luxury rooms ensure your body is as nurtured as your soul.`,
    priceLabel: 'Starting at',
    price: '₹2,599',
    unit: '/night',
    cta: 'Book Now',
    // Main thumbnail shown on cards
    thumbnail: `${U}1631049307264-da0ec9d70304${qSm}`,
    // Hero image on detail page
    heroImage: `${U}1631049307264-da0ec9d70304${q}`,
    // Gallery images on detail page
    gallery: [
      `${U}1631049307264-da0ec9d70304${q}`,
      `${U}1522771739844-6a9a482c4343${q}`,
      `${U}1578683010236-d716f9a3f461${q}`,
      `${U}1596701062351-8ac7439de7f4${q}`,
      `${U}1571508601891-ca5e7a713859${q}`,
      `${U}1560185127-6ed189af22d3${q}`,
    ],
    amenities: [
      { icon: '🏔', label: 'Mountain View' },
      { icon: '❄️', label: 'Air Conditioning' },
      { icon: '📺', label: 'Smart TV' },
      { icon: '🚿', label: 'Hot Water Shower' },
      { icon: '🛏', label: 'King Size Bed' },
      { icon: '🧹', label: 'Daily Housekeeping' },
      { icon: '☕', label: 'Tea / Coffee Maker' },
      { icon: '🔒', label: 'In-room Safe' },
      { icon: '📶', label: 'Free Wi-Fi' },
      { icon: '🍽', label: 'Breakfast Included' },
      { icon: '🧘', label: 'Yoga Mat Provided' },
      { icon: '🕯', label: 'Meditation Corner' },
    ],
    rules: ['Check-in: 12:00 PM', 'Check-out: 11:00 AM', 'No smoking', 'Pets not allowed', 'Quiet hours: 10 PM – 6 AM'],
    // YouTube video ID for virtual tour — replace with your own
    videoId: 'kN0iD4s_4GE',
  },
  {
    id: 'standard',
    icon: '🌿',
    title: 'Standard Rooms',
    subtitle: 'Peaceful, Pure & Comfortable',
    desc: 'A quiet sanctuary that provides all you need for your spiritual journey — clean, comfortable, and calm.',
    longDesc: `Our Standard Rooms are the perfect choice for pilgrims, solo seekers, and budget-conscious travellers
who don't want to compromise on cleanliness or comfort. These rooms are naturally ventilated with fresh
Himalayan air, kept spotlessly clean, and imbued with the peaceful energy of the ashram. Simple yet soulful,
they are designed to support your inward journey without distraction.`,
    priceLabel: 'Starting at',
    price: '₹899',
    unit: '/night',
    cta: 'Book Now',
    thumbnail: `${U}1582719478250-c89cae4dc85b${qSm}`,
    heroImage: `${U}1582719478250-c89cae4dc85b${q}`,
    gallery: [
      `${U}1582719478250-c89cae4dc85b${q}`,
      `${U}1555854147-58ff2e0b7fb8${q}`,
      `${U}1493770348161-369560ae357d${q}`,
      `${U}1512917774080-9991f1c4c750${q}`,
    ],
    amenities: [
      { icon: '🌬', label: 'Natural Ventilation' },
      { icon: '🚿', label: 'Hot Water Shower' },
      { icon: '🛏', label: 'Comfortable Bed' },
      { icon: '📶', label: 'Free Wi-Fi' },
      { icon: '🧹', label: 'Daily Housekeeping' },
      { icon: '🔌', label: 'Power Backup' },
      { icon: '🧘', label: 'Yoga Mat Provided' },
      { icon: '☕', label: 'Morning Tea' },
    ],
    rules: ['Check-in: 12:00 PM', 'Check-out: 11:00 AM', 'No smoking', 'Quiet hours: 9 PM – 6 AM'],
    videoId: 'kN0iD4s_4GE',
  },
  {
    id: 'bhagwat-hall',
    icon: '🪷',
    title: 'Bhagwat Hall',
    subtitle: 'Sacred Space for Divine Gatherings',
    desc: 'A serene and sacred event space designed for spiritual gatherings, kirtans, satsangs, and discourses.',
    longDesc: `Bhagwat Hall is the spiritual heart of Himalaya Siddhi Yog Ashram. This magnificent hall has
hosted hundreds of satsangs, kirtan sessions, yoga teacher trainings, and sacred ceremonies. With its
traditional decor, high ceilings, and acoustics designed for chanting, the hall creates a naturally
elevating atmosphere. Whether you are hosting an intimate meditation circle or a large spiritual event,
Bhagwat Hall transforms every gathering into a divine experience.`,
    priceLabel: 'Enquire for',
    price: 'Pricing',
    unit: '',
    cta: 'Enquire',
    thumbnail: `${U}1605524803536-3b1cf95eb8b4${qSm}`,
    heroImage: `${U}1605524803536-3b1cf95eb8b4${q}`,
    gallery: [
      `${U}1605524803536-3b1cf95eb8b4${q}`,
      `${U}1519802772250-a52a9af0eacb${q}`,
      `${U}1544367567-0f2fcb009e0b${q}`,
      `${U}1545389336-cf090694435e${q}`,
    ],
    amenities: [
      { icon: '🎤', label: 'Audio System' },
      { icon: '📽', label: 'Projector' },
      { icon: '🌸', label: 'Ritual Decor' },
      { icon: '🪑', label: 'Seating up to 200' },
      { icon: '🧘', label: 'Yoga Space' },
      { icon: '🎵', label: 'Harmonium / Tabla' },
      { icon: '💡', label: 'Ambient Lighting' },
      { icon: '🚿', label: 'Attached Facilities' },
    ],
    rules: ['Booking required 7 days in advance', 'No footwear inside', 'Dress code: Traditional / Modest', 'Sattvic food only'],
    videoId: 'kN0iD4s_4GE',
  },
  {
    id: 'long-term',
    icon: '🏡',
    title: 'Long-Term Elderly Residency',
    subtitle: 'Spend Your Golden Years in Divine Serenity',
    desc: 'A blessed home for senior devotees — daily yoga, sattvic meals, bhakti community, and the chants of the Ganges.',
    longDesc: `Our Long-Term Elderly Residency is a lovingly designed home-away-from-home for senior devotees
who wish to spend their golden years immersed in spirituality, nature, and community. Residents enjoy
daily yoga and prayer sessions, nourishing sattvic meals, the sound of the holy Ganges, and the
warmth of a family-like ashram community. With basic medical support and personal care coordination,
your health and well-being are always looked after. This is not just a stay — it is a sacred sanctuary
for life's most beautiful chapter.`,
    priceLabel: 'Monthly Residency',
    price: '₹20,000',
    unit: '/month',
    cta: 'Enquire Now',
    thumbnail: `${U}1586023492125-27b2c045efd7${qSm}`,
    heroImage: `${U}1586023492125-27b2c045efd7${q}`,
    gallery: [
      `${U}1586023492125-27b2c045efd7${q}`,
      `${U}1493770348161-369560ae357d${q}`,
      `${U}1545389336-cf090694435e${q}`,
      `${U}1524230572899-a752b3835840${q}`,
      `${U}1518495973542-4542c06a5843${q}`,
    ],
    amenities: [
      { icon: '🧘', label: 'Daily Yoga & Prayer' },
      { icon: '🍃', label: 'Sattvic Meals' },
      { icon: '🌊', label: 'Ganges Chants' },
      { icon: '👨‍⚕️', label: 'Medical Support' },
      { icon: '🤝', label: 'Personal Care' },
      { icon: '📿', label: 'Bhakti Community' },
      { icon: '🏕', label: 'Garden Walks' },
      { icon: '🔒', label: 'Safe & Secure' },
    ],
    rules: ['Minimum stay: 1 month', 'Age: 55+', 'Medical records required', 'No smoking / alcohol', 'Vegetarian diet mandatory'],
    videoId: 'kN0iD4s_4GE',
  },
]

export const getRoomById = (id) => rooms.find(r => r.id === id)
