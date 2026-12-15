/* The six Mobile Glow concepts: pages, look, and the features each one introduces. */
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
  perks: { label: 'Circle perks', blurb: 'Suggested rewards for bigger groups and referrals.' }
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
    batch: 1,
    id: 'shop', no: '04', name: 'Glow Shop', tagline: 'Services as products',
    pitch: 'Bright lilac, familiar online-store feel. Clients fill a visit cart, with extras offered at checkout and gift cards up front.',
    lever: 'Raises the average visit with extras',
    palette: ['#F3EEFB', '#5A22CF', '#1B1530', '#E9DEFB'], fonts: 'Plus Jakarta Sans',
    ink: '#5A22CF', bg: '#F3EEFB',
    pages: [
      { file: 'Home', label: 'Home', type: 'home' },
      { file: 'Menu', label: 'Menu', type: 'services' },
      { file: 'Detail', label: 'Service detail', type: 'treatment' },
      { file: 'Gifts', label: 'Gift cards', type: 'gifts' },
      { file: 'Cart', label: 'Visit cart', type: 'booking' }
    ],
    features: [
      { id: 'sh-cart', label: 'Add-to-visit cart', page: 'Menu' },
      { id: 'sh-tabbar', label: 'Floating bottom tab bar (app feel)', page: 'Home' },
      { id: 'sh-variants', label: 'Service options and extras checkboxes', page: 'Detail' },
      { id: 'sh-gift', label: 'Gift card builder with live preview', page: 'Gifts' },
      { id: 'sh-savings', label: 'Bundle savings badges', page: 'Home' },
      { id: 'sh-upsell', label: '"Often added" extras at checkout', page: 'Cart' }
    ]
  },
  {
    batch: 1,
    id: 'squad', no: '05', name: 'Glow Squad', tagline: 'Groups & events',
    pitch: 'Bold espresso and blush with big italic type. Built for bridal parties, birthdays and offices: one trip, many clients.',
    lever: 'Bigger bookings per trip',
    palette: ['#2B1A14', '#F6B9A0', '#FBF3EC', '#C76A4C'], fonts: 'Fraunces Italic + DM Sans',
    ink: '#F6B9A0', bg: '#2B1A14',
    pages: [
      { file: 'Home', label: 'Home', type: 'home' },
      { file: 'Builder', label: 'Group builder', type: 'group' },
      { file: 'Bridal', label: 'Bridal party', type: 'bridal' },
      { file: 'Corporate', label: 'Offices', type: 'corporate' },
      { file: 'Quote', label: 'Get a quote', type: 'booking' }
    ],
    features: [
      { id: 'sq-slider', label: 'Quick "squad math" slider', page: 'Home' },
      { id: 'sq-builder', label: 'Group builder with names and services', page: 'Builder' },
      { id: 'sq-schedule', label: 'Bridal morning schedule', page: 'Bridal' },
      { id: 'sq-office', label: 'Office packages with budget estimate', page: 'Corporate' },
      { id: 'sq-quote', label: 'Quote request with reference number', page: 'Quote' }
    ]
  },
  {
    batch: 1,
    id: 'city', no: '06', name: 'Glow Lines', tagline: 'Local Toronto',
    pitch: 'Transit-map lines and bold grotesque type. Neighbourhood pages help her show up in local search; a times board drives same-week bookings.',
    lever: 'Local search and same-week bookings',
    palette: ['#FBF8F3', '#111111', '#E8A400', '#1F8A4C', '#B0306A'], fonts: 'Bricolage Grotesque',
    ink: '#111111', bg: '#E8A400',
    pages: [
      { file: 'Home', label: 'Home', type: 'home' },
      { file: 'Coverage', label: 'Coverage', type: 'coverage' },
      { file: 'Times', label: 'Times', type: 'times' },
      { file: 'Prices', label: 'Price board', type: 'services' },
      { file: 'Book', label: 'Book', type: 'booking' }
    ],
    features: [
      { id: 'ci-check', label: '"Do we come to you?" area checker', page: 'Home' },
      { id: 'ci-areas', label: 'Neighbourhood pages for local search', page: 'Coverage' },
      { id: 'ci-times', label: 'Times board of open slots', page: 'Times' },
      { id: 'ci-trip', label: 'Transit-style price board', page: 'Prices' },
      { id: 'ci-ticket', label: 'Ticket-style booking', page: 'Book' }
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
