export const BUSINESS = {
  name: 'Diplomatic Barbers',
  tagline: 'A Touch of Class',
  phone: '0244801469',
  // Ghana international format for WhatsApp links
  whatsapp: '233244801469',
  instagram: 'diplomaticbarbersgh1',
  instagramUrl: 'https://www.instagram.com/diplomaticbarbersgh1/',
  facebookUrl: 'https://www.facebook.com/diplomaticbarbersgh1/',
  yandexUrl: 'https://yandex.com/maps/org/diplomatic_barbers_gh/81737896574/?ll=-0.172558%2C5.628373&z=7',
  city: 'Accra, Ghana',
  // TODO: replace with the exact street address
  address: 'Accra, Ghana',
  mapsUrl: 'https://www.google.com/maps/place/Diplomatic+Barbers+gh/@5.6278837,-0.1707998,443m/data=!3m1!1e3!4m6!3m5!1s0xfdf9bc0ec15f0fd:0x73b4898f05131389!8m2!3d5.6283964!4d-0.172508!16s%2Fg%2F11mvc0yw95',
  hours: 'Call or WhatsApp to confirm opening hours', // TODO: add real hours
}

export type Img = 'storefront' | 'lounge' | 'floor' | 'mirrors' | 'atwork' | 'fade' | 'afro' | 'cut-man' | 'cut-design' | 'cut-smile' | 'cut-kid' | 'cut-young' | 'cut-afro' | 'cut-beard' | 'cut-curls'
export const img = (n: Img, w = 1100) => `/images/${n}.webp`
void img

export interface Slide {
  photo: string
  pos: string
  lines: string[]
  size: number
  left: number
  top: string
  lh: number
  thumb: string
  heading: string
  text: string
}

export const slides: Slide[] = [
  {
    photo: '/images/storefront.webp',
    pos: 'center 55%',
    lines: ['A TOUCH OF CLASS'],
    size: 8.25,
    left: 2.6,
    top: 'calc(74px + 3.2vh)',
    lh: 0.9,
    thumb: '/images/storefront.webp',
    heading: 'Diplomatic Barbers',
    text: 'Premium cuts, fades and beard work in the heart of Accra.',
  },
  {
    photo: '/images/lounge.webp',
    pos: 'center 60%',
    lines: ['SIT BACK. RELAX.'],
    size: 8.25,
    left: 2.6,
    top: 'calc(74px + 3.2vh)',
    lh: 0.9,
    thumb: '/images/lounge.webp',
    heading: 'The Lounge',
    text: 'A calm, mirrored studio built for a proper cut. No rush, no noise.',
  },
  {
    photo: '/images/mirrors.webp',
    pos: 'center 38%',
    lines: ['SHARP', 'LINES'],
    size: 9.6,
    left: 7,
    top: 'calc(74px + 5vh)',
    lh: 0.95,
    thumb: '/images/mirrors.webp',
    heading: 'The Craft',
    text: 'Skin fades, tapers and beard sculpting from barbers who sweat the detail.',
  },
]

export interface Service {
  id: string
  name: string
  tag: string
  short: string
  long: string
  photo: Img
  includes: string[]
}

export const services: Service[] = [
  {
    id: 'fade',
    name: 'Signature Fade',
    tag: 'Fade',
    short: 'Skin, taper and drop fades blended clean.',
    long: 'The cut we are known for. A seamless fade, blended with clipper and scissor work, shaped around your head and your hairline, then finished with a crisp edge-up.',
    photo: 'cut-man',
    includes: ['Consultation', 'Skin, taper or drop fade', 'Edge-up', 'Hot towel finish', 'Styling'],
  },
  {
    id: 'texture',
    name: 'Afro & Texture Styling',
    tag: 'Texture',
    short: 'Shape, definition and volume for natural hair.',
    long: 'Cuts and styling designed for natural texture: shape-ups, twists, waves and crisp tops, finished so your hair sits right for days, not hours.',
    photo: 'cut-afro',
    includes: ['Consultation', 'Shape and taper', 'Texture styling', 'Edge-up', 'Product finish'],
  },
  {
    id: 'classic',
    name: "Classic Gentleman's Cut",
    tag: 'Classic',
    short: 'Scissor and clipper work, finished the proper way.',
    long: 'A timeless cut done properly. Scissor-over-comb detail, a clean neckline and a finish that looks as good in a boardroom as it does at the weekend.',
    photo: 'cut-young',
    includes: ['Consultation', 'Scissor and clipper cut', 'Neckline clean-up', 'Hot towel finish', 'Styling'],
  },
  {
    id: 'beard',
    name: 'Beard Sculpt',
    tag: 'Beard',
    short: 'Shaped, lined and softened to suit your face.',
    long: 'Your beard, designed. We map the lines to your face shape, trim to length, sharpen the edges and finish with warm towels and oil.',
    photo: 'cut-beard',
    includes: ['Face-shape consultation', 'Trim and shape', 'Razor lines', 'Warm towel', 'Beard oil'],
  },
  {
    id: 'lineup',
    name: 'Line-up & Edge',
    tag: 'Detail',
    short: 'Razor-sharp hairline between full cuts.',
    long: 'The quick reset. A precise line-up, clean temples and neckline to keep your last cut looking fresh between full appointments.',
    photo: 'cut-design',
    includes: ['Hairline line-up', 'Temples and neckline', 'Razor finish', 'Quick turnaround'],
  },
  {
    id: 'full',
    name: 'The Full Experience',
    tag: 'Signature',
    short: 'Cut, beard and the full lounge treatment.',
    long: 'Cut, beard, hot towel and a seat in the lounge. The complete Diplomatic service, taken slowly, for the days you want to walk out feeling like a different man.',
    photo: 'cut-smile',
    includes: ['Full cut of your choice', 'Beard sculpt', 'Hot towel', 'Edge-up', 'Lounge seating'],
  },
  {
    id: 'kids',
    name: "Kids' Cuts",
    tag: 'Kids',
    short: 'Clean, comfortable cuts for the young gentlemen.',
    long: 'Patient, steady hands and a cut they are proud of. Low fades, part lines and neat tops for boys, finished so they leave the chair feeling sharp.',
    photo: 'cut-kid',
    includes: ['Consultation with parent', 'Fade or scissor cut', 'Part line', 'Neat finish'],
  },
  {
    id: 'curls',
    name: 'Taper & Curls',
    tag: 'Texture',
    short: 'Defined curls on top, a clean taper below.',
    long: 'Curly and coily tops kept full and defined, tapered at the sides and neckline so the shape holds and the texture stands out.',
    photo: 'cut-curls',
    includes: ['Consultation', 'Taper at sides and neck', 'Top shaping', 'Edge-up', 'Product finish'],
  },
]

export const pillars = [
  { n: '01', title: 'Precision', text: 'Ring lights over every chair and mirrors on every wall. Nothing about your cut is left to guess.' },
  { n: '02', title: 'Comfort', text: 'Heavy leather barber chairs, a deep velvet lounge and a cool, quiet studio. Sit down properly.' },
  { n: '03', title: 'Presence', text: 'A clean, modern space with a professional crew. Walk in as a client, leave as a regular.' },
]

export const timeSlots = ['10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00']

export function waLink(msg: string) {
  return `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(msg)}`
}

export function fmtDate(d: Date | null) {
  return d ? d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }) : ''
}

export interface Booking {
  service: string
  date: Date | null
  time: string
}

// ---- About page reel -------------------------------------------------------
// Drop .mp4 files into /public/videos and list them here (e.g. '/videos/cut1.mp4').
// They autoplay muted, one after another, between the photos.
export const reelVideos: string[] = []

export interface VideoPost {
  platform: 'instagram' | 'tiktok'
  id: string
  url: string
  /** optional: a local .mp4 (e.g. '/videos/cut1.mp4') plays as a true autoplay loop instead of the embed */
  video?: string
  poster?: string
}
const ig = (id: string): VideoPost => ({ platform: 'instagram', id, url: `https://www.instagram.com/reel/${id}/` })
export const videoPosts: VideoPost[] = [
  { platform: 'tiktok', id: '7538786015969037573', url: 'https://www.tiktok.com/@diplomaticbarbers/video/7538786015969037573' },
  ig('DPoWwSWjE7J'),
  ig('DPOk24SjOya'),
  ig('DNbB0nBs403'),
  ig('DS0cAFUjOF1'),
  ig('DH_1J9zMLPN'),
  ig('DJPnJ8FM7MV'),
  ig('C_5uJrDMaxr'),
]
export const tiktokUrl = 'https://www.tiktok.com/@diplomaticbarbers'

// Paste Instagram post/reel IDs here (the part after /p/ or /reel/ in the URL)
// to show the real posts in the "Latest on Instagram" grid.
export const instagramPosts: string[] = []

export const reelPhotos: Img[] = ['cut-man', 'cut-afro', 'cut-smile', 'cut-design', 'cut-kid', 'cut-curls', 'cut-young', 'cut-beard']
