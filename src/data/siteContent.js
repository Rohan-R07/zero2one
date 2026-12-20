export const EVENT_INFO = {
  name: 'ZERO2ONE',
  subtitle: '24-Hour In-Person National Level Hackathon',
  datesShort: '26–27 MAR 2027',
  datesFull: 'Friday, 26 March 2027 – Saturday, 27 March 2027',
  timingSummary: 'Check-in 7:30 AM Day 1 • Hacking 9:00 AM–9:00 AM • Closing 12:00 PM Day 2',
  venueShort: 'Sapthagiri NPS University, Bengaluru',
  venueFull:
    'Sapthagiri NPS University, #14/5, Hesarghatta Main Road, Chikkasandra, Jalahalli West, Bengaluru - 560057',
  hostLine: 'Department of CSE-AIML, School of Engineering & Technology (SoET)',
  clubLine: 'In collaboration with ERROR ZERO Technical Club',
};

export const TICKER_ITEMS = [
  '26–27 MARCH 2027 • SAPTHAGIRI NPS UNIVERSITY, BENGALURU',
  'ONLINE SHORTLISTING → TOP 200 IN-PERSON',
  'TEAMS OF 1–4 • STUDENTS & PROFESSIONALS',
  'BUILD BEYOND ZERO',
];

export const NAV_LINKS = [
  { href: '#intro', label: 'Intro', mobileLabel: 'Intro' },
  { href: '#about', label: 'About', mobileLabel: 'About' },
  { href: '#tracks', label: 'Tracks', mobileLabel: 'Tracks' },
  { href: '#experience', label: 'Schedule', mobileLabel: 'Schedule' },
  { href: '#prizes', label: 'Judging', mobileLabel: 'Judging & Prizes' },
  { href: '#community', label: 'Venue', mobileLabel: 'Venue & Partners' },
  { href: '#faq', label: 'FAQ', mobileLabel: 'FAQ' },
];

export const FOOTER_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#tracks', label: 'Tracks' },
  { href: '#experience', label: 'Schedule' },
  { href: '#prizes', label: 'Judging' },
  { href: '#community', label: 'Venue' },
  { href: '#faq', label: 'FAQ' },
];

export const ABOUT_PILLARS = [
  {
    icon: 'code',
    title: '24H IN-PERSON',
    description: 'Nonstop build from 9:00 AM Day 1 to 9:00 AM Day 2.',
    cardClass: 'bg-secondary-purple border-[3px] border-brutal-black p-gutter-md brutal-shadow-sm',
    iconClass: 'material-symbols-outlined text-electric-gold text-headline-md',
    titleClass: 'font-headline text-title-md uppercase text-off-white mt-gutter-sm',
    descClass: 'font-body text-body-md text-muted-lavender mt-gutter-xs',
  },
  {
    icon: 'groups',
    title: 'TEAMS OF 1–4',
    description: 'Open to students and working professionals—solo or squad.',
    cardClass: 'bg-neon-purple text-on-neon-purple border-[3px] border-brutal-black p-gutter-md brutal-shadow-sm',
    iconClass: 'material-symbols-outlined text-headline-md',
    titleClass: 'font-headline text-title-md uppercase mt-gutter-sm',
    descClass: 'font-body text-body-md mt-gutter-xs',
  },
  {
    icon: 'restaurant',
    title: 'FUELED & SAFE',
    description: '3 hot meals, Wi-Fi, rest zones & on-call medical support.',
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
    time: '00 // 07:30 AM',
    title: 'CHECK-IN & OPENING',
    description: 'ID verification, badges & wristbands, rules briefing, and problem release at 9:00 AM.',
  },
  {
    time: '01 // DAY 1',
    title: 'WORKSHOPS & MENTORING',
    description: 'Hot lunch, hands-on sessions, progress check-ins, dinner, rest zones & night activity.',
  },
  {
    time: '02 // DAY 2 AM',
    title: 'SUBMISSIONS & ROUND 1',
    description: 'Breakfast, Devpost soft-check at 8:15 AM, code lock at 9:00 AM, table-to-table demos.',
  },
  {
    time: '03 // FINALE',
    title: 'TOP 8 DEMOS & AWARDS',
    description: 'Finalists pitch live in the Main Auditorium. Winners crowned and wrapped by 12:00 PM.',
  },
];

export const DAY1_SCHEDULE = [
  { time: '07:30 – 08:30 AM', activity: 'Registration & Check-in', details: 'ID verification (Gov + College/Company ID), badges and wristbands' },
  { time: '08:30 – 09:00 AM', activity: 'Opening Ceremony', details: 'Welcome note, rules, judging criteria, safety briefing & problem release' },
  { time: '09:00 AM', activity: 'Hacking Starts', details: '24-hour clock begins; mentor desk open' },
  { time: '01:00 – 02:00 PM', activity: 'Lunch Break (Meal 1)', details: 'Hot lunch served in batches for all attendees' },
  { time: '03:30 – 05:00 PM', activity: 'Workshops & Mentoring', details: 'Hands-on technical sessions and mentor guidance' },
  { time: '06:30 – 07:00 PM', activity: 'Progress Check-in', details: 'First round of table walkthroughs and feedback' },
  { time: '08:30 – 09:30 PM', activity: 'Dinner Break (Meal 2)', details: 'Hot dinner in dining area; rest zones open at 10:00 PM' },
  { time: '11:00 – 11:45 PM', activity: 'Night Break Activity', details: 'Short community break for overnight participants' },
];

export const DAY2_SCHEDULE = [
  { time: '07:30 – 08:30 AM', activity: 'Breakfast (Meal 3)', details: 'Hot breakfast before the final submission deadline' },
  { time: '08:15 AM', activity: 'Soft Submission Check', details: 'Draft upload on Devpost to avoid last-minute upload issues' },
  { time: '08:45 AM', activity: '15-Minute Warning', details: 'Judging table numbers announced' },
  { time: '09:00 AM', activity: 'Hacking Ends', details: 'Exact 24-hour mark; submissions locked' },
  { time: '09:15 – 10:30 AM', activity: 'Round 1 Judging', details: 'Table-to-table demos (3-min pitch + 2-min Q&A)' },
  { time: '10:30 – 11:15 AM', activity: 'Finalist Demos', details: 'Top 8 teams present live on stage in the Main Auditorium' },
  { time: '11:15 – 11:30 AM', activity: 'Score Verification', details: 'Judges finalise scores and rankings' },
  { time: '11:30 AM – 12:00 PM', activity: 'Closing & Awards', details: 'Winner announcements, certificates and event closure' },
];

export const JUDGING_RUBRIC = [
  { criterion: 'TECHNICAL IMPLEMENTATION', points: 25, weight: '25%' },
  { criterion: 'PROBLEM UNDERSTANDING', points: 20, weight: '20%' },
  { criterion: 'FUNCTIONALITY & TESTING', points: 20, weight: '20%' },
  { criterion: 'INNOVATION & ORIGINALITY', points: 15, weight: '15%' },
  { criterion: 'USABILITY & ACCESSIBILITY', points: 10, weight: '10%' },
  { criterion: 'FEASIBILITY & IMPACT', points: 5, weight: '5%' },
  { criterion: 'PRESENTATION & DEMO', points: 5, weight: '5%' },
];

export const EVENT_RULES = [
  'Online shortlisting selects the top 200 participants to compete in-person on campus.',
  'All main project code must be built during the 24-hour window. Plagiarism leads to disqualification.',
  'Open-source libraries, APIs, cloud platforms, and AI tools are allowed if disclosed properly.',
  'Bring a valid Government ID and College/Company ID for check-in; supervised overnight rest & medical support provided.',
];

export const SPONSOR_TIERS = [
  { tier: 'TITLE / PLATINUM', perks: 'Stage backdrop co-branding, opening talk slot, booth space, 2 judging seats & resume book.' },
  { tier: 'GOLD', perks: 'Logo on banners & socials, 45-min workshop slot, mentor table & 1 judging seat.' },
  { tier: 'SILVER', perks: 'Logo on website & standees, flyer/swag distribution at check-in & mentor desk access.' },
  { tier: 'COMMUNITY / IN-KIND', perks: 'API/cloud credits, developer tools, beverages, or goodies with online branding.' },
];

export const FAQ_ITEMS = [
  {
    id: 'dates-venue',
    question: 'When and where is ZERO2ONE?',
    answer:
      'Friday, 26 March 2027 (7:30 AM check-in) to Saturday, 27 March 2027 (12:00 PM closing) at Sapthagiri NPS University, #14/5, Hesarghatta Main Road, Chikkasandra, Jalahalli West, Bengaluru - 560057.',
  },
  {
    id: 'team-size',
    question: 'Who can apply & how does shortlisting work?',
    answer:
      'Students and working professionals can apply in teams of 1–4 (solo allowed). Applications go through an online shortlisting round, and only the top 200 shortlisted participants are invited on campus.',
  },
  {
    id: 'ids-safety',
    question: 'What IDs should I bring & is overnight stay safe?',
    answer:
      'Carry a valid Government ID plus College or Company ID for check-in. Separate rest zones open at 10:00 PM, entry/exit is supervised after 9:00 PM, and on-call medical support is available throughout.',
  },
  {
    id: 'rules-ai',
    question: 'Are AI tools and open-source libraries allowed?',
    answer:
      'Yes! Open-source libraries, APIs, cloud platforms, and AI tools are allowed when disclosed properly. All main project code must be built during the 24-hour window (9:00 AM Day 1 to 9:00 AM Day 2).',
  },
  {
    id: 'food-wifi',
    question: 'Are food and Wi-Fi provided?',
    answer:
      'Yes—3 hot meals (Day 1 lunch & dinner, Day 2 breakfast), drinking water, and campus Wi-Fi & power are provided for all attendees.',
  },
  {
    id: 'judging',
    question: 'How are submissions & judging handled?',
    answer:
      'Submissions go through Devpost (soft check at 8:15 AM, lock at 9:00 AM Day 2). Round 1 uses 3-min pitch + 2-min Q&A demos; the Top 8 finalists present live in the Main Auditorium. Scored out of 100 points.',
  },
];
