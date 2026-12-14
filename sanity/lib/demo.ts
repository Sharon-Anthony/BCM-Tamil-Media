import type {
  Breaking, Business, Category, ClassItem, CommunityEvent, Post, Property, Rental, Restaurant, Video,
} from '@/lib/types'

/* Demo content shown until NEXT_PUBLIC_SANITY_PROJECT_ID is set.
   Dates are relative to "now" so events never go stale. */

const hoursAgo = (h: number) => new Date(Date.now() - h * 3600_000).toISOString()
const daysAhead = (d: number) => new Date(Date.now() + d * 86400_000).toISOString().slice(0, 10)
const daysAgo = (d: number) => daysAhead(-d)

const block = (text: string, i: number) => ({
  _type: 'block', _key: `b${i}`, style: 'normal', markDefs: [],
  children: [{ _type: 'span', _key: `s${i}`, text, marks: [] }],
})
const body = (...paras: string[]) => paras.map(block)

export const demoCategories: Category[] = [
  { title: 'உள்ளூர்', slug: 'local' },
  { title: 'கனடா', slug: 'canada' },
  { title: 'இலங்கை', slug: 'sri-lanka' },
  { title: 'உலகம்', slug: 'world' },
  { title: 'விளையாட்டு', slug: 'sports' },
  { title: 'சமூகம்', slug: 'community' },
]
const cat = (slug: string) => demoCategories.find((c) => c.slug === slug)!

export const demoBreaking: Breaking[] = [
  { _id: 'b1', text: 'சர்ரி நகரில் தமிழ் கலாசார விழாவுக்கான பதிவுகள் தொடங்கின' },
  { _id: 'b2', text: 'வான்கூவர் பகுதியில் வாடகை வீடுகளின் தேவை தொடர்ந்து அதிகரிப்பு' },
  { _id: 'b3', text: 'இந்த வார இறுதியில் மழை எச்சரிக்கை: பயணிகளுக்கு அறிவுறுத்தல்' },
]

export const demoPosts: Post[] = [
  {
    _id: 'p1', slug: 'surrey-tamil-heritage-festival', category: cat('community'), views: 4820, publishedAt: hoursAgo(3),
    title: 'சர்ரியில் தமிழ் மரபுத் திருவிழா: மூன்று நாட்கள், நூற்றுக்கணக்கான கலைஞர்கள்',
    excerpt: 'இசை, நடனம், உணவு அரங்குகள் மற்றும் குழந்தைகளுக்கான தமிழ் வகுப்புகளுடன் இந்த ஆண்டின் மரபுத் திருவிழா நடைபெறவுள்ளது.',
    body: body(
      'இந்த ஆண்டின் தமிழ் மரபுத் திருவிழா மூன்று நாட்கள் நடைபெறவுள்ளதாக ஏற்பாட்டாளர்கள் அறிவித்துள்ளனர். பரதநாட்டியம், கர்நாடக இசை, பறை இசை உள்ளிட்ட நிகழ்ச்சிகள் மேடையேறும்.',
      'குடும்பங்கள் அனைவரும் கலந்துகொள்ளும் வகையில் உணவு அரங்குகள், புத்தகக் கண்காட்சி மற்றும் சிறுவர்களுக்கான தமிழ் எழுத்துப் பயிற்சிப் பகுதியும் அமைக்கப்படுகிறது.',
      'தன்னார்வலராகச் சேர விரும்புபவர்கள் ஏற்பாட்டுக் குழுவைத் தொடர்புகொள்ளலாம். நுழைவு இலவசம்; வாகன நிறுத்த வசதி அருகிலுள்ள மைதானத்தில் இருக்கும்.',
    ),
  },
  {
    _id: 'p2', slug: 'rental-demand-metro-vancouver', category: cat('local'), views: 3910, publishedAt: hoursAgo(7),
    title: 'மெட்ரோ வான்கூவரில் வாடகை வீடுகளுக்கு கடும் போட்டி: புதிதாக வருவோர் கவனிக்க வேண்டியவை',
    excerpt: 'வாடகை ஒப்பந்தம் கையெழுத்திடும் முன் சரிபார்க்க வேண்டிய ஐந்து விஷயங்கள்.',
    body: body(
      'வான்கூவர், பர்னபி, சர்ரி பகுதிகளில் வாடகை வீடுகளுக்கான தேவை அதிகரித்துள்ளது. புதிதாகக் குடியேறியவர்கள் ஒப்பந்தத்தை முழுமையாகப் படித்த பிறகே கையெழுத்திட வேண்டும்.',
      'முன்பணம், பயன்பாட்டுக் கட்டணங்கள், செல்லப்பிராணி விதிகள் மற்றும் ஒப்பந்தக் காலம் ஆகியவற்றை எழுத்தில் உறுதிசெய்யுமாறு நிபுணர்கள் அறிவுறுத்துகின்றனர்.',
    ),
  },
  {
    _id: 'p3', slug: 'canada-immigration-update', category: cat('canada'), views: 2750, publishedAt: hoursAgo(11),
    title: 'கனடா குடியேற்ற நடைமுறைகளில் புதிய மாற்றங்கள்: விண்ணப்பதாரர்களுக்கு என்ன பாதிப்பு?',
    excerpt: 'விண்ணப்பக் கட்டணம் மற்றும் செயலாக்க நேரம் குறித்த முக்கிய அறிவிப்புகளின் சுருக்கம்.',
    body: body('குடியேற்றத் துறை வெளியிட்ட அறிவிப்புகளின்படி, சில விண்ணப்ப வகைகளில் ஆவணத் தேவைகள் மாற்றப்பட்டுள்ளன. விண்ணப்பிக்கும் முன் அதிகாரப்பூர்வ இணையதளத்தைச் சரிபார்க்கவும்.'),
  },
  {
    _id: 'p4', slug: 'sri-lanka-northern-development', category: cat('sri-lanka'), views: 1980, publishedAt: hoursAgo(15),
    title: 'வடக்கில் கல்வி மேம்பாட்டுத் திட்டங்களுக்கு புலம்பெயர் தமிழர்கள் உதவி',
    excerpt: 'பள்ளிகளுக்கு நூலகங்கள் அமைக்கும் முயற்சியில் கனடா வாழ் தமிழர் அமைப்புகள்.',
    body: body('பள்ளிகளுக்குப் புத்தகங்கள் மற்றும் கணினி வசதிகளை வழங்கும் திட்டத்தில் பல அமைப்புகள் இணைந்துள்ளன.'),
  },
  {
    _id: 'p5', slug: 'bc-tamil-cricket-league', category: cat('sports'), views: 1640, publishedAt: hoursAgo(20),
    title: 'பிசி தமிழ் கிரிக்கெட் லீக்: இறுதிப் போட்டிக்கு இரு அணிகள் தகுதி',
    excerpt: 'சனிக்கிழமை நடைபெறும் இறுதிப் போட்டியில் பர்னபி மற்றும் சர்ரி அணிகள் மோதுகின்றன.',
    body: body('பரபரப்பான அரையிறுதிப் போட்டிகளுக்குப் பின் இறுதிப் போட்டிக்கான அணிகள் உறுதியாகியுள்ளன. ரசிகர்களுக்கு இலவச நுழைவு.'),
  },
  {
    _id: 'p6', slug: 'winter-driving-tips', category: cat('local'), views: 1210, publishedAt: hoursAgo(30),
    title: 'குளிர்கால ஓட்டுநர்களுக்கு: பனி மற்றும் மழைக்காலப் பாதுகாப்புக் குறிப்புகள்',
    excerpt: 'குளிர்காலத் டயர்கள், பயணத் திட்டம் மற்றும் அவசரப் பெட்டியில் இருக்க வேண்டியவை.',
    body: body('மலைப்பாதைகளில் பயணிக்கும் முன் சாலை நிலைமையைச் சரிபார்த்து, குளிர்காலத் டயர்களைப் பயன்படுத்துவது அவசியம்.'),
  },
  {
    _id: 'p7', slug: 'world-climate-summit', category: cat('world'), views: 980, publishedAt: hoursAgo(40),
    title: 'உலகம்: காலநிலை மாநாட்டில் புதிய ஒப்பந்த முன்மொழிவுகள்',
    excerpt: 'நாடுகள் இடையே தொடரும் பேச்சுவார்த்தைகளின் முக்கிய அம்சங்கள்.',
    body: body('மாநாட்டில் பங்கேற்ற பிரதிநிதிகள் உமிழ்வுக் குறைப்பு இலக்குகள் குறித்து விவாதித்தனர்.'),
  },
]

export const demoVideos: Video[] = [
  { _id: 'v1', title: 'தமிழ் மரபுத் திருவிழா: ஒத்திகைக் காட்சிகள்', duration: '8:42', date: daysAgo(1) },
  { _id: 'v2', title: 'புதிதாகக் குடியேறியவர்களுக்கான வழிகாட்டி: வங்கிக் கணக்கு தொடங்குவது எப்படி?', duration: '12:10', date: daysAgo(3) },
  { _id: 'v3', title: 'சிறப்புப் பேட்டி: உள்ளூர் தமிழ் வணிகர்களின் வெற்றிக் கதைகள்', duration: '18:25', date: daysAgo(6) },
  { _id: 'v4', title: 'குழந்தைகளுக்கான தமிழ் எழுத்துப் பயிற்சி: முதல் பாடம்', duration: '6:05', date: daysAgo(9) },
]

export const demoEvents: CommunityEvent[] = [
  { _id: 'e1', title: 'தமிழ் மரபுத் திருவிழா', date: daysAhead(5), time: 'காலை 10:00', venue: 'சர்ரி சமூக மையம்' },
  { _id: 'e2', title: 'இசை நிகழ்ச்சி: கர்நாடக இசை மாலை', date: daysAhead(9), time: 'மாலை 6:30', venue: 'பர்னபி கலை அரங்கம்' },
  { _id: 'e3', title: 'புதியவர்களுக்கான குடியேற்ற ஆலோசனைக் கூட்டம்', date: daysAhead(14), time: 'மாலை 5:00', venue: 'வான்கூவர் நூலகம்' },
  { _id: 'e4', title: 'பொங்கல் கொண்டாட்டம்', date: daysAhead(33), time: 'மதியம் 12:00', venue: 'கோக்விட்லம் மைதானம்' },
]

export const demoProperties: Property[] = [
  { _id: 'h1', title: 'நான்கு படுக்கையறை குடும்ப வீடு', price: '$1,285,000', city: 'Surrey', beds: 4, baths: 3, sqft: 2480 },
  { _id: 'h2', title: 'புதிய டவுன்ஹவுஸ், பள்ளிக்கு அருகில்', price: '$889,000', city: 'Burnaby', beds: 3, baths: 2, sqft: 1620 },
  { _id: 'h3', title: 'நகர மையத்தில் இரு படுக்கையறை அடுக்குமாடி', price: '$649,000', city: 'Vancouver', beds: 2, baths: 2, sqft: 940 },
]

export const demoRentals: Rental[] = [
  { _id: 'r1', title: 'அடித்தள அறைத்தொகுதி, தனி நுழைவாயில்', price: '$1,650 / மாதம்', city: 'Surrey', beds: 2, baths: 1 },
  { _id: 'r2', title: 'ஒரு படுக்கையறை அடுக்குமாடி', price: '$2,100 / மாதம்', city: 'Burnaby', beds: 1, baths: 1 },
  { _id: 'r3', title: 'மூன்று படுக்கையறை வீடு', price: '$3,400 / மாதம்', city: 'Richmond', beds: 3, baths: 2 },
]

export const demoClasses: ClassItem[] = [
  { _id: 'c1', title: 'தமிழ் எழுத்து & பேச்சு வகுப்பு (சிறுவர்)', phone: '604-555-0142' },
  { _id: 'c2', title: 'பரதநாட்டியப் பயிற்சி', phone: '604-555-0178' },
  { _id: 'c3', title: 'கர்நாடக இசை & வீணை', phone: '604-555-0120' },
  { _id: 'c4', title: 'ஆங்கிலம் & IELTS தயாரிப்பு', phone: '604-555-0166' },
]

export const demoRestaurants: Restaurant[] = [
  { _id: 'f1', name: 'மதுரை விருந்து', tagline: 'தென்னிந்திய சைவ & அசைவ உணவு', offer: 'குடும்ப விருந்துக்கு 10% தள்ளுபடி', address: 'Surrey, BC', phone: '604-555-0101' },
  { _id: 'f2', name: 'யாழ் ருசி', tagline: 'யாழ்ப்பாணப் பாரம்பரிய சமையல்', offer: 'இரண்டு பேருக்கு ஒரு இனிப்பு இலவசம்', address: 'Burnaby, BC', phone: '604-555-0102' },
  { _id: 'f3', name: 'சென்னை தோசை இல்லம்', tagline: 'காலை உணவு & மதிய உணவுத் தட்டு', offer: 'மதிய உணவுடன் காபி இலவசம்', address: 'Vancouver, BC', phone: '604-555-0103' },
]

export const demoBusinesses: Business[] = [
  { _id: 'd1', name: 'தமிழ் மளிகை & காய்கறி', category: 'மளிகை', phone: '604-555-0131', address: 'Surrey, BC' },
  { _id: 'd2', name: 'அன்பு சட்ட ஆலோசனை', category: 'சட்டம்', phone: '604-555-0132', address: 'Vancouver, BC' },
  { _id: 'd3', name: 'ஒளி நகை மாளிகை', category: 'நகைகள்', phone: '604-555-0133', address: 'Burnaby, BC' },
  { _id: 'd4', name: 'வெற்றி வரி & கணக்காளர்', category: 'நிதி', phone: '604-555-0134', address: 'Surrey, BC' },
  { _id: 'd5', name: 'நலம் பல் மருத்துவம்', category: 'மருத்துவம்', phone: '604-555-0135', address: 'Richmond, BC' },
  { _id: 'd6', name: 'இனிய பயண ஏற்பாடு', category: 'பயணம்', phone: '604-555-0136', address: 'Surrey, BC' },
]
