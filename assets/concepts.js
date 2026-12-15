/* The Mobile Glow concepts: pages, look, and the features each one introduces. */
window.MG_PAGE_TYPES = {
  home: { label: 'Home', core: true, blurb: 'First impression, services overview, trust and the main call to book.' },
  services: { label: 'Services & prices', core: true, blurb: 'The full menu with every price and add-on.' },
  booking: { label: 'Booking', core: true, blurb: 'How a client requests an appointment.' },
  treatment: { label: 'Service detail page', blurb: 'One page per service with extras and pairings.' },
  bridal: { label: 'Bridal', blurb: 'Trials, the day-of package and the bridal party.' },
  membership: { label: 'Glow Club membership', blurb: 'A monthly plan for repeat clients.' },
  quiz: { label: 'Glow Match quiz', blurb: 'Four questions that recommend services.' },
  plan: { label: 'Personal plan', blurb: 'The quiz result with optional boosts and an email capture.' },
  gifts: { label: 'Gift cards', blurb: 'Build and request a gift certificate.' },
  group: { label: 'Group builder', blurb: 'Add people and services, see the group total.' },
  corporate: { label: 'Offices & teams', blurb: 'Packages and budgets for workplaces.' },
  coverage: { label: 'Neighbourhood coverage', blurb: 'Where you travel, one page per area for local search.' },
  times: { label: 'Times board', blurb: 'Open times to request, connected to a real calendar.' },
  about: { label: 'About & FAQ', blurb: 'Why mobile, photos, answers and contact.' },
  occasions: { label: 'Occasion planner', blurb: 'Pick the moment and get a ready-made plan.' },
  countdown: { label: 'Countdown plan', blurb: 'A timeline that works backwards from her date.' },
  lookbook: { label: 'Lookbook', blurb: 'Real work, filterable, with “book this look”.' },
  expect: { label: 'What to expect', blurb: 'A step-by-step walkthrough of a visit.' },
  comfort: { label: 'Comfort profile', blurb: 'Preferences saved once and attached to every booking.' },
  chipin: { label: 'Group gift (chip in)', blurb: 'Friends pool money toward one treat.' },
  perks: { label: 'Circle perks', blurb: 'Suggested rewards for bigger groups and referrals.' },
  wishlist: { label: 'Saved / wishlist', blurb: 'Hearted services or looks she can share or show her artist.' },
  swipe: { label: 'Swipe looks', blurb: 'A deck of real looks to love or skip.' },
  match: { label: 'Your match', blurb: 'The service and artist that fit the looks she loved.' },
  referral: { label: 'Referral', blurb: 'Give-and-get credit for bringing a friend.' },
  calendar: { label: 'Self-care calendar', blurb: 'Her events and when each service is due.' },
  rhythms: { label: 'Rhythms', blurb: 'How often she keeps up with each service.' },
  loyalty: { label: 'Stamp card', blurb: 'Visits that unlock perks row by row.' },
  ugc: { label: 'Share your look', blurb: 'A polaroid she makes after her visit and posts.' },
  story: { label: 'Story', blurb: 'The visit told as an evening, from the knock to the mirror.' },
  prep: { label: 'Prep checklist', blurb: 'What to have ready, tailored to what she booked.' },
  chat: { label: 'Chat booking', blurb: 'Booking as a conversation, one question at a time.' },
  faq: { label: 'FAQ', blurb: 'Straight answers to what people worry about first.' },
  visits: { label: 'My visits', blurb: 'Requests she has sent and their status.' },
  vanity: { label: 'Vanity', blurb: 'An illustrated vanity where every item opens its services.' },
  kit: { label: 'Kit bag', blurb: 'Everything she packed, per person, with a total.' },
  timeback: { label: 'Time back', blurb: 'How many hours a year she saves by not going out.' },
  membership: { label: 'Membership', blurb: 'Monthly plans that turn into credit.' },
  fit: { label: 'Fit finder', blurb: 'An honest check of whether a membership saves her money.' },
  wallet: { label: 'Member card', blurb: 'Her card, credit balance and activity.' },
  map: { label: 'Live map', blurb: 'Open times by neighbourhood.' },
  hold: { label: 'Hold + deposit', blurb: 'A held time with a countdown and a deposit.' },
  tracker: { label: 'Arrival tracker', blurb: 'The day of, from reminder to rebook.' },
  waitlist: { label: 'Waitlist', blurb: 'Get told first when a full time opens.' },
  reels: { label: 'Shoppable reels', blurb: 'Full-screen looks with a Book button on each.' },
  proposal: { label: 'Proposal', blurb: 'A shareable quote document with terms.' },
  sign: { label: 'E-sign', blurb: 'Sign on the phone and hold the date.' },
  dayplan: { label: 'Day-of plan', blurb: 'Minute-by-minute schedule for the party.' }
};

window.MG_CONCEPTS = [
  {
    id: 'atelier', no: '01', batch: 1, name: 'Atelier', tagline: 'Editorial luxury',
    pitch: 'Magazine-style type, espresso and sand. Makes the premium treatments (brows, lip blush, microneedling, bridal) feel worth every dollar.',
    lever: 'Sells the high-ticket menu',
    palette: ['#EDE6DD', '#16110E', '#8C6A52', '#CDBDAD'], fonts: 'Archivo Expanded',
    ink: '#16110E', bg: '#EDE6DD',
    pages: [
      { file: 'Home', label: 'Home', type: 'home' },
      { file: 'Services', label: 'Menu', type: 'services' },
      { file: 'Treatment', label: 'Brows & PMU', type: 'treatment' },
      { file: 'Bridal', label: 'Bridal', type: 'bridal' },
      { file: 'Book', label: 'Book', type: 'booking' }
    ],
    features: [
      { id: 'at-visit', label: 'Menu with a live "your visit" total', page: 'Services' },
      { id: 'at-suggest', label: 'Smart tips that suggest a pairing', page: 'Services' },
      { id: 'at-signature', label: 'Signature treatments showcase', page: 'Home' },
      { id: 'at-pairs', label: 'Treatment tabs with a "pairs well with" offer', page: 'Treatment' },
      { id: 'at-bridalcalc', label: 'Bridal party price calculator', page: 'Bridal' },
      { id: 'at-steps', label: '3-step booking with checks', page: 'Book' },
      { id: 'at-faq', label: 'FAQ accordion', page: 'Home' }
    ]
  },
  {
    batch: 1,
    id: 'ritual', no: '02', name: 'Ritual', tagline: 'Soft, warm, recurring',
    pitch: 'Arched portraits, serif capitals and peach tones. Turns single visits into named rituals and a monthly Glow Club.',
    lever: 'Builds repeat, monthly income',
    palette: ['#F8F2EC', '#F3CDB4', '#7A4E31', '#3B2618'], fonts: 'Cormorant Garamond + Jost',
    ink: '#7A4E31', bg: '#F8F2EC',
    pages: [
      { file: 'Home', label: 'Home', type: 'home' },
      { file: 'Rituals', label: 'Ritual menu', type: 'services' },
      { file: 'Club', label: 'Glow Club', type: 'membership' },
      { file: 'Bridal', label: 'Bridal journey', type: 'bridal' },
      { file: 'Book', label: 'Book', type: 'booking' }
    ],
    features: [
      { id: 'ri-mood', label: '"How do you want to feel?" picker', page: 'Home' },
      { id: 'ri-bundles', label: 'Named ritual bundles', page: 'Rituals' },
      { id: 'ri-spamenu', label: 'Spa-style à la carte price list', page: 'Rituals' },
      { id: 'ri-club', label: 'Glow Club membership with savings calculator', page: 'Club' },
      { id: 'ri-journey', label: 'Bridal journey you build chapter by chapter', page: 'Bridal' },
      { id: 'ri-sentence', label: 'Fill-in-the-sentence booking', page: 'Book' }
    ]
  },
  {
    batch: 1,
    id: 'scan', no: '03', name: 'Glow Match', tagline: 'Guided selling',
    pitch: 'Dark, modern, with lilac face-mapping lines. A 60-second quiz tells people what to book, then hands them a plan.',
    lever: 'Helps unsure visitors book more',
    palette: ['#1F1612', '#CDB8F2', '#F6EFE9', '#6B4FB0'], fonts: 'Sora',
    ink: '#F6EFE9', bg: '#1F1612',
    pages: [
      { file: 'Home', label: 'Home', type: 'home' },
      { file: 'Quiz', label: 'Quiz', type: 'quiz' },
      { file: 'Plan', label: 'Your plan', type: 'plan' },
      { file: 'Library', label: 'All services', type: 'services' },
      { file: 'Book', label: 'Book', type: 'booking' }
    ],
    features: [
      { id: 'sc-quiz', label: '4-question Glow Match quiz', page: 'Quiz' },
      { id: 'sc-chips', label: 'Tap-a-concern instant suggestion', page: 'Home' },
      { id: 'sc-boosts', label: 'Personal plan with optional boosts', page: 'Plan' },
      { id: 'sc-emailplan', label: '"Email me this plan" capture', page: 'Plan' },
      { id: 'sc-search', label: 'Searchable, sortable service list', page: 'Library' },
      { id: 'sc-chat', label: 'Chat-style booking', page: 'Book' }
    ]
  },
  {
    app: true, rebuilt: true,
    batch: 1,
    id: 'shop', no: '04', name: 'Glow Shop', tagline: 'Services as products',
    pitch: 'Bright lilac, familiar online-store feel. Clients fill a visit cart, with extras offered at checkout and gift cards up front.',
    lever: 'Raises the average visit with extras',
    palette: ['#F3EEFB', '#5A22CF', '#1B1530', '#E9DEFB'], fonts: 'Plus Jakarta Sans',
    ink: '#5A22CF', bg: '#F3EEFB',
    pages: [
      { file: 'home', label: 'Home', type: 'home' },
      { file: 'shop', label: 'Shop', type: 'services' },
      { file: 'gifts', label: 'Gift cards', type: 'gifts' },
      { file: 'saved', label: 'Saved', type: 'wishlist' },
      { file: 'bag', label: 'Bag', type: 'booking' }
    ],
    features: [
      { id: 'sh-search', label: 'Search the whole menu', page: 'home' },
      { id: 'sh-tabbar', label: 'Bottom tab bar (app feel)', page: 'home' },
      { id: 'sh-savings', label: 'Bundle savings badges', page: 'home' },
      { id: 'sh-variants', label: 'Service sheet with add-ons', page: 'shop' },
      { id: 'sh-gift', label: 'Gift card builder with live preview', page: 'gifts' },
      { id: 'sh-wish', label: 'Wishlist she can share', page: 'saved' },
      { id: 'sh-cart', label: 'Bag with add-ons and booking', page: 'bag' }
    ]
  },
  {
    app: true, rebuilt: true,
    batch: 1,
    id: 'squad', no: '05', name: 'Glow Squad', tagline: 'Groups & events',
    pitch: 'Bold espresso and blush with big italic type. Built for bridal parties, birthdays and offices: one trip, many clients.',
    lever: 'Bigger bookings per trip',
    palette: ['#2B1A14', '#F6B9A0', '#FBF3EC', '#C76A4C'], fonts: 'Fraunces Italic + DM Sans',
    ink: '#F6B9A0', bg: '#2B1A14',
    pages: [
      { file: 'home', label: 'Home', type: 'home' },
      { file: 'build', label: 'Squad', type: 'group' },
      { file: 'bridal', label: 'Bridal', type: 'bridal' },
      { file: 'office', label: 'Office', type: 'corporate' },
      { file: 'quote', label: 'Quote', type: 'booking' }
    ],
    features: [
      { id: 'sq-slider', label: 'Quick "squad math" stepper', page: 'home' },
      { id: 'sq-builder', label: 'Group builder with names and services', page: 'build' },
      { id: 'sq-rate', label: 'Group rate that unlocks as friends join', page: 'build' },
      { id: 'sq-schedule', label: 'Bridal morning schedule', page: 'bridal' },
      { id: 'sq-office', label: 'Office packages with budget estimate', page: 'office' },
      { id: 'sq-quote', label: 'Quote request you can send to the group chat', page: 'quote' }
    ]
  },
  {
    app: true, rebuilt: true,
    batch: 1,
    id: 'city', no: '06', name: 'Glow Lines', tagline: 'Local Toronto',
    pitch: 'Transit-map lines and bold grotesque type. Neighbourhood pages help her show up in local search; a times board drives same-week bookings.',
    lever: 'Local search and same-week bookings',
    palette: ['#FBF8F3', '#111111', '#E8A400', '#1F8A4C', '#B0306A'], fonts: 'Bricolage Grotesque',
    ink: '#111111', bg: '#E8A400',
    pages: [
      { file: 'home', label: 'Home', type: 'home' },
      { file: 'times', label: 'Departures', type: 'times' },
      { file: 'prices', label: 'Price board', type: 'services' },
      { file: 'areas', label: 'Map', type: 'coverage' },
      { file: 'ticket', label: 'Ticket', type: 'booking' }
    ],
    features: [
      { id: 'ci-check', label: '"Do we come to you?" area checker', page: 'home' },
      { id: 'ci-next', label: 'Next departures on the home screen', page: 'home' },
      { id: 'ci-times', label: 'Departures board of open slots', page: 'times' },
      { id: 'ci-trip', label: 'Transit-style price board with stops', page: 'prices' },
      { id: 'ci-areas', label: 'Neighbourhood map for local search', page: 'areas' },
      { id: 'ci-ticket', label: 'Ticket-style booking with a stamped pass', page: 'ticket' }
    ]
  },
  {
    batch: 2, app: true,
    id: 'hour', no: '07', name: 'Her Hour', tagline: 'Permission to rest',
    pitch: 'For the woman who gives everything away. A permission slip she signs, a rest menu sorted by feeling, and gifts for the women who never stop.',
    lever: 'Turns self-care guilt into a booking',
    palette: ['#F3EEE6', '#4F5E47', '#2B2A26', '#C08A6B'], fonts: 'Newsreader + Hanken Grotesk',
    ink: '#4F5E47', bg: '#F3EEE6',
    pages: [
      { file: 'home', label: 'Home', type: 'home' },
      { file: 'menu', label: 'Rest menu', type: 'services' },
      { file: 'book', label: 'Your hour', type: 'booking' },
      { file: 'gift', label: 'Gift an hour', type: 'gifts' },
      { file: 'about', label: 'About', type: 'about' }
    ],
    features: [
      { id: 'hr-slip', label: 'Permission slip she signs', page: 'home' },
      { id: 'hr-feel', label: 'Rest menu sorted by feeling', page: 'menu' },
      { id: 'hr-sheet', label: 'Service sheet with extras and pairings', page: 'menu' },
      { id: 'hr-quiet', label: '"When does your home go quiet?" booking', page: 'book' },
      { id: 'hr-cal', label: 'Calendar hold after booking', page: 'book' },
      { id: 'hr-gift', label: 'Gift for mom, sister, new mom — with ready-made notes', page: 'gift' },
      { id: 'hr-faq', label: 'Warm FAQ and contact', page: 'about' }
    ]
  },
  {
    batch: 2, app: true,
    id: 'moment', no: '08', name: 'Main Character', tagline: 'Her big moments',
    pitch: 'Weddings, birthdays, galas, shoots. Instagram-style stories, a countdown that plans her glow backwards from the date, and a lookbook of real work.',
    lever: 'Plans several visits around one date',
    palette: ['#1A0A16', '#EBCB9F', '#E991A8', '#FBF1E6'], fonts: 'Bodoni Moda + Manrope',
    ink: '#EBCB9F', bg: '#1A0A16',
    pages: [
      { file: 'home', label: 'Stories', type: 'home' },
      { file: 'moments', label: 'Moments', type: 'occasions' },
      { file: 'countdown', label: 'Countdown', type: 'countdown' },
      { file: 'looks', label: 'Lookbook', type: 'lookbook' },
      { file: 'book', label: 'Book', type: 'booking' }
    ],
    features: [
      { id: 'mc-stories', label: 'Full-screen stories on the home page', page: 'home' },
      { id: 'mc-moments', label: 'Occasion cards with ready-made plans', page: 'moments' },
      { id: 'mc-countdown', label: 'Countdown timeline that books several visits', page: 'countdown' },
      { id: 'mc-looks', label: 'Lookbook with "get this look"', page: 'looks' },
      { id: 'mc-party', label: 'How many getting ready (party size)', page: 'book' }
    ]
  },
  {
    batch: 2, app: true,
    id: 'ease', no: '09', name: 'At Ease', tagline: 'Comfort & trust',
    pitch: 'Beauty in her space, at her pace. A walkthrough of every visit, and a comfort card — quiet or chatty, scent-free, hair texture, access needs — attached to every booking.',
    lever: 'Wins first-timers and keeps them',
    palette: ['#FBF6F1', '#2F5D5A', '#F3D9CF', '#3A2A24'], fonts: 'DM Serif Display + Outfit',
    ink: '#2F5D5A', bg: '#FBF6F1',
    pages: [
      { file: 'home', label: 'Home', type: 'home' },
      { file: 'visit', label: 'Your visit', type: 'expect' },
      { file: 'comfort', label: 'Comfort card', type: 'comfort' },
      { file: 'services', label: 'Services', type: 'services' },
      { file: 'book', label: 'Book', type: 'booking' }
    ],
    features: [
      { id: 'ea-promise', label: '"We plan around you" promises', page: 'home' },
      { id: 'ea-walk', label: 'Step-by-step visit walkthrough', page: 'visit' },
      { id: 'ea-prep', label: '"Before we arrive" checklist', page: 'visit' },
      { id: 'ea-comfort', label: 'Comfort card attached to bookings', page: 'comfort' },
      { id: 'ea-search', label: 'Searchable services by category', page: 'services' }
    ]
  },
  {
    batch: 2, app: true,
    id: 'circle', no: '10', name: 'Glow Circle', tagline: 'Better together',
    pitch: 'Sisters, moms, best friends. Everyone picks their own services, you choose who pays, friends chip in for a gift, and bigger circles unlock perks.',
    lever: 'Several clients in one booking',
    palette: ['#FFF6EA', '#D4583A', '#F6C85F', '#F2A7A0'], fonts: 'Gloock + Figtree',
    ink: '#D4583A', bg: '#FFF6EA',
    pages: [
      { file: 'home', label: 'Home', type: 'home' },
      { file: 'plan', label: 'Circle', type: 'group' },
      { file: 'gift', label: 'Chip in', type: 'chipin' },
      { file: 'perks', label: 'Perks', type: 'perks' },
      { file: 'book', label: 'Book', type: 'booking' }
    ],
    features: [
      { id: 'gc-picks', label: 'Everyone picks their own services', page: 'plan' },
      { id: 'gc-pay', label: 'Who pays: own, split or treat', page: 'plan' },
      { id: 'gc-invite', label: 'Text-the-circle invite', page: 'plan' },
      { id: 'gc-chipin', label: 'Chip-in group gift with progress', page: 'gift' },
      { id: 'gc-perks', label: 'Circle perks (suggested loyalty)', page: 'perks' }
    ]
  },
  {
    batch: 3, app: true,
    id: 'match', no: '11', name: 'Glow Crush', tagline: 'Find. Match. Glow.',
    pitch: 'Swipe real looks from the Instagram, get matched to the service and artist, then book. A give-$20-get-$20 referral turns every client into the next one.',
    lever: 'Turns browsing into a booking and clients into referrals',
    palette: ['#0E0D11', '#C8F169', '#FFD15C', '#F7B7E1'], fonts: 'Unbounded + Inter Tight',
    ink: '#C8F169', bg: '#0E0D11',
    pages: [
      { file: 'home', label: 'Home', type: 'home' },
      { file: 'swipe', label: 'Find', type: 'swipe' },
      { file: 'match', label: 'Match', type: 'match' },
      { file: 'refer', label: 'Refer', type: 'referral' },
      { file: 'book', label: 'Book', type: 'booking' }
    ],
    features: [
      { id: 'gm-swipe', label: 'Swipe deck of real looks (drag or tap)', page: 'swipe' },
      { id: 'gm-match', label: 'Your match: service + artist card', page: 'match' },
      { id: 'gm-refer', label: 'Give $20, get $20 referral code', page: 'refer' },
      { id: 'gm-reviews', label: 'Five-star review cards', page: 'home' },
      { id: 'gm-steps', label: 'Find, match, glow explainer', page: 'home' }
    ]
  },
  {
    batch: 3, app: true,
    id: 'rhythm', no: '12', name: 'Glow Rhythm', tagline: 'Self-care on a schedule',
    pitch: 'A self-care calendar that knows her nails are due in four days and her friend’s wedding is in twelve. Rhythms, reminders and a stamp card that unlocks row by row.',
    lever: 'Repeat bookings and standing visits',
    palette: ['#EAF3FF', '#2457F5', '#FF8E8E', '#FFE59A'], fonts: 'Nunito',
    ink: '#2457F5', bg: '#EAF3FF',
    pages: [
      { file: 'today', label: 'Today', type: 'home' },
      { file: 'plan', label: 'Plan', type: 'calendar' },
      { file: 'rituals', label: 'Rhythms', type: 'rhythms' },
      { file: 'stamps', label: 'Glow card', type: 'loyalty' },
      { file: 'book', label: 'Book', type: 'booking' }
    ],
    features: [
      { id: 'gr-due', label: 'What’s due soon, with progress bars', page: 'today' },
      { id: 'gr-glo', label: 'Glo, a friendly mascot who nudges', page: 'today' },
      { id: 'gr-cal', label: 'Month calendar with events and suggestions', page: 'plan' },
      { id: 'gr-rhythm', label: 'Set how often for each service', page: 'rituals' },
      { id: 'gr-stamps', label: 'Stamp card that unlocks row by row', page: 'stamps' },
      { id: 'gr-standing', label: 'Standing-visit booking', page: 'book' }
    ]
  },
  {
    batch: 3, app: true,
    id: 'wall', no: '13', name: 'Glow Wall', tagline: 'Real looks, real living rooms',
    pitch: 'A polaroid wall of real client looks under a Toronto sky. See what\u2019s been booked nearby, save favourites for your artist, and make your own polaroid to share and tag.',
    lever: 'Social proof and shareable posts that bring new clients',
    palette: ['#EEF6FD', '#111317', '#E8473B', '#FFE7A3'], fonts: 'Schibsted Grotesk + Caveat',
    ink: '#111317', bg: '#CFE6FA',
    pages: [
      { file: 'wall', label: 'Wall', type: 'home' },
      { file: 'around', label: 'Around you', type: 'coverage' },
      { file: 'saved', label: 'Saved', type: 'wishlist' },
      { file: 'make', label: 'Make', type: 'ugc' },
      { file: 'book', label: 'Book', type: 'booking' }
    ],
    features: [
      { id: 'gw-wall', label: 'Polaroid wall with filters', page: 'wall' },
      { id: 'gw-lightbox', label: 'Tap a photo to see and book that look', page: 'wall' },
      { id: 'gw-map', label: 'Neighbourhood map of recent sessions', page: 'around' },
      { id: 'gw-saved', label: 'Saved looks shared with the artist', page: 'saved' },
      { id: 'gw-make', label: 'Make-your-own polaroid to post and tag', page: 'make' }
    ]
  },
  {
    batch: 4, app: true,
    id: 'arrival', no: '14', name: 'The Arrival', tagline: 'Stay in. We\u2019re on our way.',
    pitch: 'The visit told as one evening you scroll through: the sky darkens, a lamp warms the room, the doorbell rings, the door swings open, and you end at the mirror. Then a prep list that fits what she booked, and a gift that arrives in a sealed envelope.',
    lever: 'Sells the feeling of the visit before the price',
    palette: ['#1A1320', '#F2B661', '#5A3550', '#F7EEE4'], fonts: 'Instrument Serif + Geist',
    ink: '#F2B661', bg: '#1A1320',
    pages: [
      { file: 'story', label: 'The evening', type: 'story' },
      { file: 'menu', label: 'Menu', type: 'services' },
      { file: 'prep', label: 'Prep', type: 'prep' },
      { file: 'gift', label: 'Gift', type: 'gifts' },
      { file: 'book', label: 'Book', type: 'booking' }
    ],
    features: [
      { id: 'ar-sky', label: 'Sky that turns to lamplight as she scrolls', page: 'story' },
      { id: 'ar-door', label: 'Ring the doorbell, the door swings open', page: 'story' },
      { id: 'ar-mirror', label: 'Mirror moment with a light sweep', page: 'story' },
      { id: 'ar-prep', label: 'Prep checklist tailored to her services', page: 'prep' },
      { id: 'ar-gift', label: 'Gift that seals into an envelope', page: 'gift' },
      { id: 'ar-hanger', label: '“Please disturb” door-hanger confirmation', page: 'book' }
    ]
  },
  {
    batch: 4, app: true,
    id: 'concierge', no: '15', name: 'Concierge', tagline: 'Book it like you\u2019d text a friend',
    pitch: 'Booking as a conversation. One question at a time, with photos, typing dots and a receipt at the end. Tap any answer to change it and the rest is kept. Leave halfway and it picks up where she left off.',
    lever: 'Fewer half-finished bookings',
    palette: ['#F6F1EC', '#9E2F4F', '#221A1C', '#FFFFFF'], fonts: 'Young Serif + Onest',
    ink: '#9E2F4F', bg: '#F6F1EC',
    pages: [
      { file: 'chat', label: 'Chat', type: 'chat' },
      { file: 'menu', label: 'Menu', type: 'services' },
      { file: 'looks', label: 'Looks', type: 'lookbook' },
      { file: 'faq', label: 'FAQ', type: 'faq' },
      { file: 'visits', label: 'Visits', type: 'visits' }
    ],
    features: [
      { id: 'cc-chat', label: 'Guided chat booking with quick replies', page: 'chat' },
      { id: 'cc-edit', label: 'Tap an answer to change it, the rest is kept', page: 'chat' },
      { id: 'cc-resume', label: '“Welcome back” resume after leaving', page: 'chat' },
      { id: 'cc-receipt', label: 'Receipt card before sending', page: 'chat' },
      { id: 'cc-ask', label: '“Ask” from the menu or a look drops it into the chat', page: 'menu' },
      { id: 'cc-faq', label: 'Straight-answer FAQ', page: 'faq' }
    ]
  },
  {
    batch: 4, app: true,
    id: 'vanity', no: '16', name: 'Glow Vanity', tagline: 'Everything on this table comes to you',
    pitch: 'A lit vanity where every item is a button: the hairdryer opens hair, the polish opens nails. Tap + and it flies into her kit bag. A time-back calculator shows the hours she gets back by not going out.',
    lever: 'Makes the menu fun to explore, and puts a number on the convenience',
    palette: ['#FFF1EA', '#E0405F', '#2A1B1F', '#FFD3BF'], fonts: 'Caprasimo + Gabarito',
    ink: '#E0405F', bg: '#FFF1EA',
    pages: [
      { file: 'vanity', label: 'Vanity', type: 'vanity' },
      { file: 'menu', label: 'Menu', type: 'services' },
      { file: 'kit', label: 'Kit', type: 'kit' },
      { file: 'time', label: 'Time back', type: 'timeback' },
      { file: 'book', label: 'Book', type: 'booking' }
    ],
    features: [
      { id: 'va-scene', label: 'Illustrated vanity, every item opens its tray', page: 'vanity' },
      { id: 'va-lights', label: 'Mirror bulbs that light one by one', page: 'vanity' },
      { id: 'va-fly', label: 'Add flies into the kit bag', page: 'menu' },
      { id: 'va-kit', label: 'Kit bag with per-person counts', page: 'kit' },
      { id: 'va-time', label: 'Time-back calculator', page: 'time' },
      { id: 'va-compare', label: 'Salon vs. at home comparison', page: 'vanity' }
    ]
  },
  {
    batch: 5, app: true,
    id: 'club', no: '17', name: 'Glow Club', tagline: 'The glow that pays for itself',
    pitch: 'A membership that turns a monthly payment into more credit than she paid, a holographic member card that tilts under her finger, and an honest fit finder that says so when pay-as-you-go is cheaper. Credit can be gifted, so members bring friends.',
    lever: 'Recurring monthly revenue and members who rebook',
    palette: ['#0E211B', '#F1E3C8', '#2C5A4B', '#5A3B23'], fonts: 'Cormorant Garamond + Albert Sans',
    ink: '#F1E3C8', bg: '#0E211B',
    pages: [
      { file: 'club', label: 'Club', type: 'membership' },
      { file: 'fit', label: 'Fit finder', type: 'fit' },
      { file: 'card', label: 'Card', type: 'wallet' },
      { file: 'book', label: 'Book', type: 'booking' },
      { file: 'gift', label: 'Gift', type: 'gifts' }
    ],
    features: [
      { id: 'gc-card', label: 'Holographic member card you can tilt', page: 'club' },
      { id: 'gc-tiers', label: 'Three memberships with bonus credit (suggested)', page: 'club' },
      { id: 'gc-fit', label: 'Honest fit finder with a yearly saving', page: 'fit' },
      { id: 'gc-wallet', label: 'Credit ring, activity, pause or cancel', page: 'card' },
      { id: 'gc-credit', label: 'Credit applied automatically at booking', page: 'book' },
      { id: 'gc-gift', label: 'Gift credit to a friend', page: 'gift' }
    ]
  },
  {
    batch: 5, app: true,
    id: 'now', no: '18', name: 'Glow Now', tagline: 'Open chairs, near you',
    pitch: 'The city as a live map of open times. Tap a neighbourhood, hold the next opening for 10 minutes, pay a deposit that comes off the bill, then watch the artist on her way. Quiet weekday times cost less, and full times get a waitlist.',
    lever: 'Fills empty hours, cuts no-shows, recovers cancellations',
    palette: ['#F4F3EF', '#FF5A36', '#121212', '#FFB199'], fonts: 'Sora',
    ink: '#FF5A36', bg: '#F4F3EF',
    pages: [
      { file: 'now', label: 'Now', type: 'map' },
      { file: 'week', label: 'Week', type: 'times' },
      { file: 'hold', label: 'Hold', type: 'hold' },
      { file: 'track', label: 'Track', type: 'tracker' },
      { file: 'wait', label: 'Waitlist', type: 'waitlist' }
    ],
    features: [
      { id: 'gn-map', label: 'Neighbourhood map of open times', page: 'now' },
      { id: 'gn-next', label: 'One-tap “hold the next opening”', page: 'now' },
      { id: 'gn-quiet', label: 'Quiet-time pricing on weekday mornings (suggested)', page: 'week' },
      { id: 'gn-hold', label: '10-minute hold with a deposit', page: 'hold' },
      { id: 'gn-track', label: 'Day-of tracker with rating and rebook', page: 'track' },
      { id: 'gn-wait', label: 'Waitlist that texts when a time opens', page: 'wait' }
    ]
  },
  {
    batch: 5, app: true,
    id: 'reels', no: '19', name: 'Glow Reels', tagline: 'Watch the look. Book the look.',
    pitch: 'A full-screen, swipe-up feed of real looks with a Book button on every reel. Double-tap to save, tap to pause, and a “complete the look” offer in the bag adds a second service at 10% off.',
    lever: 'Turns scrolling into bookings and raises the average visit',
    palette: ['#0A0A0B', '#FF3D8B', '#FFFFFF', '#17171A'], fonts: 'Anton + Rubik',
    ink: '#FF3D8B', bg: '#0A0A0B',
    pages: [
      { file: 'feed', label: 'Reels', type: 'reels' },
      { file: 'explore', label: 'Explore', type: 'lookbook' },
      { file: 'saved', label: 'Saved', type: 'wishlist' },
      { file: 'bag', label: 'Looks', type: 'booking' }
    ],
    features: [
      { id: 'rl-feed', label: 'Swipe-up feed of looks', page: 'feed' },
      { id: 'rl-book', label: 'Book button on every reel', page: 'feed' },
      { id: 'rl-like', label: 'Double-tap to save, tap to pause', page: 'feed' },
      { id: 'rl-explore', label: 'Explore grid by service', page: 'explore' },
      { id: 'rl-bundle', label: '“Complete the look” 10% bundle (suggested)', page: 'bag' }
    ]
  },
  {
    batch: 5, app: true,
    id: 'bridal', no: '20', name: 'Bridal Studio', tagline: 'Your wedding morning, quoted in two minutes',
    pitch: 'Build the bridal party and watch the price and the schedule update. Get a proposal on paper you can share with your planner, sign on your phone, hold the date with a deposit, and get a minute-by-minute plan for the morning.',
    lever: 'Big-ticket bookings closed in one sitting',
    palette: ['#FBF8F2', '#1F2A55', '#B08D57', '#1E1B18'], fonts: 'Gilda Display + Jost',
    ink: '#1F2A55', bg: '#FBF8F2',
    pages: [
      { file: 'start', label: 'Start', type: 'home' },
      { file: 'build', label: 'Party', type: 'group' },
      { file: 'proposal', label: 'Proposal', type: 'proposal' },
      { file: 'sign', label: 'Sign', type: 'sign' },
      { file: 'day', label: 'Morning', type: 'dayplan' }
    ],
    features: [
      { id: 'bs-count', label: 'Wedding countdown', page: 'start' },
      { id: 'bs-build', label: 'Party builder with live total and artist count', page: 'build' },
      { id: 'bs-proposal', label: 'Proposal document with terms', page: 'proposal' },
      { id: 'bs-share', label: 'Share link that opens the exact proposal', page: 'proposal' },
      { id: 'bs-sign', label: 'Sign on the phone, hold with a deposit', page: 'sign' },
      { id: 'bs-day', label: 'Minute-by-minute morning by artist', page: 'day' }
    ]
  }
];

/* Things the full site needs from the business owner. */
window.MG_CONTENT = [
  { id: 'photos', label: 'Photos of real work and the team' },
  { id: 'reviews', label: 'Real client reviews' },
  { id: 'durations', label: 'How long each service takes' },
  { id: 'policy', label: 'Cancellation and deposit policy' },
  { id: 'group', label: 'Group / two-person rates' },
  { id: 'logo', label: 'Logo or wordmark' },
  { id: 'phone', label: 'Phone number to show' },
  { id: 'calendar', label: 'Calendar for live availability' }
];
