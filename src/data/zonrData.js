export const ZONR_LINKS = {
  playStore: 'https://play.google.com/store/apps/details?id=com.parkspace.parkspace&pcampaignid=web_share',
  webPortal: 'https://wildariontechnologies.win/#platzzonr',
  apkDownload: 'https://wildariontechnologies.win/#platzzonr',
  instagram: 'https://www.instagram.com/zonrapp?utm_source=ig_web_button_share_sheet&gwpx=ZDNlZDc0MzIxNw==',
  showcase: 'https://sarveshmsm15.github.io/zonr-smart-parking/',
  wildarion: 'https://wildariontechnologies.win/',
  privacy: 'https://sarveshmsm15.github.io/platzzonr-app/privacy/',
  phone: '+91 94459 30434',
  supportEmail: 'zonr.support@gmail.com',
  founderEmail: 'support@wildariontechnologies.win',
  devEmail: 'kaushal.build@gmail.com',
};

export const HERO_SLIDES = [
  {
    id: 'day',
    image: './images/hero-day.jpg',
    alt: 'ZONR Smart Parking & EV Mobility Hub in daylight',
    label: 'DAYLIGHT HUBS',
  },
  {
    id: 'night',
    image: './images/hero-night.jpg',
    alt: 'ZONR Smart Parking & EV Mobility Hub at night',
    label: '24/7 NIGHT ACCESS',
  },
];

export const DISCOVERY_CARDS = [
  {
    id: 'parking',
    title: 'Smart\nParking',
    subtitle: 'Discover & Reserve Bays',
    image: './images/sec2-parking.jpg',
    overlayClass: 'overlay-purple',
    href: '#whats-happening',
  },
  {
    id: 'ev',
    title: 'EV\nCharging',
    subtitle: 'Charge While You Park',
    image: './images/sec2-ev.jpg',
    overlayClass: 'overlay-brown',
    href: '#spaces-accordion',
  },
  {
    id: 'host',
    title: 'Host &\nEarn',
    subtitle: 'Monetize Unused Spaces',
    image: './images/sec2-host.jpg',
    overlayClass: 'overlay-blue',
    href: '#navigate-3d',
  },
];

export const ELEVATOR_LEVELS = [
  {
    id: 'b2-b4',
    group: 'B2 - B4',
    level: 'B2 - B4',
    area: 'Basement Bays',
    title: 'SMART BASEMENT BAYS',
    description:
      'Multi-level underground parking for Cars (4W) and Bikes (2W) with live availability estimates, QR booking check-in, and Find My Vehicle bay tracking.',
    image: './images/sec2-parking.jpg',
    cta: 'EXPLORE PARKING',
  },
  {
    id: 'l1-l2',
    group: 'L1 - L2',
    level: 'L1 - L2',
    area: 'Mall & Retail',
    title: 'MALLS & RETAIL HUBS',
    description:
      'Compare hourly and daily rates near malls, hospitals, and retail centers. Reserve ahead and arrive seamlessly with your ZNR booking QR code.',
    image: './images/sec1-lifestyle.jpg',
    cta: 'DISCOVER HUBS',
  },
  {
    id: 'l3-ev',
    group: 'L3 EV',
    level: 'L3',
    area: 'EV Charging Deck',
    title: 'CHARGE WHILE YOU PARK',
    description:
      'Dedicated EV charging stations and shared residential chargers. View connector specs, transparent session pricing, and recorded energy logs.',
    image: './images/sec2-ev.jpg',
    cta: 'VIEW EV NETWORK',
  },
  {
    id: 'l4-host',
    group: 'HOST',
    level: 'L4',
    area: 'Host Driveways',
    title: 'HOST YOUR SPACE',
    description:
      'Turn private driveways, apartment bays, or commercial lots into income. Set hourly, daily, weekly, or monthly pricing with UPI & cash settlement.',
    image: './images/sec2-host.jpg',
    cta: 'BECOME A HOST',
  },
  {
    id: 'l5-ai',
    group: 'ZONR AI',
    level: 'AI',
    area: 'ZONR AI & QR',
    title: 'ZONR AI ASSISTANT',
    description:
      'Ask ZONR AI to find the cheapest parking near your location, check EV compatibility, or manage your active QR arrival and rescheduling requests.',
    image: './images/sec3-atrium.jpg',
    cta: 'TRY PLATTZONR',
  },
];

export const HAPPENING_FEATURES = [
  {
    id: 'smart-map',
    category: 'For Drivers',
    title: 'Smart Map Discovery',
    dateLabel: 'Car 4W · Bike 2W · EV',
    sortOrder: 1,
    image: './images/sec2-parking.jpg',
    summary:
      'Browse all nearby locations on an interactive map, filter by vehicle type, compare hourly-to-monthly rates, and check live bay estimates before you drive.',
    highlights: [
      'Filter by Car (4W), Bike (2W), and EV Charging',
      'Compare transparent rates (e.g., Car ₹15–₹20/hr, Bike ₹10/hr)',
      'Turn-by-turn navigation directly to the space entrance',
    ],
  },
  {
    id: 'zonr-ai',
    category: 'For Drivers',
    title: 'ZONR AI Smart Assistant',
    dateLabel: 'Instant Route & Price Help',
    sortOrder: 2,
    image: './images/sec3-atrium.jpg',
    summary:
      'Your built-in smart parking assistant inside PlatzZonr. Ask natural questions like "Find the cheapest parking near my location" for instant recommendations.',
    highlights: [
      'Natural-language search for lowest-cost nearby bays',
      'EV connector and stay-duration guidance',
      'Instant booking review & rescheduling assistance',
    ],
  },
  {
    id: 'qr-checkin',
    category: 'For Drivers',
    title: 'QR Booking Check-In',
    dateLabel: 'e.g. ZNR-261122-00001',
    sortOrder: 3,
    image: './images/sec1-lifestyle.jpg',
    summary:
      'Every confirmed reservation generates a unique Booking QR code. Hosts scan your QR on arrival to confirm check-in and unlock seamless entry.',
    highlights: [
      'Instant QR generation upon booking confirmation',
      'Supports both UPI (bank review) and eligible cash on arrival',
      'Flexible rescheduling without losing your original slot until approved',
    ],
  },
  {
    id: 'ev-sessions',
    category: 'EV Charging',
    title: 'Charge While You Park',
    dateLabel: 'Commercial & Home EV',
    sortOrder: 4,
    image: './images/sec2-ev.jpg',
    summary:
      'Discover parking facilities equipped with EV chargers, view transparent per-session or energy pricing, and track recorded charging session logs.',
    highlights: [
      'Measured EV energy billed separately with full transparency',
      'Shared neighborhood residential wall-mounted chargers',
      'Connector specs and permitted access hours shown upfront',
    ],
  },
  {
    id: 'find-vehicle',
    category: 'For Drivers',
    title: 'Find My Vehicle',
    dateLabel: 'Floor · Section · Bay · GPS',
    sortOrder: 5,
    image: './images/sec3-atrium.jpg',
    summary:
      'Never lose your car in a multi-level complex. Record your Floor, Section, Bay number, attach a parking photo, and save approximate GPS location after check-in.',
    highlights: [
      'Private to your booking account for security',
      'Save Floor, Section, Bay number & bay photo',
      'One-tap GPS pin after host-confirmed QR arrival',
    ],
  },
  {
    id: 'host-space',
    category: 'For Hosts',
    title: 'Monetize Unused Spaces',
    dateLabel: 'Hourly to Monthly',
    sortOrder: 6,
    image: './images/sec2-host.jpg',
    summary:
      'Homeowners, apartments, and commercial property operators can list unused driveways or parking bays, set custom availability, and earn recurring revenue.',
    highlights: [
      'Custom hourly, daily, weekly, and monthly pricing',
      'Weekly Monday (IST) settlement workflow for cash bookings',
      'Full control over vehicle types and access instructions',
    ],
  },
  {
    id: 'shared-ev-host',
    category: 'EV Charging',
    title: 'Shared Home EV Chargers',
    dateLabel: 'Residential EV Network',
    sortOrder: 7,
    image: './images/sec2-ev.jpg',
    summary:
      'Turn authorized private wall-mounted chargers into shared neighborhood EV hubs with defined access hours, electrical capacity rules, and session payouts.',
    highlights: [
      'Set permitted charging hours & property access rules',
      'Track recorded energy sessions where supported',
      'Earn from idle residential charging infrastructure',
    ],
  },
  {
    id: 'upi-cash',
    category: 'For Hosts',
    title: 'UPI & Cash Settlements',
    dateLabel: 'Verified Bank Review',
    sortOrder: 8,
    image: './images/hero-day.jpg',
    summary:
      'Transparent payment workflows supporting exact-total UPI transfers with bank-record verification and host-collected cash bookings with weekly settlement.',
    highlights: [
      'Disclosed platform fee shown upfront before payment',
      'Bank reference verification for UPI transfers',
      '30-day self-serve account & data deletion compliance',
    ],
  },
];

export const FEATURED_HUBS = [
  {
    id: 'msk',
    name: 'MSK Parking',
    unit: 'Vellore · 4W & 2W',
    badge: 'QR READY',
    rate: 'Car ₹20/hr · Bike ₹10/hr',
    accent: '#ffa700',
  },
  {
    id: 'max-speed',
    name: 'Max Speed Hub',
    unit: 'Vellore · Mall & EV',
    badge: 'EV + QR',
    rate: 'Car ₹20/hr · Bike ₹10/hr',
    accent: '#83135a',
  },
  {
    id: 'lk-parking',
    name: 'LK Parking',
    unit: 'Vellore · Central',
    badge: 'INSTANT',
    rate: 'Car ₹15/hr · Hourly/Daily',
    accent: '#d04200',
  },
  {
    id: 'rmm-plaza',
    name: 'RMM Plaza',
    unit: 'Vellore · Covered',
    badge: 'MONTHLY',
    rate: 'Car ₹15/hr · Weekly/Monthly',
    accent: '#00c83f',
  },
];

export const ACCORDION_VENUES = [
  {
    id: 'malls',
    name: 'MALLS & RETAIL',
    capacity: 'Hourly & Daily',
    description:
      'Seamless arrival for shopping and dining destinations. Compare nearby bays, pre-book your spot, and skip circling full basements.',
    image: './images/sec1-lifestyle.jpg',
    tint: 'rgba(131, 19, 90, 0.72)',
    dotColor: '#83135a',
  },
  {
    id: 'ev-hubs',
    name: 'SMART EV HUBS',
    capacity: '24/7 Charging',
    description:
      'Integrated EV charging bays at commercial plazas and residential networks. View connector availability, energy logs, and transparent session rates.',
    image: './images/sec2-ev.jpg',
    tint: 'rgba(34, 30, 30, 0.72)',
    dotColor: '#322c2c',
  },
  {
    id: 'offices',
    name: 'OFFICE TOWERS',
    capacity: 'Weekly & Monthly',
    description:
      'Predictable commuter parking near business parks and offices. Reserve extended weekly or monthly passes with QR entry and Find My Vehicle.',
    image: './images/hero-day.jpg',
    tint: 'rgba(0, 72, 120, 0.72)',
    dotColor: '#004878',
  },
  {
    id: 'driveways',
    name: 'HOME DRIVEWAYS',
    capacity: 'Host & Earn',
    description:
      'Peer-to-peer private driveways and apartment bays listed by verified hosts. Monetize idle spaces with full schedule and pricing control.',
    image: './images/sec2-host.jpg',
    tint: 'rgba(184, 118, 0, 0.72)',
    dotColor: '#ffa700',
  },
];

export const CUTAWAY_ZONES = [
  {
    id: 'smart-map',
    label: 'SMART MAP',
    title: 'SMART MAP DISCOVERY',
    badge: 'B2–B4 · Live Estimates',
    description:
      'Search any city, area, or landmark to compare nearby parking bays by Car (4W), Bike (2W), or EV compatibility before you leave.',
    image: './images/sec2-parking.jpg',
    x: '29%',
    y: '72%',
  },
  {
    id: 'qr-checkin',
    label: 'QR CHECK-IN',
    title: 'QR BOOKING ACCESS',
    badge: 'L1 · Instant Scan',
    description:
      'Present your ZNR Booking QR (e.g. ZNR-261122-00001) at the gate for host-confirmed arrival and instant check-in.',
    image: './images/sec1-lifestyle.jpg',
    x: '44%',
    y: '62%',
  },
  {
    id: 'ev-charging',
    label: 'EV CHARGING',
    title: 'EV CHARGING NETWORK',
    badge: 'L2 · Commercial & Home',
    description:
      'Locate chargers with transparent kWh/session pricing, connector specs, and recorded charging session history.',
    image: './images/sec2-ev.jpg',
    x: '59%',
    y: '56%',
  },
  {
    id: 'find-vehicle',
    label: 'FIND MY VEHICLE',
    title: 'FIND MY VEHICLE',
    badge: 'Floor · Section · Bay',
    description:
      'Save your exact Floor, Section, Bay number, a bay photo, and approximate GPS pin right inside your active booking.',
    image: './images/hero-night.jpg',
    x: '38%',
    y: '52%',
  },
  {
    id: 'host-portal',
    label: 'HOST PORTAL',
    title: 'HOST YOUR SPACE',
    badge: 'Driveways & Lots',
    description:
      'List unused residential driveways or commercial bays, approve booking requests, and track weekly Monday (IST) settlements.',
    image: './images/sec2-host.jpg',
    x: '66%',
    y: '48%',
  },
  {
    id: 'zonr-ai',
    label: 'ZONR AI',
    title: 'ZONR AI ASSISTANT',
    badge: 'Smart Assistant',
    description:
      'Ask ZONR AI to locate the cheapest parking near you, compare stays, or guide you through rescheduling.',
    image: './images/sec3-atrium.jpg',
    x: '51%',
    y: '42%',
  },
];
