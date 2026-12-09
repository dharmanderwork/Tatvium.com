export interface FaqItem {
  question: string;
  answer: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  number: string;
  title: string;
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
  outcome: string;
}

export interface PrebuiltReviewTemplate {
  id: string;
  category: string;
  headline: string;
  text: string;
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
  { href: '/services', label: 'Services', hasDropdown: 'services' as const },
  { href: '/products', label: 'Products', hasDropdown: 'products' as const },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'software-development',
    slug: 'software-development',
    number: '01',
    title: 'Software Development',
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

export const PREBUILT_GOOGLE_REVIEWS: PrebuiltReviewTemplate[] = [
  {
    id: 'software-excellence',
    category: 'Software & Web',
    headline: 'Premium Quality & Fast Delivery',
    text: 'Working with Tatvium (tatvium.com) was an exceptional experience. Their team understood our business requirements clearly, delivered a fast, responsive, and SEO-friendly platform on schedule, and maintained smooth communication throughout.',
  },
  {
    id: 'restaurant-system',
    category: 'Restaurant System',
    headline: 'Seamless Table Booking & Order Flow',
    text: 'Tatvium’s Restaurant Management System transformed our daily dining operations. Table reservations, live kitchen order tracking, and billing now run effortlessly with zero confusion during busy hours. Highly recommended!',
  },
  {
    id: 'ecommerce-store',
    category: 'Custom E-Commerce',
    headline: 'Luxury Storefront & Higher Conversions',
    text: 'Tatvium built our custom e-commerce store with remarkable design clarity and blazing mobile speed. Checkout is effortless for our customers, and managing products and orders has never been easier.',
  },
  {
    id: 'gym-software',
    category: 'Gym Software',
    headline: 'Effortless Workout Plans & Attendance',
    text: 'Our fitness studio switched to Tatvium’s Gym Management Software and saw immediate results. Personalized workout plans, instant attendance tracking, and renewal reminders have elevated both member satisfaction and retention.',
  },
  {
    id: 'ui-ux-mobile',
    category: 'Mobile & UI/UX',
    headline: 'Thoughtful Design & Reliable Engineering',
    text: 'The UI/UX craft and technical precision at Tatvium truly stand out. Our mobile app and website look refined, load smoothly across every screen size, and give our brand genuine credibility.',
  },
];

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
