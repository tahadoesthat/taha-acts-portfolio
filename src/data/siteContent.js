export const siteContent = {
  brand: {
    name: 'Taha Acts',
    tagline: 'Websites, branding, and daily social media — built and run for small businesses.',
    logoPath: '/taha-acts-logo.png', // Optional: place your logo file at public/taha-acts-logo.png
    phone: '03048980011',
    whatsappNumber: '923048980011',
    email: 'info@tahaacts.com',
    location: 'Lahore, PK',
  },

  nav: {
    links: [
      { label: 'Packages', href: '#packages', id: 'packages' },
      { label: 'Services', href: '#services', id: 'services' },
      { label: 'Process', href: '#process', id: 'process' },
      { label: 'Tech Stack', href: '#tech-stack', id: 'tech-stack' },
      { label: 'Contact', href: '#contact', id: 'contact' },
    ],
    ctaLabel: 'Get Started',
  },

  hero: {
    eyebrow: 'TAHA ACTS',
    headingPrefix: 'Architecting Your',
    headingAccent: 'Digital',
    headingSuffix: 'Presence.',
    subtext:
      'Taha Acts builds your website, brand and social media, then runs them for you every day.',
    primaryCta: 'View Packages',
    secondaryCta: 'Talk on WhatsApp',
    whatsappGreeting:
      'Hi Taha Acts, I would like to learn more about your monthly website and social media packages.',
    trustChips: [
      '6-month plans',
      'Free website setup',
      '24-hour support',
      'Posts published daily',
    ],
  },

  included: {
    eyebrow: 'EVERY PLAN INCLUDES',
    heading: 'Everything you need to stay online and active.',
    subtext:
      'No hidden maintenance fees or surprise retainers. Every monthly package includes these six essentials from day one.',
    items: [
      {
        icon: 'Globe',
        title: 'Website',
        description: 'Mobile-ready, fast-loading website designed to turn visitors into inquiries.',
      },
      {
        icon: 'CalendarCheck',
        title: '20 posts a month, published daily Mon-Fri',
        description: 'Consistent, on-brand content scheduled and published every weekday.',
      },
      {
        icon: 'ShieldCheck',
        title: 'Monthly maintenance',
        description: 'Automated backups, security updates, and 24/7 uptime monitoring included.',
      },
      {
        icon: 'Clock',
        title: '24-hour support',
        description: 'Direct team support with guaranteed replies within 24 hours.',
      },
      {
        icon: 'MapPin',
        title: 'Google Business Profile setup',
        description: 'Verified local presence so nearby customers find you on Search and Maps.',
      },
      {
        icon: 'BarChart3',
        title: 'Monthly performance report',
        description: 'Clear summary of reach, traffic, and inquiries delivered every month.',
      },
    ],
  },

  packages: {
    eyebrow: 'MONTHLY PACKAGES',
    heading: 'Simple plans built for steady growth.',
    subtext:
      'Pick the tier that fits your stage. Setup is free on yearly plans.',
    microcopy:
      'Starting prices. 6-month minimum, then month-to-month. Domain and ad spend paid by client.',
    items: [
      {
        id: 'starter',
        name: 'STARTER',
        price: '$34.99',
        period: '/mo',
        tagline: 'Get Online',
        setupPrice: '$75',
        setupBadge: 'FREE with yearly plan',
        highlighted: false,
        popularBadge: null,
        ctaLabel: 'Choose Starter',
        features: [
          {
            text: '1-page responsive website (services, contact form, WhatsApp button, map)',
            isPlus: false,
          },
          { text: 'Facebook + Instagram', isPlus: false },
          {
            text: 'Basic brand kit (logo cleanup, colors, fonts, Canva brand kit)',
            isPlus: false,
          },
          { text: '2 website content edits per month', isPlus: false },
        ],
      },
      {
        id: 'growth',
        name: 'GROWTH',
        price: '$49.99',
        period: '/mo',
        tagline: 'Get Noticed',
        setupPrice: '$150',
        setupBadge: 'FREE with yearly plan',
        highlighted: true,
        popularBadge: 'Most Popular',
        ctaLabel: 'Choose Growth',
        features: [
          {
            text: '5-page website with basic SEO and Google Analytics',
            isPlus: false,
          },
          {
            text: '3 platforms (Facebook, Instagram, plus TikTok or LinkedIn)',
            isPlus: false,
          },
          { text: 'Plus 4 reels and 8 stories per month', isPlus: true },
          { text: 'Full brand kit with 5 reusable templates', isPlus: false },
          {
            text: 'Google Business Profile management and review-reply templates',
            isPlus: false,
          },
          { text: 'Comment and DM monitoring', isPlus: false },
          { text: '5 website edits per month', isPlus: false },
        ],
      },
      {
        id: 'pro',
        name: 'PRO',
        price: '$89.99',
        period: '/mo',
        tagline: 'Get Customers',
        setupPrice: '$300',
        setupBadge: 'FREE with yearly plan',
        highlighted: false,
        popularBadge: null,
        ctaLabel: 'Choose Pro',
        features: [
          {
            text: '8-10 page website or catalog with WhatsApp ordering',
            isPlus: false,
          },
          { text: '4 platforms', isPlus: false },
          { text: 'Plus 8 reels and 15 stories per month', isPlus: true },
          {
            text: 'Complete brand identity (logo set, brand guidelines PDF, packaging and stationery templates)',
            isPlus: false,
          },
          {
            text: '1 managed Meta ad campaign per month (client pays ad spend)',
            isPlus: false,
          },
          { text: 'Monthly 30-minute strategy call', isPlus: false },
          { text: 'Fair-use unlimited minor website edits', isPlus: false },
          { text: 'Priority support (reply within 4 business hours)', isPlus: false },
          { text: 'Quarterly brand refresh', isPlus: false },
        ],
      },
    ],
  },

  enterprise: {
    eyebrow: 'ENTERPRISE & CUSTOM',
    title: 'Consulting & Management',
    price: 'from $300/mo',
    terms: '6-month minimum, custom quote',
    description:
      'For established teams that need custom web software, automation, and dedicated technical leadership.',
    bullets: [
      'Digital strategy and growth roadmap',
      'Custom web app or e-commerce build',
      'AI chatbots, WhatsApp automation and workflow integrations',
      'Team training and monthly reviews',
    ],
    ctaLabel: 'Book a Discovery Call',
    packageValue: 'Enterprise Consulting (from $300/mo)',
  },

  process: {
    eyebrow: 'HOW IT WORKS',
    heading: 'From kickoff to daily momentum.',
    subtext:
      'A clear four-step process so you know what happens first and when your brand goes live.',
    steps: [
      {
        number: '01',
        icon: 'PhoneCall',
        title: 'Discovery call',
        description: 'We learn your business goals, audience, and package fit in one short call.',
      },
      {
        number: '02',
        icon: 'Layers',
        title: 'Brand and website build',
        description: 'We design your brand kit, build your website, and connect your channels.',
      },
      {
        number: '03',
        icon: 'Send',
        title: 'Daily posting begins',
        description: 'Your weekdays stay active with scheduled posts, reels, and profile updates.',
      },
      {
        number: '04',
        icon: 'TrendingUp',
        title: 'Monthly report and review',
        description: 'You get a clear breakdown of results and next month’s priorities.',
      },
    ],
  },

  capabilities: {
    eyebrow: 'CORE CAPABILITIES',
    heading: 'Engineering depth behind every build.',
    subtext:
      'When your business outgrows templates, our engineering team builds and manages the systems underneath.',
    items: [
      {
        icon: 'Code2',
        title: 'Web App Development',
        description:
          'Fast, reliable customer portals, booking tools, and custom storefronts built to convert and scale without slowdowns.',
      },
      {
        icon: 'CloudCog',
        title: 'AWS & Azure Management',
        description:
          'Secure cloud hosting, automated backups, and 24/7 uptime monitoring so your website stays fast and protected.',
      },
      {
        icon: 'Sparkles',
        title: 'Fine-Tuned LLMs & AI',
        description:
          'Custom AI assistants and WhatsApp workflows trained on your business knowledge to answer customers faster.',
      },
    ],
  },

  techStack: {
    eyebrow: 'TECH STACK',
    heading: 'Built on proven, modern infrastructure.',
    subtext: 'Production-grade tools we use across websites, cloud hosting, and automation.',
    items: [
      'Python',
      'React.js',
      'Angular',
      'Rust',
      'Ubuntu',
      'Linux Foundation',
      'Google Cloud',
      'AWS',
    ],
  },

  portfolio: {
    eyebrow: 'PORTFOLIO',
    heading: 'Concept work & visual direction.',
    subtext:
      'Preview the clean, conversion-focused layouts we design for growing businesses. Replace these placeholders with live client launches.',
    items: [
      {
        id: 'concept-1',
        tag: 'Concept project',
        title: '[PLACEHOLDER] Local Service Brand & Booking Site',
        description:
          '[PLACEHOLDER] Complete brand refresh, 5-page responsive website, and daily Instagram + Facebook calendar.',
        accent: 'from-cyan-500/25 via-sky-500/10 to-transparent',
      },
      {
        id: 'concept-2',
        tag: 'Concept project',
        title: '[PLACEHOLDER] Retail Catalog with WhatsApp Ordering',
        description:
          '[PLACEHOLDER] Product showcase built for mobile shoppers with one-tap WhatsApp checkout and weekly reels.',
        accent: 'from-emerald-500/25 via-cyan-500/10 to-transparent',
      },
      {
        id: 'concept-3',
        tag: 'Concept project',
        title: '[PLACEHOLDER] B2B Consulting & Lead Engine',
        description:
          '[PLACEHOLDER] High-trust landing experience, LinkedIn presence, and automated inquiry routing.',
        accent: 'from-lime-400/20 via-cyan-500/10 to-transparent',
      },
    ],
  },

  faq: {
    eyebrow: 'FAQ',
    heading: 'Clear answers before you start.',
    subtext: 'Everything small business owners ask us before choosing a monthly plan.',
    items: [
      {
        question: 'How long is the contract?',
        answer:
          'Every plan starts with a 6-month minimum commitment, which covers your free website setup and brand build. After 6 months, your plan continues month-to-month and you can cancel anytime with 30 days’ notice.',
      },
      {
        question: 'What does "daily" posting mean?',
        answer:
          'We publish 20 posts per month—one post every weekday, Monday through Friday. Growth and Pro plans also include monthly reels and stories on top of your weekday posts.',
      },
      {
        question: 'What does 24-hour support cover?',
        answer:
          'Any questions about your website, social calendar, or content updates are answered within 24 hours on Starter and Growth. Pro clients receive priority replies within 4 business hours.',
      },
      {
        question: 'Who owns the domain and website?',
        answer:
          'You do. Your domain is registered in your name (paid directly by you), and you retain full ownership of your brand assets and website content.',
      },
      {
        question: 'How are Meta ads paid on the Pro plan?',
        answer:
          'Our Pro plan includes setup and monthly management of 1 Meta ad campaign. Your actual ad budget is paid directly to Meta from your own ad account so you have full billing control.',
      },
      {
        question: 'Can I upgrade my plan or buy add-ons later?',
        answer:
          'Yes. You can upgrade from Starter to Growth or Pro at the start of any billing cycle, or request extra reels, landing pages, and custom automation as add-ons anytime.',
      },
    ],
  },

  contact: {
    eyebrow: 'GET STARTED',
    heading: 'Ready to hand off your digital presence?',
    subtext:
      'Pick your package and send us a quick note with the best way to reach you. We reply to every enquiry as soon as we can.',
    packageOptions: [
      'Starter ($34.99/mo)',
      'Growth ($49.99/mo)',
      'Pro ($89.99/mo)',
      'Enterprise Consulting (from $300/mo)',
    ],
    detailsTitle: 'Direct Contact',
    detailsSubtext:
      'Prefer to reach out directly? Message us on WhatsApp, send an email, or schedule a discovery call.',
  },

  footer: {
    copyright: '© 2026 TAHA ACTS. ALL RIGHTS RESERVED.',
    rightNote: 'ENGINEERED FOR SCALABILITY.',
  },
};
