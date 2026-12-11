export interface FaqItem {
  question: string;
  answer: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  number: string;
  title: string;
  seoAnchorLabel: string;
  shortDesc: string;
  fullDesc: string;
  heroTagline: string;
  architectureHighlights: {
    title: string;
    detail: string;
  }[];
  deliverables: string[];
  outcomeMetric: string;
  timelineEstimate: string;
  iconKey: 'code' | 'smartphone' | 'layers' | 'globe';
  conciergeFeatures: string[];
  faqs: FaqItem[];
}

export type ProductCategory = 'all' | 'hospitality' | 'commerce' | 'fitness';

export interface ProductItem {
  id: string;
  slug: string;
  name: string;
  seoAnchorLabel: string;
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
  benefits: {
    metric: string;
    label: string;
  }[];
  deploymentTime: string;
  idealFor: string;
  imageKey: 'restaurant' | 'ecommerce' | 'gym';
  whatsappInquiryLabel: string;
  conciergeFeatures: string[];
  faqs: FaqItem[];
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
  city: string;
  outcome: string;
  solutionLabel: string;
  solutionHref: string;
}

export interface LeadershipMember {
  name: string;
  role: string;
  specialty: string;
  bio: string;
}

export interface CaseStudyArticle {
  slug: string;
  type: 'Case Study' | 'Engineering Guide';
  category: string;
  title: string;
  excerpt: string;
  metaDescription: string;
  publishedAt: string;
  readTime: string;
  authorName: string;
  authorRole: string;
  clientIndustry: string;
  impactMetric: string;
  impactLabel: string;
  relatedHref: string;
  relatedLabel: string;
  imageKey: 'restaurant' | 'ecommerce' | 'gym' | 'architecture';
  highlights: string[];
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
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
  founderName: 'Dharmander Singh',
  founderRole: 'Founder & Lead Software Architect',
  foundingDate: '2023',
  streetAddress: 'Sector 62, Institutional Area',
  city: 'Noida',
  region: 'Uttar Pradesh',
  postalCode: '201301',
  countryCode: 'IN',
  countryName: 'India',
  location: 'Noida, Uttar Pradesh, India · Serving Clients Globally',
} as const;

export const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services', hasDropdown: 'services' as const },
  { href: '/products', label: 'Products', hasDropdown: 'products' as const },
  { href: '/insights', label: 'Case Studies' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'software-development',
    slug: 'software-development',
    number: '01',
    title: 'Software Development',
    seoAnchorLabel: 'Custom Software Development Services',
    shortDesc: 'Scalable, secure custom software engineered for long-term operational reliability.',
    heroTagline: 'Bespoke Web Platforms, Internal Operations Tools & Scalable Cloud Systems',
    fullDesc:
      'We architect and deliver enterprise web applications, internal operations platforms, cloud backends, and API ecosystems designed to streamline business workflows and eliminate manual bottlenecks.',
    architectureHighlights: [
      {
        title: 'Clean Modular Architecture',
        detail: 'Built in modern TypeScript and server-rendered frameworks so features stay fast and maintainable as your business scales.',
      },
      {
        title: 'Core Web Vitals & Technical SEO',
        detail: 'Engineered from line one for sub-second transitions, zero layout shift, and clean semantic markup.',
      },
      {
        title: 'Full Source-Code Ownership',
        detail: 'Zero vendor lock-in. Your business owns the repository, cloud infrastructure, and intellectual property outright.',
      },
    ],
    deliverables: [
      'Custom Web Applications & SaaS Platforms',
      'Enterprise ERP, CRM & Inventory Systems',
      'REST & GraphQL Cloud API Architecture',
      'Legacy Modernization & Performance Audits',
    ],
    outcomeMetric: '99.9% production uptime across deployed systems',
    timelineEstimate: '3–8 weeks depending on scope',
    iconKey: 'code',
    conciergeFeatures: [
      'Custom Business Web Portal',
      'CRM / ERP Workflow Automation',
      'Role-Based Admin Dashboard',
      'Third-Party API & Payment Sync',
      'Cloud Migration & Speed Audit',
    ],
    faqs: [
      {
        question: 'What types of custom software does Tatvium build?',
        answer:
          'We build customer-facing web applications, SaaS platforms, internal ERP/CRM dashboards, booking engines, and custom API integrations tailored strictly to how your team operates.',
      },
      {
        question: 'Will we own the full source code once the project launches?',
        answer:
          'Yes. Upon project completion, your organization receives 100% ownership of the source code, database schema, and deployment documentation with zero recurring licensing lock-in.',
      },
      {
        question: 'Can you integrate new software with our existing billing or WhatsApp workflows?',
        answer:
          'Absolutely. We routinely connect custom software with payment gateways, GST accounting tools, WhatsApp notifications, email automation, and third-party logistics APIs.',
      },
      {
        question: 'How do you keep custom web software fast and SEO-ready?',
        answer:
          'We use server-side rendering, optimized media pipelines, strict bundle budgets, and structured Schema.org data so both search engines and mobile visitors experience near-instant loading.',
      },
    ],
  },
  {
    id: 'mobile-app-creation',
    slug: 'mobile-app-creation',
    number: '02',
    title: 'Mobile App Creation',
    seoAnchorLabel: 'iOS & Android Mobile App Creation',
    shortDesc: 'Native and cross-platform iOS & Android apps crafted for fluid daily engagement.',
    heroTagline: 'Fluid iOS & Android Applications Designed for High Retention and Reliability',
    fullDesc:
      'From customer-facing booking applications to staff companion apps, we build responsive, low-latency mobile software with offline resilience, real-time notifications, and seamless store deployment.',
    architectureHighlights: [
      {
        title: 'Unified iOS & Android Delivery',
        detail: 'Single disciplined engineering velocity delivering native-grade touch responsiveness across both Apple and Android devices.',
      },
      {
        title: 'Real-Time Sync & Push Alerts',
        detail: 'Instant order tracking, booking reminders, and member updates synchronized reliably with your central cloud dashboard.',
      },
      {
        title: 'Store Approval & Lifecycle Care',
        detail: 'Complete guidance through Apple App Store and Google Play compliance, releases, and OS compatibility updates.',
      },
    ],
    deliverables: [
      'iOS & Android Native / Cross-Platform Apps',
      'Real-Time Order, Booking & Push Sync',
      'Biometric Auth & Secure Payment Gateways',
      'App Store & Google Play Release Management',
    ],
    outcomeMetric: 'Sub-2s cold launch times on mid-tier devices',
    timelineEstimate: '4–8 weeks to store submission',
    iconKey: 'smartphone',
    conciergeFeatures: [
      'iOS & Android Customer App',
      'Staff / Delivery Companion App',
      'Real-Time Push Notifications',
      'In-App Payments & Subscriptions',
      'Offline-First Sync Support',
    ],
    faqs: [
      {
        question: 'Do you build apps for both iOS and Android at the same time?',
        answer:
          'Yes. We architect unified cross-platform apps that feel native on both iOS and Android, cutting launch time and long-term maintenance costs while keeping 60fps fluidity.',
      },
      {
        question: 'Does Tatvium handle Apple App Store and Google Play publishing?',
        answer:
          'Yes. We prepare store assets, privacy compliance declarations, and test builds, guiding your app cleanly through both Apple and Google review processes under your own developer accounts.',
      },
      {
        question: 'Can my mobile app connect to an existing website or admin panel?',
        answer:
          'Yes. We design shared APIs so orders, user profiles, bookings, and inventory stay synchronized in real time across your web storefront, admin dashboard, and mobile apps.',
      },
      {
        question: 'How do updates work after the mobile app goes live?',
        answer:
          'We set up structured release pipelines and crash monitoring so new features, design refinements, and OS updates roll out smoothly without disrupting active users.',
      },
    ],
  },
  {
    id: 'custom-ui-ux-design',
    slug: 'custom-ui-ux-design',
    number: '03',
    title: 'Custom UI/UX Design',
    seoAnchorLabel: 'Custom UI/UX Design Services',
    shortDesc: 'Refined digital interfaces and design systems that turn visitors into loyal clients.',
    heroTagline: 'Editorial Luxury Interfaces, Interactive Prototypes & Scalable Design Systems',
    fullDesc:
      'Every product begins with clarity. Our design practice pairs user research, information architecture, and luxury visual craft to deliver interfaces that feel effortless across desktop and mobile.',
    architectureHighlights: [
      {
        title: 'Brand Authority & Trust First',
        detail: 'Bespoke typography, disciplined color hierarchy, and calm spacing that position your company above template competitors.',
      },
      {
        title: 'Conversion-Led User Flows',
        detail: 'Frictionless navigation and clear decision paths engineered to turn casual visitors into engaged buyers.',
      },
      {
        title: 'Developer-Ready Design Systems',
        detail: 'Tokenized component libraries, responsive breakpoints, and WCAG AA accessibility specs ready for exact implementation.',
      },
    ],
    deliverables: [
      'Brand-Aligned Design Systems & Component Libraries',
      'Interactive Prototypes & User Journey Mapping',
      'Conversion-Focused Web & Mobile Redesigns',
      'WCAG AA Accessibility & Core Web Vitals UX',
    ],
    outcomeMetric: '+42% average improvement in user task completion',
    timelineEstimate: '2–4 weeks from discovery to handoff',
    iconKey: 'layers',
    conciergeFeatures: [
      'Complete Website UI/UX Redesign',
      'Mobile App Interface & Prototype',
      'Reusable Brand Design System',
      'Checkout / Conversion UX Audit',
      'Interactive Clickable Prototype',
    ],
    faqs: [
      {
        question: 'Can we hire Tatvium for UI/UX design even if we have our own developers?',
        answer:
          'Yes. We deliver complete interactive prototypes, responsive layouts for desktop and mobile, and documented design tokens that any engineering team can implement smoothly.',
      },
      {
        question: 'How does custom UI/UX design improve business conversions?',
        answer:
          'By removing clutter, clarifying your value proposition above the fold, and simplifying mobile touch flows, visitors trust your brand faster and take action with less hesitation.',
      },
      {
        question: 'Can you redesign an existing website or app without breaking our brand identity?',
        answer:
          'Yes. We preserve the core recognition elements your customers already know—like your logo and brand palette—while elevating typography, responsiveness, and visual polish.',
      },
      {
        question: 'Do you design mobile-first layouts alongside desktop screens?',
        answer:
          'Every single screen is crafted across desktop, tablet, and smartphone viewports so mobile users get an equally refined, thumb-friendly experience.',
      },
    ],
  },
  {
    id: 'complete-business-solutions',
    slug: 'complete-business-solutions',
    number: '04',
    title: 'Complete Business Solutions',
    seoAnchorLabel: 'Complete Business Software Solutions',
    shortDesc: 'End-to-end digital infrastructure uniting web presence, automation, and growth.',
    heroTagline: 'Unified Digital Presence, Workflow Automation & SEO Growth Systems',
    fullDesc:
      'For ambitious founders and growing enterprises, Tatvium acts as a unified technology partner—combining bespoke platforms, workflow automation, SEO-ready architecture, and dedicated post-launch guidance.',
    architectureHighlights: [
      {
        title: 'Single Accountable Tech Partner',
        detail: 'Replace fragmented freelancers with one cohesive studio aligning brand web design, backend software, and SEO performance.',
      },
      {
        title: 'Smart Lead & WhatsApp Workflows',
        detail: 'Interactive customer touchpoints that capture intent naturally and route structured leads directly into your team’s hands.',
      },
      {
        title: 'Continuous Growth & Optimization',
        detail: 'Structured analytics, technical SEO upkeep, and iterative improvements that keep your digital edge sharp.',
      },
    ],
    deliverables: [
      'End-to-End Digital Transformation Roadmaps',
      'WhatsApp, Payment & Third-Party Workflow Automation',
      'Technical SEO & Core Web Vitals Optimization',
      'Dedicated SLA Maintenance & Scaling Guidance',
    ],
    outcomeMetric: '3x faster go-to-market from scoping to production',
    timelineEstimate: '2–6 weeks tailored rollout',
    iconKey: 'globe',
    conciergeFeatures: [
      'Premium Brand Website + SEO',
      'WhatsApp Lead & CRM Automation',
      'Payment & Billing Workflow Setup',
      'Google Business & Local SEO Setup',
      'Ongoing Dedicated Tech Partner',
    ],
    faqs: [
      {
        question: 'Who is Complete Business Solutions designed for?',
        answer:
          'It is tailored for founders, established local businesses, and multi-branch enterprises that want one reliable technology partner to handle their website, custom tools, automation, and SEO end to end.',
      },
      {
        question: 'We are not sure which software tools we need yet—can Tatvium guide us?',
        answer:
          'Yes. Every engagement begins with a focused discovery conversation where we map your daily operations and recommend only the highest-impact digital systems.',
      },
      {
        question: 'Does this include SEO optimization and Core Web Vitals tuning?',
        answer:
          'Yes. Every web presence we build includes semantic architecture, Schema.org structured data, dynamic sitemaps, fast asset delivery, and mobile speed tuning.',
      },
      {
        question: 'How fast can we launch an initial version for our business?',
        answer:
          'Most complete business rollouts go live with their core digital presence and automated lead flows within 2 to 4 weeks, followed by phased expansion.',
      },
    ],
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'restaurant-management',
    slug: 'restaurant-management-system',
    name: 'Restaurant Management System',
    seoAnchorLabel: 'Explore Restaurant Management System',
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
    benefits: [
      { metric: '0', label: 'Double-booked tables during peak hours' },
      { metric: '2x', label: 'Faster kitchen-to-table order visibility' },
      { metric: '7–14 Days', label: 'Branded deployment & staff onboarding' },
    ],
    deploymentTime: 'Ready to launch in 7–14 days',
    idealFor: 'Fine Dining, Multi-Outlet Restaurants, Cafés & Cloud Kitchens',
    imageKey: 'restaurant',
    whatsappInquiryLabel: 'Restaurant Management System',
    conciergeFeatures: [
      'Interactive Floor-Plan Table Booking',
      'Live Kitchen Order Tracking (KOT)',
      'QR Digital Menu & Table Ordering',
      'GST Billing & Split-Check POS',
      'Multi-Outlet Revenue Dashboard',
    ],
    faqs: [
      {
        question: 'Can guests book tables online directly from our restaurant website?',
        answer:
          'Yes. Guests can view available time slots, pick party size, and reserve tables seamlessly from mobile or desktop, with instant WhatsApp confirmation and host floor-plan sync.',
      },
      {
        question: 'How does live order tracking work between stewards and the kitchen?',
        answer:
          'As soon as an order is placed at a table or counter, it routes immediately to the kitchen display (KOT) with prep stages—Pending, Preparing, Ready, and Served—eliminating paper ticket delays.',
      },
      {
        question: 'Does the system support multiple restaurant branches or cloud kitchens?',
        answer:
          'Yes. You can manage menus, pricing, table layouts, staff permissions, and consolidated revenue reports across multiple locations from one central dashboard.',
      },
      {
        question: 'Can it be customized with our restaurant’s branding and GST invoice format?',
        answer:
          'Every deployment is configured with your logo, domain, custom menu categories, tax rules, and branded digital or thermal receipts.',
      },
    ],
  },
  {
    id: 'custom-ecommerce',
    slug: 'custom-ecommerce-store',
    name: 'Custom E-Commerce Store',
    seoAnchorLabel: 'Explore Custom E-Commerce Store',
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
    benefits: [
      { metric: '< 1.2s', label: 'Mobile product page load target' },
      { metric: '0%', label: 'Extra platform commission per sale' },
      { metric: '2–3 Weeks', label: 'Bespoke storefront launch window' },
    ],
    deploymentTime: 'Custom launch in 2–3 weeks',
    idealFor: 'D2C Brands, Boutiques, Luxury Retail & Wholesale Distributors',
    imageKey: 'ecommerce',
    whatsappInquiryLabel: 'Custom E-Commerce Store',
    conciergeFeatures: [
      'Bespoke Luxury Storefront UI',
      'Variants, Collections & Stock Control',
      'UPI, Card & COD Fast Checkout',
      'WhatsApp Order & Shipping Alerts',
      'SEO Product Schema & Analytics',
    ],
    faqs: [
      {
        question: 'Why choose Tatvium’s Custom E-Commerce Store over a generic template platform?',
        answer:
          'Unlike bloated templates that charge ongoing transaction commissions and look identical to competitors, Tatvium gives you a bespoke luxury storefront with faster Core Web Vitals, superior SEO structure, and zero per-order platform fees.',
      },
      {
        question: 'Which payment methods and shipping couriers are supported?',
        answer:
          'We integrate UPI, credit/debit cards, net banking, Cash on Delivery (COD), and major Indian and international payment gateways alongside automated courier tracking links.',
      },
      {
        question: 'Will our team be able to add products, prices, and discounts easily?',
        answer:
          'Yes. You get an intuitive admin panel to upload products, manage sizes/colors, launch seasonal coupon codes, track stock levels, and print GST invoices without writing any code.',
      },
      {
        question: 'How does the store help us rank higher on Google?',
        answer:
          'Every product and collection page ships with clean SEO URLs, automatic Product Schema.org JSON-LD markup, optimized images, and rapid mobile page speed.',
      },
    ],
  },
  {
    id: 'gym-management',
    slug: 'gym-management-software',
    name: 'Gym Management Software',
    seoAnchorLabel: 'Explore Gym Management Software',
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
    benefits: [
      { metric: '94%+', label: 'On-time membership renewal visibility' },
      { metric: '3 sec', label: 'Contactless QR member check-in' },
      { metric: '7–10 Days', label: 'Branded gym rollout & trainer setup' },
    ],
    deploymentTime: 'Ready to launch in 7–10 days',
    idealFor: 'Fitness Clubs, Boutique Studios, CrossFit Boxes & Wellness Centers',
    imageKey: 'gym',
    whatsappInquiryLabel: 'Gym Management Software',
    conciergeFeatures: [
      'Personalized Member Workout Plans',
      'QR / Biometric Attendance Tracking',
      'Automated WhatsApp Renewal Alerts',
      'Trainer & Batch Scheduling',
      'Membership Billing & Multi-Branch View',
    ],
    faqs: [
      {
        question: 'How do trainers create and share personalized workout plans?',
        answer:
          'Trainers can build custom weekly workout splits with exercises, sets, reps, and goal notes in seconds and assign them directly to individual members so progress stays visible on mobile.',
      },
      {
        question: 'How does member attendance tracking work at the front desk?',
        answer:
          'Members check in rapidly via QR scan, member ID, or connected biometric devices. The dashboard immediately highlights active status, upcoming expiries, and peak-hour floor attendance.',
      },
      {
        question: 'Can the software automatically remind members before their plan expires?',
        answer:
          'Yes. Automated renewal alerts flag expiring memberships and send timely WhatsApp reminders so your studio reduces churn and recovers renewals effortlessly.',
      },
      {
        question: 'Can we manage personal training packages alongside standard gym memberships?',
        answer:
          'Yes. You can configure monthly, quarterly, annual, and personal-training session packs with separate trainer assignments and payment tracking.',
      },
    ],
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
      'Zero-downtime deployment, team onboarding, Core Web Vitals tuning, and continuous post-launch partnership.',
    iconKey: 'rocket',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'aman-sharma',
    quote:
      'Tatvium replaced our disconnected reservation sheet and paper kitchen tickets with one unified Restaurant Management System. Weekend table clashes dropped to zero and our stewards coordinate twice as fast.',
    author: 'Aman Sharma',
    role: 'Founder',
    company: 'NextGen Hospitality Group',
    city: 'Delhi NCR, India',
    outcome: '52% faster table turnover & zero double bookings',
    solutionLabel: 'Restaurant Management System',
    solutionHref: '/products/restaurant-management-system',
  },
  {
    id: 'ritika-mehra',
    quote:
      'Moving from a slow template store to Tatvium’s custom e-commerce architecture transformed our mobile checkout experience. Product pages load in under a second and organic Google traffic grew steadily after launch.',
    author: 'Ritika Mehra',
    role: 'Creative Director',
    company: 'Aurelia Home & Living',
    city: 'Mumbai, India',
    outcome: '+68% mobile conversion rate in 90 days',
    solutionLabel: 'Custom E-Commerce Store',
    solutionHref: '/products/custom-ecommerce-store',
  },
  {
    id: 'vikram-rathore',
    quote:
      'Our trainers assign personalized workout plans directly inside Tatvium’s Gym Management Software, and QR attendance tracking paired with automated WhatsApp reminders recovered missed renewals in month one.',
    author: 'Vikram Rathore',
    role: 'Managing Partner',
    company: 'IronCraft Fitness Studios',
    city: 'Gurugram, India',
    outcome: '94% on-time member renewal rate across 3 branches',
    solutionLabel: 'Gym Management Software',
    solutionHref: '/products/gym-management-software',
  },
  {
    id: 'karan-verma',
    quote:
      'Working directly with Tatvium’s lead architects saved months of back-and-forth. They built our multi-branch operations portal with clean TypeScript code we fully own and Core Web Vitals in the green.',
    author: 'Karan Verma',
    role: 'Operations Director',
    company: 'Verma Logistics & Supply',
    city: 'Noida, India',
    outcome: '11 hours saved weekly per branch manager',
    solutionLabel: 'Custom Software Development Services',
    solutionHref: '/services/software-development',
  },
];

export const STUDIO_LEADERSHIP: LeadershipMember[] = [
  {
    name: 'Dharmander Singh',
    role: 'Founder & Lead Software Architect',
    specialty: 'Full-Stack Architecture, Next.js Performance & Business Automation',
    bio: 'Leads technical architecture, Core Web Vitals optimization, and direct client strategy from Tatvium’s Noida studio—ensuring every platform ships with clean, maintainable code ownership.',
  },
  {
    name: 'Aarav Kulkarni',
    role: 'Principal UI/UX & Design Systems Lead',
    specialty: 'Luxury Brand Interfaces, Mobile Conversion UX & WCAG Accessibility',
    bio: 'Crafts Tatvium’s bespoke typography, interaction choreography, and responsive design systems for hospitality, D2C retail, and enterprise SaaS clients.',
  },
  {
    name: 'Neha Choudhary',
    role: 'Head of Product Delivery & Mobile Systems',
    specialty: 'iOS/Android Delivery, Cloud APIs & Multi-Branch Rollouts',
    bio: 'Oversees turnkey deployments across Tatvium’s Restaurant, Custom E-Commerce, and Gym Management suites along with staff onboarding and post-launch SLA care.',
  },
];

export const CASE_STUDIES: CaseStudyArticle[] = [
  {
    slug: 'restaurant-management-software-india',
    type: 'Case Study',
    category: 'Hospitality & Dining',
    title: 'Restaurant Management Software in India: Cutting Peak-Hour Table Clashes & KOT Delays',
    excerpt:
      'How a 3-outlet dining group in Delhi NCR unified floor-plan table booking, live kitchen order tracking (KOT), and GST billing in 12 days.',
    metaDescription:
      'Case study on deploying Restaurant Management Software in India with interactive table booking, live KOT tracking, and GST POS billing in 12 days.',
    publishedAt: '2026-02-18',
    readTime: '6 min read',
    authorName: 'Dharmander Singh',
    authorRole: 'Founder & Lead Software Architect',
    clientIndustry: 'Multi-Outlet Fine Dining · Delhi NCR',
    impactMetric: '52%',
    impactLabel: 'Faster weekend table turnover with zero double bookings',
    relatedHref: '/products/restaurant-management-system',
    relatedLabel: 'Explore Restaurant Management System',
    imageKey: 'restaurant',
    highlights: [
      'Replaced manual WhatsApp reservation spreadsheets with live floor-plan time-slot controls',
      'Synchronized steward handheld order entry directly to Kitchen Display System (KOT) prep timers',
      'Consolidated GST billing, split-check POS, and multi-outlet revenue dashboards under one login',
    ],
    sections: [
      {
        heading: 'The Operational Bottleneck During Weekend Dinner Rush',
        paragraphs: [
          'Fine dining restaurants across Noida, Delhi NCR, and Bengaluru rarely lose revenue from a lack of guests—they lose it during Friday and Saturday peak hours when reservation registers, phone calls, and kitchen paper tickets fall out of sync.',
          'Before partnering with Tatvium, the hospitality group managed table reservations on spreadsheets while stewards wrote manual order slips. Hosts routinely overbooked prime 8 PM slots, and kitchen stations had no real-time visibility into course pacing.',
        ],
      },
      {
        heading: 'Engineering a Unified Floor-Plan & Live KOT Architecture',
        paragraphs: [
          'Tatvium deployed a branded Restaurant Management System configured around the group’s exact seating zones, party-size rules, and GST tax slabs. Guests now reserve directly on mobile with instant WhatsApp confirmations tied to real-time table availability.',
          'Inside the dining room, stewards log dine-in or takeaway orders on tablets that route straight to kitchen prep screens with live status stages—Pending, Preparing, Ready, and Served—eliminating missed dishes and cutting average ticket time dramatically.',
        ],
      },
      {
        heading: 'Measured Business Results Within 30 Days',
        paragraphs: [
          'Within the first four weeks of rollout, double-booked tables dropped to zero across all three branches, table turnover sped up by 52%, and owners gained instant end-of-day visibility into top-margin dishes and branch-level revenue.',
        ],
      },
    ],
  },
  {
    slug: 'custom-ecommerce-vs-template-stores',
    type: 'Case Study',
    category: 'D2C & Retail Commerce',
    title: 'Custom E-Commerce Store vs Generic Templates: How Sub-Second Speed Lifts D2C Conversions',
    excerpt:
      'Why a Mumbai home-decor brand migrated off a heavy template store to Tatvium’s SEO-native custom storefront—lifting mobile conversions by 68%.',
    metaDescription:
      'Learn how switching from a heavy template store to a fast custom e-commerce architecture improved mobile Core Web Vitals and lifted D2C conversions by 68%.',
    publishedAt: '2026-03-04',
    readTime: '5 min read',
    authorName: 'Aarav Kulkarni',
    authorRole: 'Principal UI/UX & Design Systems Lead',
    clientIndustry: 'Luxury Home & Living D2C · Mumbai',
    impactMetric: '+68%',
    impactLabel: 'Lift in mobile checkout conversion rate within 90 days',
    relatedHref: '/products/custom-ecommerce-store',
    relatedLabel: 'Explore Custom E-Commerce Store',
    imageKey: 'ecommerce',
    highlights: [
      'Eliminated bloated third-party plugins that delayed mobile Largest Contentful Paint past 4.5s',
      'Built server-rendered product pages with automatic Product JSON-LD and clean SEO category URLs',
      'Integrated one-page UPI/card checkout and automated WhatsApp order tracking notifications',
    ],
    sections: [
      {
        heading: 'The Hidden Cost of Generic E-Commerce Templates',
        paragraphs: [
          'Growing Indian D2C brands often start on off-the-shelf templates, only to discover that stacking plugins for UPI checkout, WhatsApp alerts, reviews, and variant swatches drags mobile page loads over four seconds—causing high-intent Instagram ad traffic to bounce before the first product photo renders.',
          'Compounding the problem, recurring per-order platform commissions and rigid visual layouts made a luxury home-decor brand look indistinguishable from discount catalogs.',
        ],
      },
      {
        heading: 'Sub-Second Storefront Architecture & Frictionless UPI Checkout',
        paragraphs: [
          'Tatvium engineered a bespoke Custom E-Commerce Store using Next.js server rendering, AVIF/WebP image pipelines, and structured Schema.org product metadata. Mobile product pages consistently load under 1.2 seconds on 4G connections.',
          'Checkout was streamlined into a single thumb-friendly flow supporting UPI, cards, net banking, and COD—paired with automated WhatsApp dispatch updates that reduced "Where is my order?" support pings.',
        ],
      },
      {
        heading: 'Organic Search & Revenue Impact',
        paragraphs: [
          'Over 90 days post-launch, mobile checkout conversion climbed 68%, organic search impressions expanded across product category terms, and the brand retained 100% of its margin with zero extra platform transaction fees.',
        ],
      },
    ],
  },
  {
    slug: 'gym-management-software-retention-guide',
    type: 'Case Study',
    category: 'Fitness & Wellness',
    title: 'Gym Management Software Guide: Boosting Member Renewals with Workout Plans & QR Attendance',
    excerpt:
      'How a 3-branch fitness studio chain achieved a 94% on-time renewal rate using personalized workout plans, 3-second QR check-ins, and WhatsApp alerts.',
    metaDescription:
      'Discover how Indian gyms raise member retention to 94% using personalized workout plans, QR attendance tracking, and automated WhatsApp renewal reminders.',
    publishedAt: '2026-03-21',
    readTime: '5 min read',
    authorName: 'Neha Choudhary',
    authorRole: 'Head of Product Delivery & Mobile Systems',
    clientIndustry: 'Multi-Branch Fitness Studios · Gurugram',
    impactMetric: '94%',
    impactLabel: 'On-time membership renewal rate across three studio branches',
    relatedHref: '/products/gym-management-software',
    relatedLabel: 'Explore Gym Management Software',
    imageKey: 'gym',
    highlights: [
      'Replaced paper attendance registers with 3-second contactless QR front-desk check-ins',
      'Enabled trainers to assign structured weekly workout splits and body progress milestones',
      'Automated 7-day and 2-day WhatsApp membership expiry alerts to eliminate silent churn',
    ],
    sections: [
      {
        heading: 'Why Fitness Studios Lose Members Quietly in Month Two',
        paragraphs: [
          'Most gym churn is predictable: a member skips five consecutive days, feels disconnected from their training goal, and forgets when their quarterly plan expires. When attendance lives on clipboards and renewal dates sit in isolated spreadsheets, front-desk staff only notice churn after the member has already left.',
        ],
      },
      {
        heading: 'Connecting Attendance Signals to Personalized Training',
        paragraphs: [
          'Tatvium rolled out its branded Gym Management Software across three Gurugram branches in 9 days. Members scan in at reception in three seconds, automatically flagging inactive streaks for trainers to check in personally.',
          'Inside the workout builder, coaches assign tailored weekly splits, target sets and reps, and nutrition guidance so members experience genuine personal-training accountability from their phone.',
        ],
      },
      {
        heading: 'Predictable Renewals & Multi-Branch Clarity',
        paragraphs: [
          'Automated WhatsApp renewal reminders paired with clear trainer engagement lifted on-time renewals to 94% while giving studio partners real-time visibility into peak floor occupancy and branch revenue.',
        ],
      },
    ],
  },
  {
    slug: 'nextjs-core-web-vitals-business-websites',
    type: 'Engineering Guide',
    category: 'Performance & Technical SEO',
    title: 'Passing Core Web Vitals on Mobile: Architecture Blueprint for High-Trust Business Websites',
    excerpt:
      'Our Noida engineering checklist for server-side rendering, responsive image sizing, crawlable FAQs, and complete Schema.org JSON-LD graphs.',
    metaDescription:
      'Technical SEO and Core Web Vitals blueprint from Tatvium covering Next.js SSR, responsive LCP images, crawlable FAQ accordions, and Schema.org JSON-LD.',
    publishedAt: '2026-04-02',
    readTime: '7 min read',
    authorName: 'Dharmander Singh',
    authorRole: 'Founder & Lead Software Architect',
    clientIndustry: 'B2B Software & Digital Brands · India & Global',
    impactMetric: '< 1.2s',
    impactLabel: 'Target Largest Contentful Paint on mid-tier mobile devices',
    relatedHref: '/services/software-development',
    relatedLabel: 'Custom Software Development Services',
    imageKey: 'architecture',
    highlights: [
      'Always keep FAQ answers and client testimonials mounted in initial SSR HTML for Googlebot',
      'Right-size responsive hero images with explicit `sizes` attributes and AVIF/WebP delivery',
      'Connect Organization, LocalBusiness, Service, SoftwareApplication, and FAQPage via JSON-LD @graph',
    ],
    sections: [
      {
        heading: 'Why Crawlable SSR HTML Matters More Than Visual Effects Alone',
        paragraphs: [
          'Modern motion libraries can accidentally hurt search visibility if text is split across spans without real spaces or if accordion answers are conditionally unmounted until clicked. At Tatvium, every headline, FAQ answer, and testimonial stays cleanly readable in the initial server-rendered HTML while still delivering smooth GPU-composited transitions.',
        ],
      },
      {
        heading: 'Disciplined Media Budgets & Structured Data Verification',
        paragraphs: [
          'Serving a 3840px desktop banner to a 390px smartphone destroys mobile LCP. Matching Next.js image `sizes` accurately to container widths, prioritizing only the primary above-the-fold visual, and emitting validated JSON-LD graphs (`Organization`, `LocalBusiness`, `Service`, `FAQPage`, and `Article`) creates durable organic search authority.',
        ],
      },
    ],
  },
];

export const WHY_TATVIUM_PILLARS = [
  {
    number: '01',
    title: 'Engineered for Core Web Vitals',
    description:
      'Sub-second navigation, zero layout shift, and clean mobile responsiveness ensure every visitor feels trust from the very first tap.',
  },
  {
    number: '02',
    title: 'SEO-Native Architecture',
    description:
      'Semantic hierarchy, Schema.org structured data, dynamic sitemaps, and clean URLs designed to earn lasting organic visibility.',
  },
  {
    number: '03',
    title: 'Bespoke Craft, Zero Templates',
    description:
      'Every interface is tailored around your brand stature and customer psychology—never recycled themes or cluttered dashboards.',
  },
  {
    number: '04',
    title: 'Direct Founder & Engineer Access',
    description:
      'Clear communication, predictable milestones, and direct WhatsApp collaboration whenever you want to review progress or explore new ideas.',
  },
] as const;

export const HOME_FAQS: FaqItem[] = [
  {
    question: 'What services and software products does Tatvium offer?',
    answer:
      'Tatvium builds custom software, iOS and Android mobile apps, bespoke UI/UX design, and complete digital business solutions. We also offer ready-to-deploy branded products: our Restaurant Management System, Custom E-Commerce Store, and Gym Management Software.',
  },
  {
    question: 'How quickly can Tatvium launch a website, custom software, or ready product?',
    answer:
      'Ready-to-deploy products like our Restaurant Management System and Gym Management Software typically launch within 7 to 14 days with your branding. Custom E-Commerce stores launch in 2 to 3 weeks, and bespoke software or mobile apps typically span 4 to 8 weeks.',
  },
  {
    question: 'Are Tatvium websites and stores optimized for Google SEO and mobile speed?',
    answer:
      'Yes. Every website and product we deliver is architected to pass Core Web Vitals, load rapidly on mobile networks, and include technical SEO essentials like Schema.org structured data, semantic headings, OpenGraph cards, and dynamic sitemaps.',
  },
  {
    question: 'How can we connect with Tatvium to explore pricing or request a live demo?',
    answer:
      'Simply use our interactive Solution Blueprint Explorer on this page—tap what you want to build and connect straight with our team on WhatsApp (+91 93553 24174) with your tailored requirements already summarized.',
  },
];

export const SERVICES_OVERVIEW_FAQS: FaqItem[] = [
  {
    question: 'Should we choose custom software development or one of Tatvium’s ready products?',
    answer:
      'If you run a restaurant, retail/D2C store, or gym, starting with our proven product suite saves weeks of build time while still allowing full brand customization. For unique business models or specialized workflows, custom software development is the ideal path.',
  },
  {
    question: 'Can Tatvium handle UI/UX design, web development, and mobile apps under one roof?',
    answer:
      'Yes. Keeping design, backend engineering, mobile apps, and SEO strategy inside one unified team eliminates handoff friction and guarantees consistent visual and technical quality.',
  },
  {
    question: 'How do you structure project pricing and milestones?',
    answer:
      'Every project is scoped transparently before kickoff with fixed milestone deliverables and clear timelines—no hidden charges or surprise scope fees.',
  },
  {
    question: 'Do you work with clients outside India as well?',
    answer:
      'Yes. Tatvium partners with founders and growing enterprises across India and globally, with flexible consultation windows and direct WhatsApp & video milestone walkthroughs.',
  },
];

export const PRODUCTS_OVERVIEW_FAQS: FaqItem[] = [
  {
    question: 'Are Tatvium products white-labeled with our own business name and domain?',
    answer:
      'Yes. Your Restaurant Management System, Custom E-Commerce Store, or Gym Management Software launches under your own brand identity, logo, colors, and domain.',
  },
  {
    question: 'Can we request custom features on top of a ready-to-deploy Tatvium product?',
    answer:
      'Absolutely. Because Tatvium owns the underlying modular architecture, we can extend any product with custom loyalty programs, multi-branch dashboards, or third-party integrations as your business grows.',
  },
  {
    question: 'Is team training included when we adopt a Tatvium product?',
    answer:
      'Yes. We onboard your restaurant managers, store administrators, or gym trainers with live walkthroughs so your team feels confident from day one.',
  },
  {
    question: 'Can we see a live demo before committing?',
    answer:
      'Yes. Pick your product in our interactive explorer or tap "Connect to Know More" on WhatsApp and we will schedule a tailored walkthrough around your workflow.',
  },
];

export const ABOUT_FAQS: FaqItem[] = [
  {
    question: 'What does the name Tatvium represent?',
    answer:
      'Tatvium is inspired by "Tattva"—the fundamental core element. It reflects our engineering ethos: stripping away digital noise to build clean, resilient technology around the core of your vision.',
  },
  {
    question: 'How does Tatvium ensure high reliability and clean design quality?',
    answer:
      'Every project passes strict internal reviews for visual hierarchy, WCAG accessibility, Core Web Vitals speed, responsive mobile layouts, and automated logic verification before launch.',
  },
  {
    question: 'Will our business ideas and data remain confidential?',
    answer:
      'Yes. We respect client confidentiality strictly and are happy to execute mutual NDAs before reviewing proprietary workflows or product roadmaps.',
  },
  {
    question: 'What happens after our website or software launches?',
    answer:
      'We stay by your side for post-launch monitoring, performance tuning, team guidance, and future feature iterations whenever your business is ready to expand.',
  },
];

export const CONTACT_FAQS: FaqItem[] = [
  {
    question: 'Why does Tatvium use an interactive Solution Blueprint instead of a long contact form?',
    answer:
      'We value your time. Tapping through our interactive blueprint gives you an instant launch window and feature roadmap in under 30 seconds while sharing exact context with our team on WhatsApp—no repetitive typing required.',
  },
  {
    question: 'How quickly will Tatvium respond when we connect on WhatsApp or phone?',
    answer:
      'Our team typically replies within 1 to 2 business hours on WhatsApp (+91 93553 24174) and email (hello@tatvium.com) to share estimates, answer questions, or book a live walkthrough.',
  },
  {
    question: 'Is the initial discovery conversation free?',
    answer:
      'Yes. Connecting to explore your idea, view a product walkthrough, and receive a tailored project blueprint and estimate is completely complimentary.',
  },
  {
    question: 'Can we also follow Tatvium’s recent launches and updates on social media?',
    answer:
      'Yes—follow us on Instagram at @tatvium.com or subscribe to the Tatvium Dispatch newsletter for product releases and digital growth insights.',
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
