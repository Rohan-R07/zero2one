export const TICKER_ITEMS = [
  '24-HOUR HACKATHON • BENGALURU, INDIA',
  'PROVISIONAL REGISTRATION OPEN',
  'BUILD BEYOND ZERO',
];

export const NAV_LINKS = [
  { href: '#intro', label: 'Intro', mobileLabel: 'Intro' },
  { href: '#about', label: 'About', mobileLabel: 'About' },
  { href: '#tracks', label: 'Tracks', mobileLabel: 'Tracks' },
  { href: '#experience', label: '24H', mobileLabel: '24H Schedule' },
  { href: '#prizes', label: 'Prizes', mobileLabel: 'Prizes' },
  { href: '#community', label: 'Community', mobileLabel: 'Community' },
  { href: '#faq', label: 'FAQ', mobileLabel: 'FAQ' },
];

export const FOOTER_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#tracks', label: 'Tracks' },
  { href: '#experience', label: 'Schedule' },
  { href: '#prizes', label: 'Prizes' },
  { href: '#faq', label: 'FAQ' },
];

export const ABOUT_PILLARS = [
  {
    icon: 'code',
    title: '24H CODING',
    description: 'Nonstop sprint from blank repo to live deployment.',
    cardClass: 'bg-secondary-purple border-[3px] border-brutal-black p-gutter-md brutal-shadow-sm',
    iconClass: 'material-symbols-outlined text-electric-gold text-headline-md',
    titleClass: 'font-headline text-title-md uppercase text-off-white mt-gutter-sm',
    descClass: 'font-body text-body-md text-muted-lavender mt-gutter-xs',
  },
  {
    icon: 'groups',
    title: 'TEAMWORK',
    description: 'Squads of 2–4 engineers, designers & thinkers.',
    cardClass: 'bg-neon-purple text-on-neon-purple border-[3px] border-brutal-black p-gutter-md brutal-shadow-sm',
    iconClass: 'material-symbols-outlined text-headline-md',
    titleClass: 'font-headline text-title-md uppercase mt-gutter-sm',
    descClass: 'font-body text-body-md mt-gutter-xs',
  },
  {
    icon: 'architecture',
    title: 'INNOVATION',
    description: 'Real problems across AI, infra, climate & wildcard.',
    cardClass: 'bg-off-white text-on-off-white border-[3px] border-brutal-black p-gutter-md brutal-shadow-sm',
    iconClass: 'material-symbols-outlined text-secondary-purple text-headline-md',
    titleClass: 'font-headline text-title-md uppercase mt-gutter-sm',
    descClass: 'font-body text-body-md mt-gutter-xs',
  },
];

export const TRACKS = [
  {
    badge: 'TRACK 01',
    title: 'Applied AI & Intelligence',
    description: 'Autonomous agents, inference tooling, and applied ML pipelines.',
    tags: 'AI // ML // AGENTS',
    cardClass: 'bg-deep-purple border-[3px] border-brutal-black p-gutter-lg brutal-shadow-purple flex flex-col justify-between gap-gutter-md',
    badgeClass: 'inline-block font-mono text-mono-sm bg-neon-purple text-on-neon-purple px-gutter-sm py-gutter-xs border-2 border-brutal-black uppercase',
    titleClass: 'font-headline text-title-lg uppercase text-off-white mt-gutter-md',
    descClass: 'font-body text-body-md text-muted-lavender mt-gutter-sm',
    tagsClass: 'font-mono text-mono-sm text-electric-gold uppercase',
  },
  {
    badge: 'TRACK 02',
    title: 'Web & Digital Infrastructure',
    description: 'Developer tools, edge networks, protocols, and resilient web systems.',
    tags: 'WEB // INFRA // CLI',
    cardClass: 'bg-electric-gold text-on-electric-gold border-[3px] border-brutal-black p-gutter-lg brutal-shadow-md flex flex-col justify-between gap-gutter-md',
    badgeClass: 'inline-block font-mono text-mono-sm bg-ink-black text-off-white px-gutter-sm py-gutter-xs border-2 border-brutal-black uppercase',
    titleClass: 'font-headline text-title-lg uppercase mt-gutter-md',
    descClass: 'font-body text-body-md mt-gutter-sm',
    tagsClass: 'font-mono text-mono-sm uppercase',
  },
  {
    badge: 'TRACK 03',
    title: 'Sustainability & Smart Cities',
    description: 'Urban transit, clean energy, water telemetry, and civic infrastructure.',
    tags: 'CIVIC // CLIMATE // IOT',
    cardClass: 'bg-off-white text-on-off-white border-[3px] border-brutal-black p-gutter-lg brutal-shadow-gold flex flex-col justify-between gap-gutter-md',
    badgeClass: 'inline-block font-mono text-mono-sm bg-secondary-purple text-off-white px-gutter-sm py-gutter-xs border-2 border-brutal-black uppercase',
    titleClass: 'font-headline text-title-lg uppercase mt-gutter-md',
    descClass: 'font-body text-body-md mt-gutter-sm',
    tagsClass: 'font-mono text-mono-sm text-secondary-purple uppercase',
  },
  {
    badge: 'TRACK 04',
    title: 'Open Innovation',
    description: 'Hardware hacks, creative coding, fintech, and uncategorized moonshots.',
    tags: 'WILDCARD // HARDWARE',
    cardClass: 'bg-secondary-purple border-[3px] border-brutal-black p-gutter-lg brutal-shadow-md flex flex-col justify-between gap-gutter-md',
    badgeClass: 'inline-block font-mono text-mono-sm bg-electric-gold text-on-electric-gold px-gutter-sm py-gutter-xs border-2 border-brutal-black uppercase',
    titleClass: 'font-headline text-title-lg uppercase text-off-white mt-gutter-md',
    descClass: 'font-body text-body-md text-off-white mt-gutter-sm',
    tagsClass: 'font-mono text-mono-sm text-electric-gold uppercase',
  },
];

export const SCHEDULE_PHASES = [
  {
    time: '01 // 00H',
    title: 'DOORS & OPENING CEREMONY',
    description: 'Check-in, squad formation, track reveals, and the starting horn.',
    rowClass: 'bg-ink-black border-[3px] border-brutal-black p-gutter-lg brutal-shadow-sm grid grid-cols-1 md:grid-cols-12 gap-gutter-md items-center',
    timeClass: 'md:col-span-2 font-display text-headline-lg text-electric-gold tabular-nums',
    titleClass: 'md:col-span-4 font-headline text-title-lg uppercase text-off-white',
    descClass: 'md:col-span-6 font-body text-body-md text-muted-lavender',
  },
  {
    time: '02 // 08H',
    title: 'DEEP BUILD & MENTOR ROUNDS',
    description: 'Architecture critiques, API workshops, and late-night fuel stations.',
    rowClass: 'bg-ink-black border-[3px] border-brutal-black p-gutter-lg brutal-shadow-sm grid grid-cols-1 md:grid-cols-12 gap-gutter-md items-center',
    timeClass: 'md:col-span-2 font-display text-headline-lg text-purple-tint tabular-nums',
    titleClass: 'md:col-span-4 font-headline text-title-lg uppercase text-off-white',
    descClass: 'md:col-span-6 font-body text-body-md text-muted-lavender',
  },
  {
    time: '03 // 18H',
    title: 'DAWN POLISH & PITCH PREP',
    description: 'Final integration, bug bashes, and dry-run demos with track leads.',
    rowClass: 'bg-ink-black border-[3px] border-brutal-black p-gutter-lg brutal-shadow-sm grid grid-cols-1 md:grid-cols-12 gap-gutter-md items-center',
    timeClass: 'md:col-span-2 font-display text-headline-lg text-electric-gold tabular-nums',
    titleClass: 'md:col-span-4 font-headline text-title-lg uppercase text-off-white',
    descClass: 'md:col-span-6 font-body text-body-md text-muted-lavender',
  },
  {
    time: '04 // 24H',
    title: 'SHIP & GRAND FINALE',
    description: 'Code freeze, live stage demos, jury Q&A, and champion crowning.',
    rowClass: 'bg-electric-gold text-on-electric-gold border-[3px] border-brutal-black p-gutter-lg brutal-shadow-md grid grid-cols-1 md:grid-cols-12 gap-gutter-md items-center',
    timeClass: 'md:col-span-2 font-display text-headline-lg tabular-nums',
    titleClass: 'md:col-span-4 font-headline text-title-lg uppercase',
    descClass: 'md:col-span-6 font-body text-body-md',
  },
];

export const JUDGING_RUBRIC = [
  { criterion: 'EXECUTION', weight: '35%' },
  { criterion: 'ORIGINALITY', weight: '25%' },
  { criterion: 'IMPACT', weight: '25%' },
  { criterion: 'CRAFT', weight: '15%' },
];

export const FAQ_ITEMS = [
  {
    id: 'team-size',
    question: 'What is the team size?',
    answer: '2 to 4 builders per squad. Solo hackers can team up during our pre-event mixer.',
  },
  {
    id: 'dates-venue',
    question: 'Are dates and venue confirmed?',
    answer: 'Dates, Bengaluru venue address, and prize numbers are currently provisional and will lock soon.',
  },
  {
    id: 'hardware-kit',
    question: 'Do I need a hardware kit?',
    answer: 'Bring your laptop and chargers. Basic microcontrollers and sensors will be available at the hardware desk.',
  },
  {
    id: 'judging',
    question: 'How are projects judged?',
    answer: 'Live working demos only—scored on technical execution, originality, real-world impact, and craft.',
  },
];
