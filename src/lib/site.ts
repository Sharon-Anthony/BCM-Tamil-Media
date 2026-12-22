export const site = {
  name: 'BCM Tamil Media',
  nameTa: 'BCM தமிழ் மீடியா',
  tagline: 'பிரிட்டிஷ் கொலம்பியா தமிழர்களின் குரல்',
  taglineEn: 'The voice of Tamils in British Columbia',
  description:
    'பிரிட்டிஷ் கொலம்பியா தமிழ் சமூகத்துக்கான செய்திகள், நிகழ்வுகள், வீடு & வாடகை விளம்பரங்கள், வகுப்புகள் மற்றும் உணவகங்கள்.',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || '',
}

// Client's social page links go here
export const socials = [
  { name: 'Facebook', href: '#', color: '#1877f2' },
  { name: 'Instagram', href: '#', color: '#d62976' },
  { name: 'YouTube', href: '#', color: '#ff0000' },
  { name: 'TikTok', href: '#', color: '#000000' },
]

export const nav = [
  { href: '/', ta: 'முகப்பு' },
  { href: '/news?category=canada', ta: 'கனடா செய்திகள்' },
  { href: '/news?category=immigration', ta: 'குடிவரவு' },
  { href: '/news?category=jobs', ta: 'வேலைவாய்ப்பு' },
  { href: '/news?category=business', ta: 'வணிகம்' },
  { href: '/events', ta: 'சமூக நிகழ்வுகள்' },
  { href: '/restaurants', ta: 'BC Focus' },
  { href: '/videos', ta: 'வீடியோக்கள்' },
]
