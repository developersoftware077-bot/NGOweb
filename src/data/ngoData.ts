import type {
  ImpactStat,
  LeadershipPlaceholder,
  NewsArticle,
  PageRoute,
  ProgramItem,
} from '../types/ngo';

export const IMAGES = {
  hero: '/src/assets/images/hero_african_classroom_1797496425241.jpg',
  education: '/src/assets/images/program_quality_education_1797496425429.jpg',
  community: '/src/assets/images/program_community_development_1797496425771.jpg',
  healthcare: '/src/assets/images/program_better_healthcare_1797496426603.jpg',
  environment: '/src/assets/images/program_environmental_conservation_1797496426021.jpg',
  youth: '/src/assets/images/program_youth_empowerment_1797496425988.jpg',
} as const;

export const NAV_ITEMS: { id: PageRoute; label: string; path: string }[] = [
  { id: 'home', label: 'Home', path: '/' },
  { id: 'about', label: 'About Us', path: '/about' },
  { id: 'programs', label: 'Our Programs', path: '/programs' },
  { id: 'impact', label: 'Our Impact', path: '/impact' },
  { id: 'news', label: 'News & Stories', path: '/news' },
  { id: 'get-involved', label: 'Get Involved', path: '/get-involved' },
  { id: 'contact', label: 'Contact', path: '/contact' },
];

export const DEMO_CONTACT = {
  email: 'info@hopefortomorrow.demo',
  phone: '+000 000 000 000 (Demo)',
  address: '123 Community Way, Demo District, Showcase City',
  hours: 'Mon – Fri · 09:00 – 17:00 (Illustrative Hours)',
};

export const IMPACT_STATS: ImpactStat[] = [
  {
    id: 'reached',
    value: '12,500+',
    label: 'People Reached',
    context: 'Illustrative sample beneficiary reach',
    iconName: 'Users',
  },
  {
    id: 'communities',
    value: '35',
    label: 'Communities Supported',
    context: 'Sample partner neighborhoods',
    iconName: 'MapPin',
  },
  {
    id: 'education',
    value: '18',
    label: 'Education Initiatives',
    context: 'Demo school & literacy hubs',
    iconName: 'BookOpen',
  },
  {
    id: 'health',
    value: '9',
    label: 'Health Programs',
    context: 'Illustrative wellness clinics',
    iconName: 'HeartPulse',
  },
];

export const PROGRAMS: ProgramItem[] = [
  {
    id: 'quality-education',
    title: 'Quality Education',
    shortTitle: 'Quality Education',
    iconName: 'BookOpen',
    image: IMAGES.education,
    imageAlt: 'Teacher guiding young primary school students with open textbooks in a sunlit classroom',
    summary:
      'Supporting inclusive classrooms, learning supplies, and teacher mentorship so children can thrive academically.',
    description:
      'Access to safe, engaging primary and secondary education lays the foundation for lifelong opportunity. This illustrative program models collaborative school partnerships that equip local educators and learners with practical resources.',
    objectives: [
      'Strengthen foundational literacy and numeracy across partner primary schools.',
      'Equip classrooms with age-appropriate books, desks, and tactile learning materials.',
      'Support ongoing peer mentorship and pedagogical workshops for local teachers.',
    ],
    activities: [
      'After-school reading circles led by trained community tutors.',
      'Annual distribution of student learning kits and classroom library sets.',
      'School leadership roundtables focused on student attendance and retention.',
    ],
    outcomes: [
      'More welcoming, well-equipped learning environments for children.',
      'Improved student confidence in reading and core mathematics.',
      'Stronger parent and community involvement in school governance.',
    ],
    sampleReach: '4,800+ Sample Learners',
  },
  {
    id: 'community-development',
    title: 'Community Development',
    shortTitle: 'Community Development',
    iconName: 'Users',
    image: IMAGES.community,
    imageAlt: 'Community volunteers and local residents collaborating around raised garden beds outside a community center',
    summary:
      'Working alongside neighborhood leaders to strengthen shared spaces, clean water access, and local livelihoods.',
    description:
      'Lasting change happens when local residents lead the priorities for their own neighborhoods. This illustrative initiative demonstrates how shared infrastructure, cooperative gardens, and local committees foster resilience.',
    objectives: [
      'Co-design neighborhood infrastructure upgrades with local community councils.',
      'Support cooperative food gardens and small-scale household resilience projects.',
      'Create inclusive gathering hubs for civic dialogue and family support.',
    ],
    activities: [
      'Participatory community planning workshops and volunteer build days.',
      'Shared neighborhood garden beds and rainwater harvesting demonstrations.',
      'Household financial literacy and cooperative savings group facilitation.',
    ],
    outcomes: [
      'Stronger neighborhood cohesion and locally owned maintenance plans.',
      'Improved access to shared community spaces and nutritional produce.',
      'Greater economic stability for participating partner households.',
    ],
    sampleReach: '35 Sample Communities',
  },
  {
    id: 'better-healthcare',
    title: 'Better Healthcare',
    shortTitle: 'Better Healthcare',
    iconName: 'HeartPulse',
    image: IMAGES.healthcare,
    imageAlt: 'Community health nurse performing a routine checkup for a smiling young child and mother in a clinic',
    summary:
      'Expanding preventive screenings, maternal wellness outreach, and community health education in rural areas.',
    description:
      'Healthy families are able to learn, work, and shape their futures with confidence. This sample program highlights preventive primary care, child wellness checkups, and community health worker outreach.',
    objectives: [
      'Increase access to routine pediatric and maternal wellness checkups.',
      'Provide clear, culturally grounded preventive health and nutrition education.',
      'Support community health volunteers with essential screening supplies.',
    ],
    activities: [
      'Mobile neighborhood wellness days and routine checkup clinics.',
      'Community workshops on clean water hygiene, nutrition, and early care.',
      'Training sessions for local community health liaisons.',
    ],
    outcomes: [
      'Earlier detection and timely referral for common childhood illnesses.',
      'Greater awareness of preventive family nutrition and sanitation practices.',
      'Reduced travel burden for families seeking basic wellness guidance.',
    ],
    sampleReach: '3,200+ Sample Checkups',
  },
  {
    id: 'environmental-conservation',
    title: 'Environmental Conservation',
    shortTitle: 'Environmental Care',
    iconName: 'Leaf',
    image: IMAGES.environment,
    imageAlt: 'Community members and youth planting young green tree saplings in fertile soil',
    summary:
      'Protecting local ecosystems through community-led reforestation, soil stewardship, and climate resilience.',
    description:
      'Healthy ecosystems protect livelihoods, water tables, and agricultural stability. This illustrative initiative showcases youth-led tree nurseries, watershed protection, and sustainable land care.',
    objectives: [
      'Restore degraded community slopes and green belts with native tree species.',
      'Promote practical agroforestry and moisture-conserving soil techniques.',
      'Engage schools and youth clubs in long-term environmental stewardship.',
    ],
    activities: [
      'Community tree nursery establishment and seasonal sapling planting.',
      'School eco-club workshops on composting, biodiversity, and water care.',
      'Farmer-to-farmer field demonstrations on shade-tree cultivation.',
    ],
    outcomes: [
      'Increased tree canopy cover around schools and community watersheds.',
      'Stronger soil retention and local biodiversity awareness.',
      'Active youth participation in neighborhood climate adaptation.',
    ],
    sampleReach: '14,000+ Sample Saplings',
  },
  {
    id: 'youth-empowerment',
    title: 'Youth Empowerment',
    shortTitle: 'Youth Empowerment',
    iconName: 'Sparkles',
    image: IMAGES.youth,
    imageAlt: 'Young adults collaborating on laptops and notebooks in a bright community vocational training center',
    summary:
      'Equipping young adults with digital literacy, vocational trades, and leadership mentorship for meaningful work.',
    description:
      'Young people bring remarkable creativity and energy when given practical tools and mentorship. This sample program illustrates hands-on digital training, vocational apprenticeships, and peer entrepreneurship circles.',
    objectives: [
      'Bridge the digital skills gap through accessible community computer labs.',
      'Connect young adults with practical vocational training and career mentorship.',
      'Foster youth civic leadership and micro-enterprise problem solving.',
    ],
    activities: [
      '12-week cohort workshops in digital productivity, repair, and coding basics.',
      'Career readiness coaching, CV clinics, and local mentor roundtables.',
      'Youth-led community innovation challenges with starter toolkits.',
    ],
    outcomes: [
      'Higher confidence and job-readiness among participating youth cohorts.',
      'Practical digital and technical skills applied in local enterprises.',
      'Active youth mentors guiding younger students in partner schools.',
    ],
    sampleReach: '1,650+ Sample Trainees',
  },
];

export const FEATURED_STORY: NewsArticle = {
  id: 'featured-hub-story',
  slug: 'community-led-learning-hub-concept-story',
  category: 'Education',
  date: 'Sample Date · May 2026',
  readTime: '4 min read',
  title: 'Inside a Community-Led Learning Hub: How Local Mentors Shape Lasting Opportunity',
  excerpt:
    'Illustrative Demo Feature: Exploring how shared reading spaces, teacher collaboration, and neighborhood stewardship combine to create welcoming environments for young learners.',
  image: IMAGES.education,
  imageAlt: 'Teacher supporting students in a bright community classroom',
  featured: true,
  body: [
    'DEMO NOTICE: This feature article is illustrative demonstration content created by SUFIAN TECHNOLOGY for portfolio presentation. It does not describe a real organization, beneficiary, or verified field deployment.',
    'In this concept scenario, a neighborhood primary school partnered with volunteer educators and parent committees to transform an underused storage room into a bright, sunlit reading and mentorship hub.',
    'Rather than relying on one-time donations, the illustrative model prioritizes local ownership: neighborhood carpenters crafted durable reading benches, local teachers curated age-appropriate bilingual storybooks, and older youth volunteers hosted afternoon literacy circles.',
    'By anchoring the hub within the daily rhythm of the community, students gain a quiet, encouraging space to practice reading while parents stay closely connected with educators throughout the school term.',
  ],
};

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 'news-1',
    slug: 'ngo-launches-new-community-program',
    category: 'Community',
    date: 'April 15, 2026 (Demo)',
    readTime: '3 min read',
    title: 'NGO Launches New Community Program for Neighborhood Resilience',
    excerpt:
      'Sample update highlighting collaborative neighborhood gardens, shared civic spaces, and local volunteer coordination.',
    image: IMAGES.community,
    imageAlt: 'Volunteers and neighbors tending raised garden beds at a community hub',
    body: [
      'DEMO NOTICE: This article is sample demonstration content representing how an NGO news portal presents program announcements.',
      'Working alongside neighborhood committees, the illustrative Community Resilience Initiative brings volunteers and local residents together to revitalize shared community centers and establish cooperative kitchen gardens.',
      'Participants focus on practical, locally maintained projects—including rainwater collection barrels, shaded outdoor seating, and seasonal seedling exchanges—designed to strengthen neighborhood self-reliance.',
    ],
  },
  {
    id: 'news-2',
    slug: 'annual-charity-walk-better-tomorrow',
    category: 'Events',
    date: 'March 28, 2026 (Demo)',
    readTime: '3 min read',
    title: 'Annual Charity Walk for a Better Tomorrow Brings Supporters Together',
    excerpt:
      'Illustrative event recap showcasing community solidarity, youth tree-planting drives, and neighborhood wellness.',
    image: IMAGES.environment,
    imageAlt: 'Community members planting saplings together in warm morning sunlight',
    body: [
      'DEMO NOTICE: This event recap is illustrative demonstration content and does not depict an actual public event.',
      'In this concept showcase, families, students, and local partner teams gather for a morning community walk followed by a neighborhood sapling-planting workshop.',
      'Combining community engagement with hands-on environmental stewardship allows supporters to experience firsthand how small, collective actions contribute to greener, healthier neighborhoods.',
    ],
  },
  {
    id: 'news-3',
    slug: 'education-for-all-our-priority',
    category: 'Education',
    date: 'March 20, 2026 (Demo)',
    readTime: '4 min read',
    title: 'Education for All: Expanding Classroom Materials and Teacher Support',
    excerpt:
      'Sample editorial exploring how well-resourced classrooms and teacher workshops improve everyday learning experiences.',
    image: IMAGES.education,
    imageAlt: 'Students reading textbooks alongside an attentive teacher in a sunlit classroom',
    body: [
      'DEMO NOTICE: This editorial piece is illustrative demonstration material for the Hope for Tomorrow NGO concept website.',
      'Quality education depends as much on supported educators as it does on physical textbooks. In this concept framework, quarterly peer-learning workshops allow teachers to share practical literacy strategies and classroom management tools.',
      'Paired with reliable classroom supplies and bright, well-ventilated learning spaces, these collaborative practices help students stay engaged and curious throughout the academic year.',
    ],
  },
  {
    id: 'news-4',
    slug: 'rural-mobile-wellness-outreach-concept',
    category: 'Healthcare',
    date: 'March 08, 2026 (Demo)',
    readTime: '3 min read',
    title: 'Preventive Health Outreach Brings Routine Screenings Closer to Families',
    excerpt:
      'Illustrative healthcare update detailing community nurse checkups, nutrition guidance, and maternal wellness support.',
    image: IMAGES.healthcare,
    imageAlt: 'Community nurse checking a young child with a stethoscope in a bright clinic',
    body: [
      'DEMO NOTICE: This article is sample demonstration content for portfolio display.',
      'Bringing routine wellness screenings directly into neighborhood clinics reduces travel barriers for parents with young children. In this illustrative model, trained community nurses host monthly preventive care days focused on child growth monitoring and family health literacy.',
    ],
  },
  {
    id: 'news-5',
    slug: 'youth-digital-skills-cohort-showcase',
    category: 'Community',
    date: 'February 19, 2026 (Demo)',
    readTime: '4 min read',
    title: 'Youth Digital Skills Workshop Equips Young Adults for Modern Careers',
    excerpt:
      'Sample story following a cohort of young trainees learning practical computing, teamwork, and technical problem solving.',
    image: IMAGES.youth,
    imageAlt: 'Young adults collaborating around laptops in a community training center',
    body: [
      'DEMO NOTICE: This article is illustrative demonstration material and not a report of a real training cohort.',
      'Access to hands-on digital tools opens doors to remote work, small business bookkeeping, and technical trades. Inside this sample workshop model, trainees collaborate in peer teams to complete practical community-oriented projects.',
    ],
  },
];

export const LEADERSHIP_PLACEHOLDERS: LeadershipPlaceholder[] = [
  {
    id: 'lead-1',
    initials: 'ED',
    placeholderName: 'Placeholder Profile — Executive Director',
    role: 'Executive Leadership (Illustrative Role)',
    department: 'Strategy & Partnerships',
    bio: 'Illustrative placeholder representing overall organizational stewardship, governance transparency, and international partner coordination.',
  },
  {
    id: 'lead-2',
    initials: 'PD',
    placeholderName: 'Placeholder Profile — Programs Director',
    role: 'Community Programs Lead (Illustrative Role)',
    department: 'Education & Health Delivery',
    bio: 'Illustrative placeholder representing field program design, local educator partnerships, and community-led monitoring practices.',
  },
  {
    id: 'lead-3',
    initials: 'EC',
    placeholderName: 'Placeholder Profile — Sustainability Lead',
    role: 'Environmental & Youth Lead (Illustrative Role)',
    department: 'Conservation & Youth',
    bio: 'Illustrative placeholder representing reforestation initiatives, climate resilience planning, and youth vocational training cohorts.',
  },
  {
    id: 'lead-4',
    initials: 'FC',
    placeholderName: 'Placeholder Profile — Operations & Finance',
    role: 'Stewardship & Compliance (Illustrative Role)',
    department: 'Accountability & Operations',
    bio: 'Illustrative placeholder representing transparent donor stewardship, annual impact reporting, and ethical operational standards.',
  },
];

export const IMPACT_YEARLY_DEMO = [
  { year: '2022', reached: 3400, label: '3,400' },
  { year: '2023', reached: 5800, label: '5,800' },
  { year: '2024', reached: 8900, label: '8,900' },
  { year: '2025', reached: 11200, label: '11,200' },
  { year: '2026', reached: 12500, label: '12,500+' },
];

export const IMPACT_ALLOCATION_DEMO = [
  { sector: 'Quality Education', percent: 34, color: '#155CA6' },
  { sector: 'Community Development', percent: 24, color: '#0B2A4A' },
  { sector: 'Better Healthcare', percent: 18, color: '#1E73BE' },
  { sector: 'Environmental Conservation', percent: 14, color: '#15803D' },
  { sector: 'Youth Empowerment', percent: 10, color: '#E5B411' },
];
