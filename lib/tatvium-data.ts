export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  deliverables: string[];
  outcomeMetric: string;
  iconKey: 'code' | 'smartphone' | 'layers' | 'globe';
}

export type ProductCategory = 'all' | 'hospitality' | 'commerce' | 'fitness';

export interface ProductItem {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  category: Exclude<ProductCategory, 'all'>;
  categoryLabel: string;
  summary: string;
  description: string;
  highlights: string[];
  modules: {
    title: string;
    detail: string;
  }[];
  deploymentTime: string;
  idealFor: string;
  imageKey: 'restaurant' | 'ecommerce' | 'gym';
  whatsappInquiryLabel: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  iconKey: 'lightbulb' | 'code' | 'cog' | 'rocket';
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  outcome: string;
}

export const BRAND_INFO = {
  name: 'Tatvium',
  legalName: 'Tatvium Technologies',
  domain: 'tatvium.com',
  url: 'https://tatvium.com',
  tagline: 'The Core Element of Future Tech',
  email: 'hello@tatvium.com',
  phoneDisplay: '+91 93553 24174',
  phoneRaw: '9355324174',
  whatsappNumber: '919355324174',
  instagramHandle: '@tatvium.com',
  instagramUrl: 'https://instagram.com/tatvium.com',
  linkedinUrl: 'https://linkedin.com/company/tatvium',
  twitterUrl: 'https://x.com/tatvium',
  location: 'India · Serving Clients Globally',
} as const;

export const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/products', label: 'Products' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'software-development',
    number: '01',
    title: 'Software Development',
    shortDesc: 'Scalable, secure custom software engineered for long-term operational reliability.',
    fullDesc:
      'We architect and deliver enterprise web applications, internal operations platforms, cloud backends, and API ecosystems designed to streamline business workflows and eliminate manual bottlenecks.',
    deliverables: [
      'Custom Web Applications & SaaS Platforms',
      'Enterprise ERP, CRM & Inventory Systems',
      'REST & GraphQL Cloud API Architecture',
      'Legacy Modernization & Performance Audits',
    ],
    outcomeMetric: '99.9% production uptime across deployed systems',
    iconKey: 'code',
  },
  {
    id: 'mobile-app-creation',
    number: '02',
    title: 'Mobile App Creation',
    shortDesc: 'Native and cross-platform iOS & Android apps crafted for fluid daily engagement.',
    fullDesc:
      'From customer-facing booking applications to staff companion apps, we build responsive, low-latency mobile software with offline resilience, real-time notifications, and seamless store deployment.',
    deliverables: [
      'iOS & Android Native / Cross-Platform Apps',
      'Real-Time Order, Booking & Push Sync',
      'Biometric Auth & Secure Payment Gateways',
      'App Store & Google Play Release Management',
    ],
    outcomeMetric: 'Sub-2s cold launch times on mid-tier devices',
    iconKey: 'smartphone',
  },
  {
    id: 'custom-ui-ux-design',
    number: '03',
    title: 'Custom UI/UX Design',
    shortDesc: 'Refined digital interfaces and design systems that turn visitors into loyal clients.',
    fullDesc:
      'Every product begins with clarity. Our design practice pairs user research, information architecture, and luxury visual craft to deliver interfaces that feel effortless across desktop and mobile.',
    deliverables: [
      'Brand-Aligned Design Systems & Component Libraries',
      'Interactive Prototypes & User Journey Mapping',
      'Conversion-Focused Web & Mobile Redesigns',
      'WCAG AA Accessibility & Core Web Vitals UX',
    ],
    outcomeMetric: '+42% average improvement in user task completion',
    iconKey: 'layers',
  },
  {
    id: 'business-solutions',
    number: '04',
    title: 'Complete Business Solutions',
    shortDesc: 'End-to-end digital infrastructure uniting web presence, automation, and growth.',
    fullDesc:
      'For ambitious founders and growing enterprises, Tatvium acts as a unified technology partner—combining bespoke platforms, workflow automation, SEO-ready architecture, and dedicated post-launch support.',
    deliverables: [
      'End-to-End Digital Transformation Roadmaps',
      'WhatsApp, Payment & Third-Party Workflow Automation',
      'Technical SEO & Core Web Vitals Optimization',
      'Dedicated SLA Maintenance & Scaling Support',
    ],
    outcomeMetric: '3x faster go-to-market from scoping to production',
    iconKey: 'globe',
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'restaurant-management',
    slug: 'restaurant-management-system',
    name: 'Restaurant Management System',
    tagline: 'Complete Dining Operations with Table Booking & Live Order Tracking',
    category: 'hospitality',
    categoryLabel: 'Hospitality Suite',
    summary:
      'An all-in-one platform for fine dining restaurants, cafés, and multi-outlet chains featuring interactive table reservations, real-time kitchen order tracking, and unified billing.',
    description:
      'Orchestrate front-of-house hospitality and back-of-house precision from a single responsive workspace. Eliminate reservation clashes, speed up table turnover, and keep guests and kitchen teams synchronized in real time.',
    highlights: [
      'Interactive floor plan & online table booking with time-slot controls',
      'Live order tracking from table placement to kitchen prep and serving',
      'Digital menu management, GST-ready billing & split-check POS',
      'Daily revenue analytics, ingredient stock alerts & multi-branch oversight',
    ],
    modules: [
      {
        title: 'Smart Table Booking',
        detail: 'Visual floor-map reservation calendar with automated WhatsApp confirmation reminders.',
      },
      {
        title: 'Live Order & Kitchen Tracker',
        detail: 'Instant KOT routing to kitchen displays with prep timers and course status updates.',
      },
      {
        title: 'Unified Billing & Analytics',
        detail: 'Fast counter billing, table-side checkout, and peak-hour performance reports.',
      },
    ],
    deploymentTime: 'Ready to launch in 7–14 days',
    idealFor: 'Fine Dining, Multi-Outlet Restaurants, Cafés & Cloud Kitchens',
    imageKey: 'restaurant',
    whatsappInquiryLabel: 'Restaurant Management System',
  },
  {
    id: 'custom-ecommerce',
    slug: 'custom-ecommerce-store',
    name: 'Custom E-Commerce Store',
    tagline: 'Bespoke High-Converting Online Storefront Built for Brand Authority',
    category: 'commerce',
    categoryLabel: 'Retail & D2C',
    summary:
      'A fast, SEO-engineered custom e-commerce platform tailored to your brand aesthetic—complete with product variant catalogs, smooth checkout, order management, and customer accounts.',
    description:
      'Move beyond generic templates that slow down conversions. Our custom e-commerce architecture delivers near-instant page loads, luxury product presentation, automated inventory tracking, and integrated payment & shipping workflows.',
    highlights: [
      'Bespoke storefront design engineered for Core Web Vitals & SEO rankings',
      'Smart catalog with variants, collections, coupons & real-time stock control',
      'Frictionless checkout with UPI, cards, COD & automated invoice generation',
      'Customer order tracking portal & WhatsApp order status notifications',
    ],
    modules: [
      {
        title: 'Luxury Storefront & SEO Engine',
        detail: 'Server-rendered product pages with rich Schema.org markup for organic search traffic.',
      },
      {
        title: 'Inventory & Fulfillment Hub',
        detail: 'Centralized SKU management, low-stock alerts, and shipping label integration.',
      },
      {
        title: 'Checkout & Retention Suite',
        detail: 'One-page mobile checkout, abandoned cart follow-ups, and customer loyalty history.',
      },
    ],
    deploymentTime: 'Custom launch in 2–3 weeks',
    idealFor: 'D2C Brands, Boutiques, Luxury Retail & Wholesale Distributors',
    imageKey: 'ecommerce',
    whatsappInquiryLabel: 'Custom E-Commerce Store',
  },
  {
    id: 'gym-management',
    slug: 'gym-management-software',
    name: 'Gym Management Software',
    tagline: 'Personalized Workout Plans, Attendance Tracking & Member Lifecycle',
    category: 'fitness',
    categoryLabel: 'Fitness & Wellness',
    summary:
      'Purpose-built software for gyms, personal training studios, and fitness clubs—combining personalized workout plans, seamless member attendance tracking, and automated membership renewals.',
    description:
      'Deliver a disciplined, high-retention member experience while automating front-desk administration. Empower trainers to assign tailored routines, monitor daily check-ins effortlessly, and never miss a renewal cycle.',
    highlights: [
      'Personalized workout plans & progress logs tailored to each member goal',
      'Instant QR / biometric attendance tracking for members and trainers',
      'Automated membership renewal reminders & fee collection tracking',
      'Trainer scheduling, batch capacity management & branch performance dashboards',
    ],
    modules: [
      {
        title: 'Personalized Workout Builder',
        detail: 'Structured weekly routines, set/rep targets, and member milestone tracking.',
      },
      {
        title: 'Attendance & Access Control',
        detail: 'Fast daily check-in logs, peak-hour occupancy view, and inactive member alerts.',
      },
      {
        title: 'Billing & Renewal Automation',
        detail: 'Subscription tiers, automated WhatsApp expiry alerts, and digital receipts.',
      },
    ],
    deploymentTime: 'Ready to launch in 7–10 days',
    idealFor: 'Fitness Clubs, Boutique Studios, CrossFit Boxes & Wellness Centers',
    imageKey: 'gym',
    whatsappInquiryLabel: 'Gym Management Software',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Understand Your Vision',
    description:
      'Deep discovery into your business model, user journeys, and operational goals before a single line of code is written.',
    iconKey: 'lightbulb',
  },
  {
    number: '02',
    title: 'Plan & Design the Solution',
    description:
      'System architecture, wireframes, and high-fidelity UI/UX prototypes crafted for clarity, speed, and brand trust.',
    iconKey: 'code',
  },
  {
    number: '03',
    title: 'Develop & Implement',
    description:
      'Clean, modular full-stack engineering with automated testing, SEO optimization, and transparent milestone demos.',
    iconKey: 'cog',
  },
  {
    number: '04',
    title: 'Launch & Grow Together',
    description:
      'Zero-downtime deployment, team onboarding, Core Web Vitals tuning, and continuous post-launch support.',
    iconKey: 'rocket',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'aman-sharma',
    quote:
      'Tatvium delivered well beyond our expectations. Replacing our fragmented tools with their unified software cut daily operational coordination time in half while giving our brand a truly executive digital presence.',
    author: 'Aman Sharma',
    role: 'Founder',
    company: 'NextGen Hospitality Group',
    outcome: '52% faster table turnover & zero double bookings',
  },
  {
    id: 'ritika-mehra',
    quote:
      'Moving from a slow template store to Tatvium’s custom e-commerce architecture transformed our mobile checkout experience. Pages load instantaneously and our organic search traffic grew steadily within weeks of launch.',
    author: 'Ritika Mehra',
    role: 'Creative Director',
    company: 'Aurelia Home & Living',
    outcome: '+68% mobile conversion rate in 90 days',
  },
  {
    id: 'vikram-rathore',
    quote:
      'Our trainers love assigning personalized workout plans right inside Tatvium’s gym platform, and automated attendance tracking with renewal reminders recovered missed renewals in the very first month.',
    author: 'Vikram Rathore',
    role: 'Managing Partner',
    company: 'IronCraft Fitness Studios',
    outcome: '94% on-time member renewal rate across 3 branches',
  },
];

export const COMPANY_METRICS = [
  { value: '100+', label: 'Projects Delivered' },
  { value: '30+', label: 'Long-Term Clients' },
  { value: '99.9%', label: 'Production Uptime' },
] as const;

export const INQUIRY_INTEREST_OPTIONS = [
  'Software Development',
  'Mobile App Creation',
  'Custom UI/UX Design',
  'Complete Business Solutions',
  'Restaurant Management System',
  'Custom E-Commerce Store',
  'Gym Management Software',
  'General Consultation',
] as const;
