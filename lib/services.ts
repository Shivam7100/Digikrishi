export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceDeliverable {
  title: string;
  detail: string;
}

export interface ServiceItem {
  slug: string;
  index: string;
  shortName: string;
  name: string;
  href: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  summary: string;
  overview: string;
  idealFor: string[];
  keywords: string[];
  deliverables: ServiceDeliverable[];
  methodology: Array<{ step: string; title: string; detail: string }>;
  faqs: ServiceFaq[];
  relatedBlogSlugs: string[];
  iconName: 'search' | 'share2' | 'target' | 'penLine' | 'layoutTemplate';
}

export const SERVICES: ServiceItem[] = [
  {
    slug: 'seo-services',
    index: '01',
    shortName: 'SEO',
    name: 'Search Engine Optimization (SEO)',
    href: '/services/seo-services',
    seoTitle: 'Affordable SEO Services for Small Businesses | Digikrishi',
    seoDescription:
      'Build lasting organic visibility with Digikrishi. Technical SEO audits, keyword strategy, on-page optimization, and local search growth for small businesses.',
    h1: 'Affordable SEO Services Built for Long-Term Organic Visibility',
    summary:
      'Turn high-intent search queries into steady, compounding website enquiries without relying only on paid ads.',
    overview:
      'Every SEO engagement starts with a technical and content diagnosis of your website. We identify what stops search engines from indexing your pages properly, map real commercial search intent, and execute prioritized on-page and local improvements that help customers find your business when they are ready to enquire.',
    idealFor: [
      'Small businesses seeking consistent enquiries from Google Search',
      'Local service providers competing in neighborhood and city searches',
      'Startups building organic authority alongside paid acquisition',
      'Growing brands with outdated site structure or unoptimized service pages',
    ],
    keywords: [
      'SEO services',
      'affordable SEO services',
      'SEO company for small businesses',
      'professional SEO services to increase website traffic',
      'local search visibility',
    ],
    deliverables: [
      {
        title: 'Technical SEO & Crawl Audit',
        detail:
          'Diagnose indexing errors, canonical tags, redirect chains, sitemap coverage, Core Web Vitals, and mobile usability.',
      },
      {
        title: 'Commercial Keyword Research',
        detail:
          'Map primary, secondary, and long-tail search queries to dedicated service pages and informative blog guides.',
      },
      {
        title: 'On-Page Optimization',
        detail:
          'Refine title tags, meta descriptions, heading hierarchy, internal links, image alt text, and structured schema markup.',
      },
      {
        title: 'Local SEO Foundations',
        detail:
          'Align on-site location relevance, consistent business citations, and service-area pages for nearby searchers.',
      },
    ],
    methodology: [
      {
        step: '01',
        title: 'Audit & Benchmark',
        detail: 'Review crawl health, current query impressions, page speed, and direct search competitors.',
      },
      {
        step: '02',
        title: 'Intent Mapping',
        detail: 'Group keywords by buyer intent so every priority service gets its own clear, focused URL.',
      },
      {
        step: '03',
        title: 'On-Page & Technical Fixes',
        detail: 'Resolve indexation blockers, tighten content depth, add JSON-LD schema, and strengthen internal linking.',
      },
      {
        step: '04',
        title: 'Measure & Refine',
        detail: 'Track Search Console visibility, engagement quality, and enquiry conversions each month.',
      },
    ],
    faqs: [
      {
        question: 'How long does SEO take to show meaningful progress?',
        answer:
          'Technical fixes and indexing improvements are visible within weeks, while competitive keyword rankings and steady organic enquiries typically compound over 3 to 6 months depending on your market and starting site health.',
      },
      {
        question: 'Do you guarantee a #1 ranking on Google?',
        answer:
          'No ethical agency can guarantee a #1 position because search algorithms evolve constantly. We focus on controllable fundamentals: clean technical architecture, useful search-focused content, and credible relevance signals.',
      },
      {
        question: 'Are your SEO services affordable for small businesses?',
        answer:
          'Yes. We scope work around your highest-impact pages first so startups and small businesses invest in practical fixes instead of bloated retainers.',
      },
    ],
    relatedBlogSlugs: [
      'technical-seo-checklist-small-business',
      'local-seo-guide-for-service-businesses',
      'how-to-build-a-data-driven-marketing-strategy',
    ],
    iconName: 'search',
  },
  {
    slug: 'social-media-marketing',
    index: '02',
    shortName: 'SMM',
    name: 'Social Media Marketing (SMM)',
    href: '/services/social-media-marketing',
    seoTitle: 'Social Media Marketing Services for Small Businesses | Digikrishi',
    seoDescription:
      'Strategic social media management, content calendars, creative direction, and paid social campaigns designed to grow brand trust and local enquiries.',
    h1: 'Social Media Marketing Services That Build Trust and Demand',
    summary:
      'Move past random posting. We align platform-native content, community presence, and targeted social campaigns around clear business objectives.',
    overview:
      'Posting without direction wastes effort. We study your audience behavior across Instagram, Facebook, LinkedIn, and YouTube, define content pillars tied to real buyer questions, and execute consistent campaigns that strengthen brand recall and move followers toward enquiries.',
    idealFor: [
      'Hospitality, retail, fitness, and local lifestyle businesses',
      'Founders who need a consistent, structured content calendar',
      'Service providers wanting stronger trust before prospects enquire',
      'Brands testing targeted paid social offers with clear budgets',
    ],
    keywords: [
      'social media marketing services',
      'social media management agency',
      'social media marketing for local businesses',
      'brand visibility',
    ],
    deliverables: [
      {
        title: 'Channel & Audience Strategy',
        detail:
          'Choose the platforms where your buyers spend time and define clear messaging pillars for each stage of awareness.',
      },
      {
        title: 'Structured Content Calendars',
        detail:
          'Plan educational carousels, short-form video scripts, proof stories, and timely seasonal campaigns every month.',
      },
      {
        title: 'Creative Direction & Copywriting',
        detail:
          'Write sharp captions, hooks, and clear calls to action paired with cohesive visual framing.',
      },
      {
        title: 'Performance Review & Iteration',
        detail:
          'Evaluate saves, profile visits, clicks, and direct message enquiries to double down on what actually resonates.',
      },
    ],
    methodology: [
      {
        step: '01',
        title: 'Audience Audit',
        detail: 'Analyze existing engagement, competitor messaging, and buyer objections across active channels.',
      },
      {
        step: '02',
        title: 'Pillar Architecture',
        detail: 'Balance educational clarity, brand personality, and direct conversion prompts.',
      },
      {
        step: '03',
        title: 'Campaign Execution',
        detail: 'Publish on a disciplined cadence and maintain responsive community engagement.',
      },
      {
        step: '04',
        title: 'Insight Loop',
        detail: 'Refine formats and creative hooks based on real audience retention and enquiry actions.',
      },
    ],
    faqs: [
      {
        question: 'Which social media platforms should my business focus on?',
        answer:
          'We prioritize the 1 or 2 platforms that match your buyer behavior—such as Instagram and Facebook for local consumer brands, or LinkedIn for B2B services—rather than spreading your budget thin.',
      },
      {
        question: 'Will you just post promotional graphics every day?',
        answer:
          'No. Constant sales pitches erode audience trust. We balance practical education, behind-the-scenes credibility, and well-timed conversion posts.',
      },
      {
        question: 'How do you measure social media success?',
        answer:
          'Beyond reach and engagement, we monitor link clicks, profile actions, direct enquiries, and assisted conversions so social effort connects to real business momentum.',
      },
    ],
    relatedBlogSlugs: [
      'social-media-content-pillars-small-businesses',
      'what-is-digital-marketing-small-business',
      'how-to-build-a-data-driven-marketing-strategy',
    ],
    iconName: 'share2',
  },
  {
    slug: 'search-engine-marketing',
    index: '03',
    shortName: 'SEM',
    name: 'Search Engine Marketing (SEM)',
    href: '/services/search-engine-marketing',
    seoTitle: 'Google Ads & SEM Management Services | Digikrishi',
    seoDescription:
      'Capture ready-to-buy demand with focused Google Ads and SEM management. Keyword filtering, landing page alignment, and transparent conversion tracking.',
    h1: 'Search Engine Marketing & Google Ads Focused on Qualified Leads',
    summary:
      'Put your offer in front of high-intent searchers immediately with tightly structured campaigns and disciplined spend control.',
    overview:
      'Paid search works best when every rupee targets real buyer intent. We audit wasted ad spend, structure Google Ads campaigns with negative keywords and tailored ad copy, and pair clicks with focused landing pages so budgets turn into measurable enquiries.',
    idealFor: [
      'Businesses launching new services that need immediate visibility',
      'Clinics, real estate, education, and local providers seeking leads',
      'Advertisers spending on Google Ads without clear conversion tracking',
      'Teams wanting disciplined budget pacing with transparent reporting',
    ],
    keywords: [
      'search engine marketing services',
      'Google Ads management services',
      'Google Ads management for business growth',
      'lead generation',
    ],
    deliverables: [
      {
        title: 'Campaign Architecture & Setup',
        detail:
          'Build tightly themed search ad groups separated by service line, location, and buyer intent.',
      },
      {
        title: 'Keyword & Negative List Control',
        detail:
          'Prioritize commercial phrases while filtering irrelevant queries that drain small business ad budgets.',
      },
      {
        title: 'Ad Copy & Landing Page Alignment',
        detail:
          'Match search intent directly to crisp headlines, clear value propositions, and friction-free enquiry forms.',
      },
      {
        title: 'Conversion Tracking & Optimization',
        detail:
          'Verify call clicks, WhatsApp actions, and form submissions before optimizing bids and search terms.',
      },
    ],
    methodology: [
      {
        step: '01',
        title: 'Demand & Spend Audit',
        detail: 'Estimate search intent volume and identify leaks in existing ad accounts or landing flows.',
      },
      {
        step: '02',
        title: 'Precision Build',
        detail: 'Launch clean campaigns with clear conversion events and focused geographic targeting.',
      },
      {
        step: '03',
        title: 'Search Term Pruning',
        detail: 'Review query reports regularly to cut irrelevant spend and strengthen winning ad copy.',
      },
      {
        step: '04',
        title: 'Scale What Converts',
        detail: 'Shift budget toward campaigns delivering genuine, sales-ready enquiries.',
      },
    ],
    faqs: [
      {
        question: 'Is there a minimum ad budget required for Google Ads?',
        answer:
          'We recommend starting with a focused budget aligned to your target service and geography so campaigns gather meaningful conversion data without spreading spend too thinly.',
      },
      {
        question: 'Do I keep ownership of my Google Ads account?',
        answer:
          'Always. Your ad account, historical performance data, and billing stay fully under your business ownership.',
      },
      {
        question: 'Should we run SEO and Google Ads together?',
        answer:
          'When budget allows, Google Ads captures immediate demand and validates which keywords convert best, while SEO builds durable organic visibility that reduces reliance on paid clicks over time.',
      },
    ],
    relatedBlogSlugs: [
      'google-ads-vs-seo-small-business-guide',
      'how-to-build-a-data-driven-marketing-strategy',
      'website-conversion-essentials-small-business',
    ],
    iconName: 'target',
  },
  {
    slug: 'content-writing',
    index: '04',
    shortName: 'Content',
    name: 'Professional Content Writing',
    href: '/services/content-writing',
    seoTitle: 'Professional SEO Content Writing Services | Digikrishi',
    seoDescription:
      'Clear, search-optimized website copy, service pages, and educational blog articles written to educate buyers, build authority, and drive enquiries.',
    h1: 'Professional Content Writing That Informs Buyers and Supports SEO',
    summary:
      'Replace filler paragraphs with clear, structured writing that answers real customer questions and earns search visibility.',
    overview:
      'Strong digital marketing depends on sharp, trustworthy words. We research buyer intent and industry questions to craft service pages, blog guides, landing page copy, and brand messaging that reads naturally for humans and stays structured for search engines.',
    idealFor: [
      'Small businesses launching or rewriting core website pages',
      'Brands building educational blogs to attract organic search traffic',
      'Founders seeking clear, jargon-free positioning and messaging',
      'Teams needing consistent editorial support without hiring full-time',
    ],
    keywords: [
      'content writing services',
      'professional content writing',
      'SEO blog writing',
      'website copywriting',
    ],
    deliverables: [
      {
        title: 'Service & Landing Page Copy',
        detail:
          'Clear value propositions, benefit breakdowns, objection-handling FAQs, and crisp calls to action.',
      },
      {
        title: 'Search-Focused Blog Guides',
        detail:
          'Well-researched, original articles structured with clean headings, internal links, and authoritative citations.',
      },
      {
        title: 'Brand Voice & Messaging',
        detail:
          'Consistent tone guidelines so your website, ads, and social channels sound like one coherent business.',
      },
      {
        title: 'Content Refresh & Structuring',
        detail:
          'Audit existing thin pages and expand them with helpful depth aligned to current search intent.',
      },
    ],
    methodology: [
      {
        step: '01',
        title: 'Topic & Intent Research',
        detail: 'Pinpoint the exact questions prospects ask before comparing or hiring your service.',
      },
      {
        step: '02',
        title: 'Editorial Outline',
        detail: 'Structure clean H1–H3 hierarchies, supporting proof points, and natural internal links.',
      },
      {
        step: '03',
        title: 'Clear Drafting',
        detail: 'Write direct, readable prose free of keyword stuffing, filler, or unsupported claims.',
      },
      {
        step: '04',
        title: 'SEO Packaging',
        detail: 'Deliver meta titles, descriptions, schema-ready FAQs, and image alt text suggestions.',
      },
    ],
    faqs: [
      {
        question: 'Is the content written specifically for our business?',
        answer:
          'Yes. Every page and guide is tailored to your services, audience questions, and tone—never recycled generic templates.',
      },
      {
        question: 'How do you handle keywords without sounding robotic?',
        answer:
          'We place primary phrases naturally in titles, headings, and opening clarity, then write directly for the reader using natural variations and related terminology.',
      },
      {
        question: 'Can you rewrite an existing website that is not converting?',
        answer:
          'Yes. Rewriting unclear headlines, tightening service descriptions, and adding honest FAQs often lifts enquiry quality without a full rebuild.',
      },
    ],
    relatedBlogSlugs: [
      'content-marketing-for-small-businesses',
      'technical-seo-checklist-small-business',
      'what-is-digital-marketing-small-business',
    ],
    iconName: 'penLine',
  },
  {
    slug: 'website-designing',
    index: '05',
    shortName: 'Web Design',
    name: 'Website Designing & Development',
    href: '/services/website-designing',
    seoTitle: 'Affordable Website Designing & Development Services | Digikrishi',
    seoDescription:
      'Fast, mobile-first, SEO-ready websites crafted by Digikrishi to represent your brand credibly and convert visitors into real business enquiries.',
    h1: 'Website Designing & Development Built for Speed, SEO, and Enquiries',
    summary:
      'Your website is your hardest-working sales channel. We design distinctive, fast, mobile-first sites structured to convert.',
    overview:
      'Traffic means little if visitors land on a slow, confusing website. We combine clean visual craft, semantic HTML5, responsive layouts, technical SEO foundations, and clear enquiry pathways so every visit builds credibility and drives action.',
    idealFor: [
      'Startups launching their first credible digital presence',
      'Small businesses upgrading slow or outdated template websites',
      'Service agencies needing structured SEO landing pages',
      'Growing brands seeking custom visual identity without enterprise bloat',
    ],
    keywords: [
      'website designing services',
      'professional website designing',
      'affordable website designing for small businesses',
      'mobile-first website development',
    ],
    deliverables: [
      {
        title: 'UX Architecture & Visual Design',
        detail:
          'Custom typography, disciplined palette systems, clear hierarchy, and responsive layouts built around your brand.',
      },
      {
        title: 'Mobile-First Development',
        detail:
          'Fast, accessible frontends engineered for smooth scrolling, crisp readability, and zero horizontal overflow.',
      },
      {
        title: 'Technical SEO Foundations',
        detail:
          'Semantic headings, clean URL slugs, canonical tags, XML sitemap, robots.txt, and structured JSON-LD data.',
      },
      {
        title: 'Lead Capture Integration',
        detail:
          'Validated enquiry forms, click-to-call links, and WhatsApp CTA flows built to reduce prospect friction.',
      },
    ],
    methodology: [
      {
        step: '01',
        title: 'Site Map & Goals',
        detail: 'Define essential pages, SEO URL structure, and primary conversion paths before designing.',
      },
      {
        step: '02',
        title: 'Visual Direction',
        detail: 'Establish cohesive typography, palette, spacing rhythm, and distinctive section choreography.',
      },
      {
        step: '03',
        title: 'Build & Optimize',
        detail: 'Engineer clean code, responsive media, accessible controls, and verified schema markup.',
      },
      {
        step: '04',
        title: 'Test & Launch',
        detail: 'Verify desktop and mobile layouts, forms, redirects, and search indexing readiness.',
      },
    ],
    faqs: [
      {
        question: 'Will my website work cleanly on mobile phones?',
        answer:
          'Every layout is built mobile-first so navigation, typography, forms, and media adapt cleanly to small screens and support mobile-first indexing.',
      },
      {
        question: 'Is SEO built into the website from day one?',
        answer:
          'Yes. Clean URL structures, unique metadata, heading hierarchy, canonical URLs, sitemaps, and structured data are part of our development baseline.',
      },
      {
        question: 'Can you redesign my current site without losing search rankings?',
        answer:
          'Yes. We map legacy URLs to clean new routes using permanent redirects and preserve core on-page relevance signals during transition.',
      },
    ],
    relatedBlogSlugs: [
      'website-conversion-essentials-small-business',
      'technical-seo-checklist-small-business',
      'what-is-digital-marketing-small-business',
    ],
    iconName: 'layoutTemplate',
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

export const APPROACH_STAGES = [
  {
    step: '01',
    title: 'Discover',
    headline: 'Understand the business before recommending channels',
    summary:
      'We start by learning your margins, ideal customer profile, sales cycle, geographic focus, and practical growth goals—never pitching a copy-paste package.',
    outputs: ['Business goal alignment', 'Audience & offer audit', 'Channel baseline review'],
  },
  {
    step: '02',
    title: 'Analyse',
    headline: 'Inspect search demand, competitors, and current leaks',
    summary:
      'An analysis-first review shows where prospects look, how competitors position themselves, and which technical or messaging gaps cost you enquiries today.',
    outputs: ['Technical & UX audit', 'Keyword & intent gaps', 'Competitor positioning notes'],
  },
  {
    step: '03',
    title: 'Strategise',
    headline: 'Turn findings into a focused, affordable roadmap',
    summary:
      'Every campaign must have a strategy. We prioritize the highest-leverage channels and realistic deliverables that fit a small business budget.',
    outputs: ['Channel priority roadmap', 'Editorial & ad plan', 'Clear conversion goals'],
  },
  {
    step: '04',
    title: 'Execute',
    headline: 'Ship clean technical work, content, and campaigns',
    summary:
      'From on-page SEO and website improvements to social calendars and Google Ads builds, work ships cleanly on a predictable rhythm.',
    outputs: ['SEO & site updates', 'Campaign & content launch', 'Tracking verification'],
  },
  {
    step: '05',
    title: 'Measure',
    headline: 'Track visibility, intent quality, and real enquiries',
    summary:
      'We replace vanity metrics with honest reporting tied to Search Console visibility, qualified clicks, calls, WhatsApp messages, and submitted enquiries.',
    outputs: ['Channel performance view', 'Lead source visibility', 'Plain-language reviews'],
  },
  {
    step: '06',
    title: 'Optimise',
    headline: 'Refine what works and cut what wastes budget',
    summary:
      'Digital growth compounds through steady adjustment. We prune underperforming terms, sharpen messaging, and double down on proven enquiry drivers.',
    outputs: ['Query & bid pruning', 'Conversion refinements', 'Next-cycle priorities'],
  },
] as const;

export const DIFFERENTIATORS = [
  {
    index: '01',
    title: 'Analysis Before Execution',
    description:
      'We inspect your website, audience intent, and competitive landscape before proposing a single tactic.',
  },
  {
    index: '02',
    title: 'No Random Marketing',
    description:
      'Every blog post, ad group, and social campaign connects back to a defined visibility, trust, or enquiry goal.',
  },
  {
    index: '03',
    title: 'Built for Small Business Budgets',
    description:
      'Practical, affordable scopes focused on core levers instead of inflated agency overhead.',
  },
  {
    index: '04',
    title: 'Customized Strategies',
    description:
      'A neighbourhood clinic, a boutique hotel, and a B2B consultancy need different mixes. We tailor accordingly.',
  },
  {
    index: '05',
    title: 'SEO Built In From Day One',
    description:
      'Content, websites, and paid search share one keyword and architecture map so channels reinforce each other.',
  },
  {
    index: '06',
    title: 'Clear, Honest Communication',
    description:
      'Direct access without jargon, fabricated promises, or vanity scoreboards.',
  },
] as const;

export interface IndustryItem {
  id: string;
  name: string;
  focus: string;
  description: string;
  image?: string;
  alt?: string;
  motif?: 'fitness' | 'consulting' | 'startups' | 'local';
}

export const INDUSTRIES: IndustryItem[] = [
  {
    id: 'hospitality',
    name: 'Hospitality & Dining',
    focus: 'Local SEO · Social Storytelling',
    description:
      'Help boutique hotels, cafes, and restaurants stand out in local discovery and turn visual trust into direct bookings.',
    image: '/images/hospitality-marketing-digikrishi.jpg',
    alt: 'Serene boutique hotel lobby and lounge with emerald marble and warm lighting representing hospitality digital marketing',
  },
  {
    id: 'healthcare',
    name: 'Healthcare & Clinics',
    focus: 'Local Search · Patient Trust Copy',
    description:
      'Clear, informative websites and local SEO foundations that help patients find nearby clinics with confidence.',
    image: '/images/healthcare-seo-digikrishi.jpg',
    alt: 'Modern calm healthcare clinic reception with travertine desk and sage wood paneling representing healthcare SEO',
  },
  {
    id: 'retail',
    name: 'Retail & E-Commerce',
    focus: 'Product SEO · Paid Acquisition',
    description:
      'Structured category pages, search campaigns, and editorial social presentation built for growing product brands.',
    image: '/images/retail-ecommerce-marketing-digikrishi.jpg',
    alt: 'Minimalist ceramic and linen showroom display on dark olive stone plinths representing retail and e-commerce marketing',
  },
  {
    id: 'real-estate',
    name: 'Real Estate & Architecture',
    focus: 'Google Ads · Lead Landing Pages',
    description:
      'High-intent search campaigns and clean project showcase websites built to capture qualified property enquiries.',
    image: '/images/real-estate-marketing-digikrishi.jpg',
    alt: 'Contemporary basalt villa courtyard reflecting warm dusk lighting representing real estate digital marketing',
  },
  {
    id: 'education',
    name: 'Education & Coaching',
    focus: 'Content Strategy · Enrolment Funnels',
    description:
      'Educational search guides and structured enquiry flows that help institutes connect with prospective learners.',
    image: '/images/education-digital-marketing-digikrishi.jpg',
    alt: 'Warm modern oak library and learning studio with daylight clerestory windows representing education digital marketing',
  },
  {
    id: 'startups',
    name: 'Startups & New Ventures',
    focus: 'Positioning · Fast Launch Sites',
    description:
      'Focused go-to-market websites, early keyword foundations, and disciplined launch campaigns for founding teams.',
    motif: 'startups',
  },
  {
    id: 'consulting',
    name: 'Professional Services',
    focus: 'Authority Content · LinkedIn & SEO',
    description:
      'Credible editorial websites and search-optimized expertise pages for advisors, legal practices, and B2B firms.',
    motif: 'consulting',
  },
  {
    id: 'fitness',
    name: 'Fitness & Wellness',
    focus: 'Local Discovery · Community Growth',
    description:
      'Neighborhood search visibility and engaging social calendars for studios, trainers, and wellness practices.',
    motif: 'fitness',
  },
  {
    id: 'local',
    name: 'Local Home & Trade Services',
    focus: 'Maps & Search · Call-First Ads',
    description:
      'Direct local search visibility and friction-free mobile enquiry pages built for rapid customer decisions.',
    motif: 'local',
  },
];

export const CORE_PRINCIPLES = [
  {
    title: 'Strategy before spend',
    description:
      'We diagnose audience intent and site readiness first so modest budgets work harder.',
  },
  {
    title: 'Clarity over buzzwords',
    description:
      'Plain-language goals, readable websites, and honest reporting without empty agency claims.',
  },
  {
    title: 'Built to compound',
    description:
      'Technical SEO, helpful content, and fast websites retain value long after an ad pauses.',
  },
  {
    title: 'Partner mindset',
    description:
      'Small businesses deserve focused attention and practical recommendations, not automated templates.',
  },
] as const;
