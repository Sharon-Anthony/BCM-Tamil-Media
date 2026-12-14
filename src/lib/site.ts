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

export const nav = [
  { href: '/', ta: 'முகப்பு', en: 'Home' },
  { href: '/news', ta: 'செய்திகள்', en: 'News' },
  { href: '/videos', ta: 'காணொளிகள்', en: 'Videos' },
  { href: '/events', ta: 'நிகழ்வுகள்', en: 'Events' },
  { href: '/real-estate', ta: 'வீடு & வாடகை', en: 'Real estate' },
  { href: '/classes', ta: 'வகுப்புகள்', en: 'Classes' },
  { href: '/restaurants', ta: 'உணவகங்கள்', en: 'BC Focus' },
  { href: '/directory', ta: 'வணிக விவரம்', en: 'Directory' },
]
