/**
 * CENTRAL WEDDING CONFIGURATION
 * -----------------------------
 * Edit all names, dates, venues, events, gallery photos, music, and messages here.
 * Every section of the website reads directly from this file.
 */

export const weddingConfig = {
  meta: {
    siteTitle: 'Nagaraju & Savitha Rubini — Wedding Invitation',
    monogram: 'N & S',
    hashtag: '#NagarajuWedsSavitha',
  },

  traditionalBlessing: '॥ Vanakam ॥',

  hero: {
    familyIntro: 'Together with their families',
    invitationMessage:
      'With joyous hearts and the blessings of our elders, we invite you to share in our happiness as we begin our forever together.',
    openButtonLabel: 'Open Invitation',
    exploreButtonLabel: 'View Celebration',
    coverTagline: 'A Celebration of Love, Tradition & Togetherness',
  },

  couple: {
    sectionEyebrow: 'The Bride & Groom',
    sectionHeading: 'Two hearts, one journey',
    sectionSubtitle:
      'Two families united in love, laughter, and timeless traditions.',
    separator: '&',
    groom: {
      role: 'The Groom',
      name: 'Nagaraju',
      shortName: 'Nagaraju',
      parents: 'son of krishnasamy mudali',
      bio: 'ITI,sanmar limitied.',
      image: '/images/WhatsApp Image 2026-11-30 at 9.24.35 PM.jpeg',
      alt: 'Portrait of the groom Nagaraju in an ivory and antique gold sherwani',
    },
    bride: {
      role: 'The Bride',
      name: 'Savitha Rubini',
      shortName: 'Savitha Rubini',
      parents: 'daughter of shanmugam',
      bio: 'B.Lit(Tamil)',
      image: '/images/WhatsApp Image 2026-11-30 at 9.27.14 PM.jpeg',
      alt: 'Portrait of the bride Savitha Rubini in traditional maroon and gold attire',
    },
  },

  weddingDate: {
    // Editable ISO 8601 date & time (IST +05:30). Used by the live countdown timer.
    iso: '2027-02-14T07:30:00+05:30',
    displayDate: 'Sunday, February 14, 2027',
    shortDate: '14 · 02 · 2027',
    calendarNote: 'Tirumalai Madhavi Mahal · Mettur, Salem, Tamil Nadu',
  },

  countdown: {
    eyebrow: 'Counting Down To Forever',
    heading: 'The Sacred Celebration Awaits',
    completedMessage: 'Today we celebrate our forever together!',
  },

  eventsSection: {
    eyebrow: 'Wedding Itinerary',
    heading: 'Wedding Celebrations',
    subtitle:
      'Your gracious presence and blessings will make our celebrations truly memorable.',
  },

  // Easily add, remove, or reorder events below.
  // Supported icon values: 'sparkles', 'music', 'heart', 'crown', 'calendar'
  events: [
    {
      id: 'reception',
      title: 'Reception',
      subtitle: 'Evening Feast, Music & Warm Wishes',
      date: 'Saturday, February 13, 2027',
      time: '6:30 PM Onwards',
      venue: 'Tirumalai Madhavi Mahal',
      address: 'Mettur, Salem, Tamil Nadu',
      attire: 'Traditional Silk Sarees, Veshtis & Festive Formals',
      icon: 'crown',
      featured: true,
    },
    {
      id: 'mugurtham',
      title: 'Mugurtham',
      subtitle: 'Sacred Muhurtham & Mangalya Dharanam',
      date: 'Sunday, February 14, 2027',
      time: '7:30 AM – 9:00 AM',
      venue: 'Tirumalai Madhavi Mahal',
      address: 'Mettur, Salem, Tamil Nadu',
      attire: 'Traditional Kanjeevaram Silk & Ethnic Attire',
      icon: 'heart',
      featured: true,
    },
  ],

  venue: {
    eyebrow: 'Venue & Location',
    heading: 'Where We Celebrate',
    name: 'Tirumalai Madhavi Mahal',
    addressLine1: 'Tirumalai Madhavi Mahal, Mettur',
    addressLine2: 'Salem District, Tamil Nadu, India',
    fullAddress: 'Tirumalai Madhavi Mahal, Mettur, Salem, Tamil Nadu, India',
    landmarkNote: 'Located in Mettur, Salem, Tamil Nadu · Spacious hall & guest parking',
    image: '/images/venue.jpg',
    imageAlt: 'Tirumalai Madhavi Mahal wedding venue decorated with traditional lamps and flowers',
    directionsLabel: 'Get Directions',
    // Opens Google Maps in a new tab
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Tirumalai+Madhavi+Mahal+Mettur+Salem+Tamil+Nadu',
    // Embedded interactive map (no API key needed)
    googleMapsEmbedUrl:
      'https://maps.google.com/maps?q=Tirumalai%20Madhavi%20Mahal%20Mettur%20Salem%20Tamil%20Nadu&t=&z=15&ie=UTF8&iwloc=&output=embed',
  },

  gallerySection: {
    eyebrow: 'Cherished Moments',
    heading: 'Our Story in Frames',
    subtitle:
      'A glimpse into the milestones, laughter, and traditions leading us to the mandap.',
  },

  // Easily swap image paths or add new gallery items here
  gallery: [
    {
      id: 'couple-portrait',
      category: 'Couple',
      caption: 'Walking into forever with joy and blessings',
      src: '/images/WhatsApp Image 2026-11-30 at 9.27.37 PM.jpeg',
      alt: 'Savitha Rubini and Nagaraju walking hand in hand',
    },

  ],

  rsvp: {
    eyebrow: 'Kindly Reply',
    heading: 'RSVP',
    subtitle:
      'Your presence is the greatest blessing of all. Confirm below to send your response directly to us on WhatsApp.',
    submitLabel: 'Confirm Attendance',
    maxGuests: 6,
    // WhatsApp number in international format without '+' (India: 91 + 10-digit number)
    whatsappNumber: '918248406566',
    successTitle: 'Nandri! Your RSVP is Ready',
    successMessageAccept:
      'Your details have been prepared for WhatsApp. If WhatsApp did not open automatically, click the button below to send your response.',
    successMessageDecline:
      'Thank you for sharing your warm wishes. If WhatsApp did not open automatically, click the button below to send your message.',
  },

  music: {
    // Replace this file with any .mp3 or .wav placed inside public/audio/
    src: '/audio/Anjali-Anjali-MassTamilan.com.mp3',
    label: 'Wedding Melody',
  },

  whatsapp: {
    buttonLabel: 'Share on WhatsApp',
    messageText:
      'You are warmly invited to celebrate the wedding of Savitha Rubini & Nagaraju! Please join us on our special day. View our invitation here:',
  },

  footer: {
    madeWithLove: 'Made with love & gratitude for our cherished family and friends',
    closingBlessing: '॥ Thank Youuu॥',
  },
};
