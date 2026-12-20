import type { ConsultingService, BlogPost, ToolkitResource } from '../types';

export const PERSONAL_INFO = {
  name: 'Prakhar Rajput',
  brandName: 'germanywithprakhar',
  brandHandle: '@germanywithprakhar',
  title: 'BSc Computer Science Student at University of Bremen',
  university: 'University of Bremen',
  degree: 'BSc Computer Science',
  location: 'Bremen, Germany',
  languages: [
    { lang: 'English', level: 'Fluent / Academic (C2)', badge: 'Primary Mentoring Medium' },
    { lang: 'German (Deutsch)', level: 'German up to C1 level (Fluent)', badge: 'University & Bureaucracy' },
    { lang: 'Hindi', level: 'Native', badge: 'Mother Tongue' }
  ],
  stats: [
    { label: 'Mentorship Focus', value: '1-on-1 Strategy' },
    { label: 'Guidance Approach', value: 'Direct Peer Guidance' },
    { label: 'YouTube Community', value: '1.6K+' },
    { label: 'Current Residence', value: 'Bremen, DE' }
  ],
  socials: {
    youtube: 'https://www.youtube.com/@prakhar.rajput',
    personalInstagram: 'https://www.instagram.com/whoisprakharrr/',
    brandInstagram: 'https://www.instagram.com/germanywithprakhar/',
    linkedin: 'https://www.linkedin.com/in/prakhar-rajput-a184681b5/',
    telegram: 'https://t.me/+29XqTd_d_E8yNGZl',
    topmate: 'https://topmate.io/prakhar_rajput/'
  }
};

export const CONSULTING_SERVICES: ConsultingService[] = [
  {
    id: 'tier-1',
    title: '1-on-1 Call',
    duration: '25 mins',
    price: '€15',
    popular: true,
    tag: 'POPULAR',
    description: 'Direct, focused answers to your most pressing questions regarding university shortlisting and APS.',
    deliverables: [
      'Focused answers on university shortlisting',
      'APS certificate preparation & process tips',
      'Direct clarity on deadlines and prerequisite eligibility',
      'Follow-up resource links'
    ],
    topmateSlug: 'prakhar_rajput'
  },
  {
    id: 'tier-2',
    title: '1-on-1 Call',
    duration: '45 mins',
    price: '€20',
    description: 'Comprehensive roadmapping session covering university tier lists, step-by-step visa checklists, and document review.',
    deliverables: [
      'Personalized university tier list (Ambitious, Target, Safe)',
      'Step-by-step German visa & APS checklists',
      'Document and CV alignment review',
      'Bavarian formula GPA & ECTS requirement mapping'
    ],
    topmateSlug: 'prakhar_rajput'
  },
  {
    id: 'tier-3',
    title: 'Q&A Session / Seminar',
    duration: '1 hour',
    price: '€10',
    limit: 'Max 50 Participants',
    tag: 'Group Seminar',
    description: 'Join a group seminar covering the realities of moving to Germany, living costs, and an open Q&A session at the end.',
    deliverables: [
      'Realities of relocating and living in Germany',
      'Detailed living cost breakdown & monthly student budgeting',
      'Housing, health insurance, and part-time jobs overview',
      'Open interactive Q&A session at the end'
    ],
    topmateSlug: 'prakhar_rajput'
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'bremen-5-things',
    title: '5 Things I Wish I Knew Before Moving to Bremen',
    excerpt: 'From navigating the Semesterticket across Lower Saxony to surviving the winter weather and landing your first Werkstudent job without German fluency.',
    category: 'Student Life',
    readTime: '6 min read',
    date: 'February 2026',
    coverImage: 'https://images.unsplash.com/photo-1517760444937-f6397edcbbcd?w=800&auto=format&fit=crop&q=80',
    content: [
      'Moving to Bremen as an international Computer Science student was one of the best decisions of my life, but the initial months came with plenty of cultural shocks and administrative surprises.',
      '1. The Semesterticket is a Superpower: In Bremen, your semester contribution covers unlimited regional transit across all of Bremen, Lower Saxony, and even regional trains to Hamburg. You can travel easily on weekends without buying expensive train tickets.',
      '2. German Health Insurance Starts on Day 1: You cannot matriculate without automated digital proof from TK or Barmer directly transmitted to Uni Bremen. Never leave this to the last week before your visa appointment.',
      '3. The "Werkstudent" Market in Bremen: While Berlin and Munich get all the hype, Bremen has massive tech and aerospace hubs (Airbus, OHB, Mercedes-Benz, and numerous software consultancies). German proficiency opens these doors tenfold.',
      '4. Housing (WG-Gesucht) is a Full-Time Job: You should start sending personalized messages in German at least 2 to 3 months before your flight. Never send copy-pasted messages—mention specific details from the roommate profile.',
      '5. Weather & Vitamin D: Bremen winters are grey and rainy. Invest in a solid windproof waterproof jacket (North Face, Jack Wolfskin) and keep a consistent gym and study routine.'
    ]
  },
  {
    id: 'german-visa-interview',
    title: 'Acing the German Student Visa Interview',
    excerpt: 'A comprehensive walkthrough of the most scrutinized questions at VFS / German Consulates, how to explain your study motives, and proof of finances.',
    category: 'Visa & Bureaucracy',
    readTime: '8 min read',
    date: 'January 2026',
    coverImage: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&auto=format&fit=crop&q=80',
    content: [
      'The German National Student Visa (Type D) interview is not an interrogation, but a test of academic intent and financial stability. Consular officers are looking for authenticity, not memorized scripts.',
      'Key Question 1: "Why Germany over USA, UK, or Canada?" - Focus on the public research funding, curriculum alignment with your Bachelor thesis, tuition-free education model, and Germany’s Industrie 4.0 ecosystem.',
      'Key Question 2: "Why this specific University and Program?" - You must cite specific professors, laboratories, and specialized modules. For example, at Uni Bremen, mentioning the Cognitive Systems lab or robotics research proves you actually reviewed the Prüfungsordnung (curriculum regulation).',
      'Key Question 3: "How will you finance your studies?" - Have your Blocked Account confirmation document (Sperrkonto) readily visible in your folder along with health insurance certificate and scholarship letters if applicable.',
      'Pro Tip: Keep two identical sets of unstapled photocopies organized in clear sheet protectors in the exact sequence specified by the consulate checklist.'
    ]
  },
  {
    id: 'tech-portfolio-student',
    title: 'How to Build a Tech Portfolio as an International Student',
    excerpt: 'How I built computer vision and Python projects that caught German recruiters’ eyes and helped secure high-paying student developer positions.',
    category: 'Tech & Career',
    readTime: '7 min read',
    date: 'December 2025',
    coverImage: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=80',
    content: [
      'In Germany, academic grades matter, but for Werkstudent (working student) and HiWi (research assistant) roles in Computer Science, your GitHub speaks louder than your transcript.',
      '1. Build Domain-Relevant Projects: Generic todo apps and weather widgets get skipped immediately. German engineering firms love automation, sensor data processing, computer vision (OpenCV / PyTorch), and embedded software integrations.',
      '2. Document Everything in English (with German summaries): Write professional README files with architecture diagrams, setup instructions using Docker, and animated GIFs showcasing the working prototype.',
      '3. Deploy Live Demos: Host your web APIs or demos on cloud services. A recruiter should be able to click one link in your CV and test your model in seconds without cloning the repository.',
      '4. Mention German Language Level on Your Tech CV: Even if the code is in English, being able to chat in German during team standups makes you 5x more hireable than an English-only applicant.'
    ]
  }
];

export const TOOLKIT_RESOURCES: ToolkitResource[] = [
  {
    id: 'expatrio',
    name: 'Expatrio Value Package',
    category: 'Finance & Banking',
    description: 'The all-in-one bundle: Government-approved Blocked Account + TK Public Health Insurance + Free German Bank Account (Aion/Revolut).',
    benefit: 'Official German Federal Foreign Office accepted. Up to €139 cashback on arrival with code prakharr2.',
    discountCode: 'prakharr2',
    badge: 'Sole Recommended Sperrkonto',
    affiliateUrl: 'https://www.expatrio.com?f=prakharr2',
    iconName: 'Building2'
  },
  {
    id: 'tk-insurance',
    name: 'Techniker Krankenkasse (TK)',
    category: 'Health Insurance',
    description: 'Voted best public health insurance in Germany for university students with full English app support, vaccine coverage, and dental benefits.',
    benefit: 'Automated direct reporting (M10 certificate) to German universities for matriculation.',
    badge: 'Student Standard',
    affiliateUrl: 'https://tk.de/studenten-service',
    iconName: 'ShieldCheck'
  },
  {
    id: 'wg-gesucht',
    name: 'WG-Gesucht & ImmoScout24',
    category: 'Housing',
    description: 'The #1 platform for finding student flatshares (Wohngemeinschaft) and private student apartments across Germany.',
    benefit: 'Includes my custom German inquiry templates that boast a 45% reply rate.',
    badge: 'Essential',
    affiliateUrl: 'https://www.wg-gesucht.de',
    iconName: 'Home'
  },
  {
    id: 'anki-german',
    name: 'Anki C1 German Vocabulary Deck',
    category: 'Language & Academics',
    description: 'Spaced repetition flashcards containing 4,000+ high-yield German academic words for TestDaF, Goethe C1, and daily university life.',
    benefit: 'Free download created specifically for engineering & tech students.',
    badge: '100% Free',
    affiliateUrl: '#',
    iconName: 'GraduationCap'
  }
];

export const YOUTUBE_FEATURED = {
  title: 'Life in Germany & Tech: Student Reality at Uni Bremen',
  videoTitle: '3 years in Germany 🇩🇪 | REAL Experiences of an Indian Student in Germany',
  duration: '14:28',
  views: 'Student Experience',
  uploadDate: 'Featured Upload',
  youtubeUrl: 'https://www.youtube.com/@prakhar.rajput',
  embedId: 'G9Q_BV9O9Yw',
  thumbnail: 'https://i.ytimg.com/vi/G9Q_BV9O9Yw/maxresdefault.jpg',
  description: 'Unfiltered experiences living and studying in Germany: CS coursework at Uni Bremen, daily living expenses, German language journey, and finding student jobs.'
};

export const YOUTUBE_RECENT_VIDEOS = [
  {
    id: 'aQJvg2Kd4WU',
    youtubeId: 'aQJvg2Kd4WU',
    title: '🇩🇪 CHEAPEST Indian Store in Germany 🇩🇪 | Student Life | Cheap Desi Ration in Germany!',
    url: 'https://www.youtube.com/watch?v=aQJvg2Kd4WU',
    thumbnail: 'https://i.ytimg.com/vi/aQJvg2Kd4WU/maxresdefault.jpg',
    category: 'Living in Germany',
    duration: '09:50',
    viewCount: 15340,
    views: '15K views',
    publishDate: 'Aug 2024',
    description: 'Where to buy affordable Indian groceries, spices, and lentils in Germany as an international student. Cost comparison between German discounters and Asian/Desi supermarkets.'
  },
  {
    id: 'G9Q_BV9O9Yw',
    youtubeId: 'G9Q_BV9O9Yw',
    title: '3 years in Germany 🇩🇪 | REAL Experiences of an Indian Student in Germany',
    url: 'https://www.youtube.com/watch?v=G9Q_BV9O9Yw',
    thumbnail: 'https://i.ytimg.com/vi/G9Q_BV9O9Yw/maxresdefault.jpg',
    category: 'Student Life',
    duration: '14:28',
    viewCount: 12420,
    views: '12K views',
    publishDate: 'Oct 2024',
    description: 'Prakhar breaks down what 3 years of computer science studies at University of Bremen, Germany actually feels like: cultural adaptation, language hurdles, and campus culture.'
  },
  {
    id: 'eV1K0D4cSQA',
    youtubeId: 'eV1K0D4cSQA',
    title: 'Student Life in Germany 🇩🇪 : How to travel Europe on a Student Budget : Prague Edition 💸',
    url: 'https://www.youtube.com/watch?v=eV1K0D4cSQA',
    thumbnail: 'https://i.ytimg.com/vi/eV1K0D4cSQA/maxresdefault.jpg',
    category: 'Budgeting & Travel',
    duration: '11:05',
    viewCount: 9150,
    views: '9.1K views',
    publishDate: 'Nov 2024',
    description: 'Actionable financial hacks for Indian students in Germany: balancing your monthly blocked account budget with exploration and student travel.'
  },
  {
    id: 's666eBy_xqk',
    youtubeId: 's666eBy_xqk',
    title: 'Spain on a Student Budget Travel Vlog 🇪🇸 | Germany 🇩🇪 to Spain 🇪🇸 | Student Travel Vlog',
    url: 'https://www.youtube.com/watch?v=s666eBy_xqk',
    thumbnail: 'https://i.ytimg.com/vi/s666eBy_xqk/maxresdefault.jpg',
    category: 'Travel Vlog',
    duration: '12:15',
    viewCount: 8240,
    views: '8.2K views',
    publishDate: 'Sep 2024',
    description: 'Traveling across Europe while on a student visa in Germany: budget airline tips, cheap student hostels, and how to travel sustainably across Schengen countries.'
  },
  {
    id: 'y2sVNpkNjWE',
    youtubeId: 'y2sVNpkNjWE',
    title: 'Prague Solo Budget Travel Vlog : Most Beautiful City in Europe | Prakhar Rajput',
    url: 'https://www.youtube.com/watch?v=y2sVNpkNjWE',
    thumbnail: 'https://i.ytimg.com/vi/y2sVNpkNjWE/maxresdefault.jpg',
    category: 'Solo Travel',
    duration: '10:40',
    viewCount: 6780,
    views: '6.8K views',
    publishDate: 'Dec 2024',
    description: 'A weekend solo journey from Germany to Prague, Czech Republic. Highlights include student train transit discounts, food costs, and historic spots.'
  }
];

