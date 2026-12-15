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
  times: { label: 'Times board', blurb: 'Open times to request, connected to a real calendar.' }
};

window.MG_CONCEPTS = [
  {
    id: 'atelier', no: '01', name: 'Atelier', tagline: 'Editorial luxury',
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
