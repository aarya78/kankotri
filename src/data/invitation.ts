// All invitation content lives here. Values are taken from the original live invitation
// (https://aavjoo.in/i/tanvi-weds-rohan). Edit freely — nothing else is hard-coded.
export interface InvEvent {
  name: string
  start: string
  venue: string
  address?: string
  dress?: string
  note?: string
  mapUrl?: string
}
export interface Invitation {
  bride: { first: string; full: string; parents: string }
  groom: { first: string; full: string; parents: string }
  invocation: string
  invocationMeaning: string
  hosts: string
  message: string
  date: string
  city: string
  hashtag: string
  events: InvEvent[]
  rsvp: { phone: string; by: string; contact: string }
  closing: string
  gallery: string[]
  music: string
  strings: Record<string, string>
}

export const invitation: Invitation = {
  bride: { first: 'Tanvi', full: 'Tanvi Mehta', parents: 'Daughter of Smt. Hetal & Shri Paresh Mehta' },
  groom: { first: 'Rohan', full: 'Rohan Shah', parents: 'Son of Smt. Bhavna & Shri Nilesh Shah' },
  invocation: 'Shree Ganeshay Namah',
  invocationMeaning: 'With the blessings of Lord Ganesha',
  hosts: 'The Mehta & Shah families',
  message: 'joyfully invite you to celebrate the wedding of their children at the palace',
  date: '2027-02-13T19:30:00+05:30',
  city: 'Udaipur',
  hashtag: '#TanviKoRohanMila',
  events: [
    { name: 'Mehndi', start: '2027-02-12T11:00:00+05:30', venue: 'The Courtyard, Lake Palace Gardens', address: 'Udaipur, Rajasthan', dress: 'Shades of green', note: 'Henna, music and a long lunch' },
    { name: 'Pithi', start: '2027-02-12T16:00:00+05:30', venue: 'The Poolside Lawns', address: 'Udaipur, Rajasthan', dress: 'Yellow and white' },
    { name: 'Garba Night', start: '2027-02-12T20:00:00+05:30', venue: 'The Lake Terrace', address: 'Udaipur, Rajasthan', dress: 'Navratri colours', note: 'Bring your dandiya' },
    { name: 'Wedding', start: '2027-02-13T19:30:00+05:30', venue: 'The Palace Courtyard', address: 'Udaipur, Rajasthan', dress: 'Traditional', note: 'Hast Melap at the auspicious hour' },
    { name: 'Reception', start: '2027-02-14T20:00:00+05:30', venue: 'The Grand Durbar Hall', address: 'Udaipur, Rajasthan', dress: 'Black tie, Indian' },
  ],
  // The original demo routes RSVPs to the template vendor's own WhatsApp number.
  // Set VITE_RSVP_PHONE (digits with country code, e.g. 919800000000) to receive real replies.
  rsvp: { phone: import.meta.env.VITE_RSVP_PHONE ?? '', by: '2027-01-20T00:00:00+05:30', contact: 'Paresh Mehta' },
  closing: 'Two families, one celebration by the lake. Come, bless the beginning of forever.',
  gallery: ['m1', 'm2', 'm3', 'm4'].map((m) => `/assets/moments/${m}.jpg`),
  music: '/assets/audio/madhanya.m4a',
  strings: {
    tapDiyas: 'Tap to light the diyas',
    scrollToWalkIn: 'Scroll to walk in',
    togetherWithFamilies: 'Together with their families',
    scratchKicker: 'A little surprise',
    scratchTitle: 'The big day',
    spinToReveal: 'Spin to reveal the date',
    revealInstead: 'Tap here to reveal instead',
    countdownKicker: 'Counting the days',
    countdownTitle: 'Until the big day',
    eventsKicker: 'Join us for',
    eventsTitle: 'The celebrations',
    momentsKicker: 'Our moments',
    momentsTitle: 'Before the big day',
    rsvpKicker: 'RSVP',
    rsvpTitle: 'Will you join us?',
    craftedBy: 'Crafted with love by Aavjoo',
  },
}
