import {
  Code2, Megaphone, Palette, Smartphone, BarChart3, Monitor, Lightbulb, CheckCircle2, Rocket,
  TrendingUp, LayoutGrid, Target, Gauge, ShieldCheck, Search, Zap, FileEdit, Users,
  LineChart, RefreshCw, Award, Crosshair, Layers, Cloud, Wrench, Compass, Heart, Sparkles,
  Handshake, Gem, type LucideIcon,
} from 'lucide-react'
import type { Stat, TeamMember, Testimonial } from './lib/supabase'

export const CONTACT = {
  company: 'StepStones Solutions',
  salesEmail: 'Sales@stepstones.com',
  email: 'contact@stepstones.com',
  phone: '+91 7259809889',
  phoneRaw: '917259809889',
  city: 'Bangalore, India',
}

export type Stage = { key: string; title: string; subtitle: string; text: string; icon: LucideIcon }
export const STAGES: Stage[] = [
  { key: 'planning', title: 'Planning', subtitle: 'Blueprinting the idea', text: 'We start by understanding your vision, goals and requirements, then define the scope and roadmap.', icon: Lightbulb },
  { key: 'validation', title: 'Validation', subtitle: 'Testing the assumptions', text: 'Market research, user interviews and prototypes prove the idea before a single line of production code.', icon: CheckCircle2 },
  { key: 'build', title: 'Build', subtitle: 'Crafting the solution', text: 'Our expert team builds your product using agile methodology and engineering best practices.', icon: Code2 },
  { key: 'launch', title: 'Launch', subtitle: 'Going live with confidence', text: 'QA, performance tuning and a smooth deployment so day one is a great day for your users.', icon: Rocket },
  { key: 'growth', title: 'Growth', subtitle: 'Fuelling momentum', text: 'SEO, campaigns and analytics turn your launch into a steady stream of customers.', icon: TrendingUp },
  { key: 'scale', title: 'Scale', subtitle: 'Built to go further', text: 'Cloud-ready architecture and continuous optimisation let you scale without growing pains.', icon: LayoutGrid },
]

export type Feature = { title: string; text: string; icon: LucideIcon }
export type Step = { title: string; time: string; text: string }
export type Service = {
  slug: string
  num: string
  title: string
  short: string
  icon: LucideIcon
  eyebrow: string
  tagline: string
  intro: string[]
  bullets: string[]
  cardStats: [string, string][]
  stats: [string, string][]
  features: Feature[]
  steps: Step[]
  tools: string[]
  faqs: [string, string][]
}

export const SERVICES: Service[] = [
  {
    slug: 'website-design', num: '01', title: 'Website Design', icon: Monitor,
    short: 'Responsive, SEO-ready websites that load fast and convert visitors into customers.',
    eyebrow: 'Where Art Meets Functionality', tagline: 'Websites that look stunning and sell.',
    intro: [
      'Your website is the first impression of your brand. We blend striking visual design with thoughtful UX so every visit moves people closer to becoming customers.',
      'From landing pages to full e-commerce stores, every build is mobile-first, search-optimised and engineered for speed.',
    ],
    bullets: ['Custom UI/UX design', 'Responsive development', 'E-commerce solutions', 'CMS integration', 'Performance optimisation'],
    cardStats: [['200+', 'Projects'], ['98%', 'Satisfaction']],
    stats: [['200+', 'Websites Launched'], ['98%', 'Client Satisfaction'], ['<2s', 'Avg. Load Time'], ['150%', 'Conversion Increase']],
    features: [
      { title: 'Conversion-Focused Design', text: 'Layouts, copy and calls-to-action built around the actions that grow your business.', icon: Target },
      { title: 'Mobile-First Approach', text: 'Pixel-perfect on every screen, starting with the phone your customers actually use.', icon: Smartphone },
      { title: 'SEO Optimized', text: 'Clean semantic structure, metadata and schema so search engines love you.', icon: Search },
      { title: 'Lightning Fast', text: 'Optimised assets and modern frameworks for sub-two-second load times.', icon: Zap },
      { title: 'Secure & Reliable', text: 'SSL, hardened hosting and backups as standard on every project.', icon: ShieldCheck },
      { title: 'Easy Content Management', text: 'Update text, images and products yourself with an intuitive CMS.', icon: FileEdit },
    ],
    steps: [
      { title: 'Discovery & Strategy', time: '1-2 weeks', text: 'Goals, audience and competitor research shape the plan.' },
      { title: 'Wireframing & UX Design', time: '1-2 weeks', text: 'Structure and user journeys mapped before visuals.' },
      { title: 'Visual Design', time: '2-3 weeks', text: 'High-fidelity designs that bring your brand to life.' },
      { title: 'Development & Build', time: '3-4 weeks', text: 'Clean, fast, responsive code with CMS integration.' },
      { title: 'Testing & QA', time: '1 week', text: 'Cross-browser, device, speed and accessibility checks.' },
      { title: 'Launch & Support', time: 'Ongoing', text: 'Go-live, monitoring and continuous improvement.' },
    ],
    tools: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'WordPress', 'Shopify', 'Webflow', 'Figma', 'Framer'],
    faqs: [
      ['How long does it take to build a website?', 'A typical website takes 8-12 weeks. Simple landing pages can be done in 4-6 weeks, while complex e-commerce builds take 12-16 weeks.'],
      ['Do you provide content writing?', 'Yes. Our copywriters can write your website content, and content strategy is included in our comprehensive packages.'],
      ['What about ongoing maintenance?', 'We offer flexible maintenance packages. Most clients choose a monthly retainer for updates, security and improvements.'],
      ['Can you redesign my existing website?', 'Absolutely. We redesign sites while preserving the SEO equity you have already built.'],
    ],
  },
  {
    slug: 'digital-marketing', num: '02', title: 'Digital Marketing', icon: Megaphone,
    short: 'SEO, content and performance campaigns across every channel, measured to the rupee.',
    eyebrow: 'Amplify Your Brand Voice', tagline: 'Reach the right people, at the right moment.',
    intro: [
      'We plan, launch and optimise campaigns across search, social and email that turn attention into qualified leads and revenue.',
      'Every rupee is tracked. You get transparent reporting and a team obsessed with improving your numbers every month.',
    ],
    bullets: ['SEO & SEM', 'Social media marketing', 'Content marketing', 'Email campaigns', 'Analytics & insights'],
    cardStats: [['10M+', 'Reach'], ['300%', 'ROI']],
    stats: [['₹5Cr+', 'Ad Spend Managed'], ['4.5x', 'Average ROAS'], ['50K+', 'Leads Generated'], ['300%', 'Organic Traffic Growth']],
    features: [
      { title: 'Targeted Reach', text: 'Precise audience targeting so your budget reaches buyers, not browsers.', icon: Crosshair },
      { title: 'Measurable Results', text: 'Dashboards that tie every campaign back to leads and revenue.', icon: LineChart },
      { title: 'Multi-Channel Expertise', text: 'Google, Meta, LinkedIn, email and organic working together.', icon: Layers },
      { title: 'Continuous Optimization', text: 'Weekly testing of creatives, audiences and bids.', icon: RefreshCw },
      { title: 'Brand Building', text: 'Consistent storytelling that builds trust and recall.', icon: Award },
      { title: 'Competitive Edge', text: 'We watch your competitors so you can stay a step ahead.', icon: TrendingUp },
    ],
    steps: [
      { title: 'Audit & Analysis', time: '1-2 weeks', text: 'Deep dive into your channels, data and competitors.' },
      { title: 'Strategy Development', time: '1-2 weeks', text: 'Channel mix, budgets, KPIs and messaging.' },
      { title: 'Campaign Setup', time: '1-2 weeks', text: 'Tracking, audiences and ad accounts configured right.' },
      { title: 'Content Creation', time: '2-3 weeks', text: 'Creatives, copy and landing pages that convert.' },
      { title: 'Launch & Monitor', time: 'Ongoing', text: 'Campaigns go live with daily monitoring.' },
      { title: 'Report & Refine', time: 'Monthly', text: 'Clear reports and data-driven refinements.' },
    ],
    tools: ['Google Ads', 'Meta Ads', 'LinkedIn Ads', 'SEMrush', 'Ahrefs', 'Google Analytics 4', 'HubSpot', 'Mailchimp', 'Hootsuite'],
    faqs: [
      ["What's the minimum budget for digital marketing?", 'For paid ads we recommend starting from ₹50,000/month in ad spend. SEO and content marketing typically start from ₹30,000/month.'],
      ['How soon can I expect results?', 'Paid campaigns can show results within days. SEO typically takes 3-6 months to build momentum.'],
      ['Do you guarantee results?', 'We do not promise guaranteed outcomes, but we commit to data-driven optimisation and full transparency. Most clients see positive ROI within 3 months.'],
      ['Can you manage my social media?', 'Yes, including content, community management, paid social and influencer partnerships.'],
    ],
  },
  {
    slug: 'software-development', num: '03', title: 'Software Development', icon: Code2,
    short: 'Custom software, mobile apps and cloud-ready architectures delivered with agile sprints.',
    eyebrow: 'Engineering Excellence', tagline: 'Software that scales with your ambition.',
    intro: [
      'From internal tools to customer-facing platforms and iOS/Android apps, we design and build software around your exact workflow.',
      'Modern stacks, secure-by-design engineering and CI/CD pipelines mean you ship faster and sleep better.',
    ],
    bullets: ['Web applications', 'Mobile apps (iOS & Android)', 'API development', 'Cloud solutions', 'DevOps & CI/CD'],
    cardStats: [['99.9%', 'Uptime'], ['1M+', 'Users']],
    stats: [['100+', 'Apps Delivered'], ['A+', 'Code Quality'], ['99.9%', 'System Uptime'], ['1M+', 'Active Users']],
    features: [
      { title: 'Custom Built', text: 'Software shaped around your processes, not the other way round.', icon: Wrench },
      { title: 'Scalable Architecture', text: 'Cloud-native foundations ready for your next million users.', icon: Cloud },
      { title: 'Modern Tech Stack', text: 'React, Node.js, Python and the best tools for each job.', icon: Code2 },
      { title: 'Secure by Design', text: 'Security reviews, encryption and best practices from day one.', icon: ShieldCheck },
      { title: 'Agile Delivery', text: 'Two-week sprints with demos so you always see progress.', icon: Gauge },
      { title: 'Ongoing Support', text: 'Maintenance, monitoring and new features after launch.', icon: Users },
    ],
    steps: [
      { title: 'Requirements Discovery', time: '2-3 weeks', text: 'Workshops to capture users, flows and constraints.' },
      { title: 'Architecture & Design', time: '2-3 weeks', text: 'System design, data models and UX prototypes.' },
      { title: 'Sprint Planning', time: '1 week', text: 'Backlog, milestones and release plan.' },
      { title: 'Development Sprints', time: '8-16 weeks', text: 'Bi-weekly demos and continuous integration.' },
      { title: 'Testing & QA', time: '2-3 weeks', text: 'Unit, integration, performance and security testing.' },
      { title: 'Deployment & DevOps', time: '1-2 weeks', text: 'CI/CD, monitoring and documentation.' },
    ],
    tools: ['React', 'Node.js', 'TypeScript', 'Python', 'PostgreSQL', 'MongoDB', 'AWS', 'Docker', 'Kubernetes', 'GraphQL', 'Redis'],
    faqs: [
      ['What technologies do you specialize in?', 'We are technology-agnostic, with core expertise in React, Node.js, Python and cloud platforms such as AWS and GCP.'],
      ['How do you handle project management?', 'Agile/Scrum with two-week sprints and regular demos, so you are involved at every step.'],
      ['Do you offer fixed-price or hourly contracts?', 'Both. Fixed-price for well-defined scope, hourly or retainer for ongoing work.'],
      ['Can you take over an existing project?', 'Yes. We start with a code audit, then plan the path forward.'],
    ],
  },
  {
    slug: 'branding', num: '04', title: 'Branding', icon: Palette,
    short: 'Logos, visual identity and brand guidelines that make you unforgettable.',
    eyebrow: 'Tell Your Story Visually', tagline: 'Unforgettable brand identities.',
    intro: [
      'A brand is more than a logo. We uncover what makes you different and express it through a cohesive identity people remember.',
      'Strategy, logo, colour, type and collateral come together in a system that stays consistent everywhere you show up.',
    ],
    bullets: ['Logo design', 'Brand guidelines', 'Visual identity', 'Brand strategy', 'Packaging design'],
    cardStats: [['150+', 'Brands'], ['12', 'Awards']],
    stats: [['150+', 'Brands Created'], ['12', 'Design Awards'], ['95%', 'Client Retention'], ['200%', 'Brand Recall Increase']],
    features: [
      { title: 'Strategic Foundation', text: 'Positioning and personality defined before pixels.', icon: Compass },
      { title: 'Distinctive Identity', text: 'Visuals that stand apart in a crowded market.', icon: Sparkles },
      { title: 'Consistent Experience', text: 'One voice and look across every touchpoint.', icon: Layers },
      { title: 'Emotional Connection', text: 'Stories that make customers care.', icon: Heart },
      { title: 'Future-Proof Design', text: 'Timeless systems that grow with you.', icon: Gem },
      { title: 'Versatile Assets', text: 'Ready-to-use files for print, digital and social.', icon: Palette },
    ],
    steps: [
      { title: 'Brand Discovery', time: '1-2 weeks', text: 'Workshops on values, audience and ambition.' },
      { title: 'Strategy & Positioning', time: '1-2 weeks', text: 'Your unique place in the market.' },
      { title: 'Visual Exploration', time: '2 weeks', text: 'Moodboards and creative directions.' },
      { title: 'Identity Design', time: '3-4 weeks', text: 'Logo, colour, type and visual elements.' },
      { title: 'Brand Guidelines', time: '1-2 weeks', text: 'The rulebook that keeps you consistent.' },
      { title: 'Asset Creation', time: '2-3 weeks', text: 'Business cards, letterheads, social templates.' },
    ],
    tools: ['Adobe Creative Suite', 'Figma', 'Sketch', 'After Effects', 'Blender', 'Brand Strategy Frameworks'],
    faqs: [
      ["What's included in a branding package?", 'Brand strategy, logo with variations, colour palette, typography, visual elements, guidelines and core collateral such as business cards, letterhead and social templates.'],
      ['How many logo concepts will I see?', 'Typically three distinct concepts, followed by two to three rounds of revisions.'],
      ['Do you do brand refreshes?', 'Yes, from a full rebrand to modernising your existing identity.'],
      ['What if I only need a logo?', 'We offer standalone logo design, though we recommend a full brand system for consistency.'],
    ],
  },
  {
    slug: 'marketing-strategy', num: '05', title: 'Marketing Strategy', icon: BarChart3,
    short: 'Research, dashboards, KPIs and ML forecasting that turn data into a clear growth plan.',
    eyebrow: 'Vision Into Action', tagline: 'A clear plan backed by real data.',
    intro: [
      'Great marketing starts with the right strategy. We analyse your market, customers and competitors to build a roadmap that is focused and measurable.',
      'Business analytics, AI dashboards and automated reporting keep everyone aligned on what is working.',
    ],
    bullets: ['Market research', 'Competitive analysis', 'Campaign planning', 'Performance tracking', 'Growth consulting'],
    cardStats: [['250%', 'Growth'], ['80+', 'Clients']],
    stats: [['80+', 'Strategies Delivered'], ['250%', 'Avg. Revenue Growth'], ['20+', 'Client Industries'], ['90%', 'Implementation Rate']],
    features: [
      { title: 'Clear Direction', text: 'Everyone knows the goal and the path to reach it.', icon: Compass },
      { title: 'Data-Driven Insights', text: 'Decisions grounded in research, not guesswork.', icon: LineChart },
      { title: 'Resource Optimization', text: 'Budget and effort focused where returns are highest.', icon: Gauge },
      { title: 'Competitive Advantage', text: 'Positioning that wins against your rivals.', icon: Award },
      { title: 'Measurable Goals', text: 'KPIs and dashboards to track every milestone.', icon: Target },
      { title: 'Scalable Framework', text: 'A strategy that evolves as you grow.', icon: TrendingUp },
    ],
    steps: [
      { title: 'Situation Analysis', time: '2-3 weeks', text: 'Where you are today, in detail.' },
      { title: 'Customer Research', time: '2-3 weeks', text: 'Who buys, why, and what they need.' },
      { title: 'Goal Setting', time: '1 week', text: 'Ambitious, measurable objectives.' },
      { title: 'Strategy Development', time: '2-3 weeks', text: 'Channels, messaging and priorities.' },
      { title: 'Implementation Roadmap', time: '1-2 weeks', text: 'A step-by-step action plan.' },
      { title: 'Performance Framework', time: '1 week', text: 'KPIs, dashboards and review cadence.' },
    ],
    tools: ['Market Research Tools', 'Analytics Platforms', 'CRM Systems', 'Competitive Intelligence', 'Survey Tools', 'Data Visualization'],
    faqs: [
      ["What's the difference between strategy and execution?", 'Strategy is the what and why; execution is the how. We can deliver either, or both together.'],
      ['How often should strategy be updated?', 'We recommend a full annual review with quarterly check-ins.'],
      ['Do you provide ongoing strategic support?', 'Yes, through monthly or quarterly retainers.'],
      ['What industries do you work with?', 'B2B and B2C across technology, e-commerce, healthcare, finance, education and more.'],
    ],
  },
]

// Home page service cards (6, including mobile + analytics as on the original site)
export const HOME_SERVICES = [
  { title: 'Software Development', icon: Code2, to: '/services/software-development', text: 'Custom software built for your workflow.', points: ['Custom software', 'Cloud-ready architectures', 'Agile delivery'] },
  { title: 'Digital Marketing', icon: Megaphone, to: '/services/digital-marketing', text: 'Campaigns that turn attention into revenue.', points: ['SEO & content', 'Performance tracking', 'Omni-channel campaigns'] },
  { title: 'Mobile App Development', icon: Smartphone, to: '/services/software-development', text: 'Native-feel apps for iOS and Android.', points: ['iOS & Android', 'App store support', 'Offline access'] },
  { title: 'Website Design', icon: Monitor, to: '/services/website-design', text: 'Fast, beautiful, conversion-first websites.', points: ['Responsive designs', 'SEO-optimised structure', 'Fast loading'] },
  { title: 'Business & Analytics', icon: BarChart3, to: '/services/marketing-strategy', text: 'AI dashboards that make data actionable.', points: ['Dashboards & KPIs', 'ML forecasting', 'Automated reporting'] },
  { title: 'Branding', icon: Palette, to: '/services/branding', text: 'Identities people remember.', points: ['Logo & visual identity', 'Brand guidelines', 'Collateral'] },
]

export const VALUES = [
  { title: 'Innovation', text: 'Cutting-edge solutions', icon: Lightbulb },
  { title: 'Quality', text: 'Excellence in every detail', icon: Gem },
  { title: 'Strategy', text: 'Data-driven approaches', icon: Target },
  { title: 'Results', text: 'Measurable outcomes', icon: TrendingUp },
]

export const ABOUT_VALUES = [
  { title: 'Innovation', text: 'We stay ahead of trends and embrace new technology to keep you ahead too.', icon: Lightbulb },
  { title: 'Passion', text: 'We genuinely care about our work and about every client we partner with.', icon: Heart },
  { title: 'Collaboration', text: 'True partnership, with clients and inside our own team.', icon: Handshake },
  { title: 'Excellence', text: 'We never settle for good enough. Exceptional quality is the standard.', icon: Award },
]

export const TIMELINE = [
  { year: '2020', title: 'Founded', text: 'Started with a vision to transform digital experiences.' },
  { year: '2021', title: 'First 50 Clients', text: 'Reached our first major milestone of happy clients.' },
  { year: '2022', title: 'Team Expansion', text: 'Grew to 25+ digital specialists.' },
  { year: '2023', title: 'International Reach', text: 'Serving clients in 15+ countries.' },
  { year: '2024', title: 'Award Recognition', text: 'Multiple industry awards for excellence.' },
]

// Fallback content: shown if the website database (Supabase, edited at /admin) can't be reached.
export const TEAM_FALLBACK: TeamMember[] = [
  { id: 't266', name: 'Alexandra Chen', role: 'CEO & Founder', bio: '15+ years leading digital innovation.', photo_url: null, linkedin_url: null, sort_order: 0, visible: true },
  { id: 't6397', name: 'Marcus Williams', role: 'Creative Director', bio: 'Award-winning designer crafting visual brand experiences.', photo_url: null, linkedin_url: null, sort_order: 0, visible: true },
  { id: 't2404', name: 'Sarah Johnson', role: 'Head of Strategy', bio: 'Data-driven strategist focused on measurable results.', photo_url: null, linkedin_url: null, sort_order: 0, visible: true },
  { id: 't4434', name: 'David Park', role: 'Lead Developer', bio: 'Full-stack expert in scalable, high-performance apps.', photo_url: null, linkedin_url: null, sort_order: 0, visible: true },
  { id: 't6804', name: 'Emily Rodriguez', role: 'Marketing Manager', bio: 'SEO, PPC and content strategy specialist.', photo_url: null, linkedin_url: null, sort_order: 0, visible: true },
  { id: 't498', name: 'James Liu', role: 'UX Lead', bio: 'Champion of user-centred design.', photo_url: null, linkedin_url: null, sort_order: 0, visible: true },
  { id: 't1631', name: 'Maria Santos', role: 'Project Manager', bio: 'Certified PMP who keeps every launch on track.', photo_url: null, linkedin_url: null, sort_order: 0, visible: true },
  { id: 't4191', name: 'Robert Kim', role: 'Brand Strategist', bio: 'Brand identity and storytelling expert.', photo_url: null, linkedin_url: null, sort_order: 0, visible: true },
]

export const CASE_STUDIES = [
  { slug: 'techflow', category: 'Web Development', client: 'TechFlow Inc.', year: '2024', title: 'TechFlow SaaS Platform', text: 'Complete redesign and rebuild of a B2B SaaS platform.', metrics: [['200%', 'Engagement'], ['45%', 'Less churn'], ['3x', 'Faster loads']], hue: 'from-brand-500/30 to-orange-700/10' },
  { slug: 'greenlife', category: 'Digital Marketing', client: 'GreenLife Organics', year: '2024', title: 'GreenLife E-Commerce', text: 'A campaign that tripled online sales within six months.', metrics: [['3x', 'Online sales'], ['500%', 'Organic traffic'], ['150K', 'New followers']], hue: 'from-emerald-500/25 to-teal-700/10' },
  { slug: 'finova', category: 'Software Development', client: 'Finova Solutions', year: '2023', title: 'Finova Banking App', text: 'Secure mobile banking used by 500K+ people.', metrics: [['500K+', 'Active users'], ['4.8', 'Store rating'], ['99.9%', 'Uptime']], hue: 'from-sky-500/25 to-indigo-700/10' },
  { slug: 'nextgen', category: 'Branding', client: 'NextGen Dynamics', year: '2023', title: 'NextGen Rebrand', text: 'A full brand transformation for entering new markets.', metrics: [['40%', 'More enterprise leads'], ['2x', 'Recognition'], ['60%', 'Better perception']], hue: 'from-fuchsia-500/25 to-purple-700/10' },
  { slug: 'cloudbase', category: 'Marketing Strategy', client: 'CloudBase Technologies', year: '2024', title: 'CloudBase Market Entry', text: 'Go-to-market plan for a cloud startup.', metrics: [['$5M', 'Year-1 revenue'], ['200+', 'Enterprise clients'], ['#1', 'In niche']], hue: 'from-cyan-500/25 to-blue-700/10' },
]

export const BLOG = [
  { slug: 'top-web-design-trends-2024', category: 'Design', title: 'Top Web Design Trends to Watch', author: 'Marcus Williams', read: '5 min', excerpt: 'Bold typography, immersive motion and the trends shaping the modern web.' },
  { slug: 'seo-strategies-for-startups', category: 'Marketing', title: 'SEO Strategies That Actually Work for Startups', author: 'Sarah Johnson', read: '7 min', excerpt: 'Practical, budget-friendly ways to win organic traffic early.' },
  { slug: 'building-scalable-applications', category: 'Development', title: 'Building Scalable Web Applications: A Complete Guide', author: 'David Park', read: '10 min', excerpt: 'Architecture decisions that let your product grow without rewrites.' },
  { slug: 'brand-identity-importance', category: 'Branding', title: 'Why Brand Identity Matters More Than Ever', author: 'Robert Kim', read: '6 min', excerpt: 'In a crowded market, a strong identity is your unfair advantage.' },
  { slug: 'social-media-marketing-tips', category: 'Marketing', title: '10 Social Media Marketing Tips', author: 'Emily Rodriguez', read: '8 min', excerpt: 'Tactics to grow engagement and turn followers into customers.' },
  { slug: 'ux-design-principles', category: 'Design', title: 'Essential UX Design Principles Every Designer Should Know', author: 'James Liu', read: '6 min', excerpt: 'The fundamentals behind interfaces people love to use.' },
]

export const JOBS = [
  { title: 'Senior Frontend Developer', dept: 'Engineering', location: 'Bangalore, India', type: 'Full-time' },
  { title: 'Digital Marketing Specialist', dept: 'Marketing', location: 'Remote', type: 'Full-time' },
  { title: 'UI/UX Designer', dept: 'Design', location: 'Bangalore, India', type: 'Full-time' },
  { title: 'Project Manager', dept: 'Operations', location: 'Bangalore, India', type: 'Full-time' },
]

export const TESTIMONIALS_FALLBACK: Testimonial[] = [
  { id: 'q1', quote: 'StepStones transformed our digital presence completely. Their team understood our vision and delivered beyond expectations.', name: 'Sarah Johnson', role: 'CEO, TechFlow Inc.', photo_url: null, rating: 5, sort_order: 1, visible: true },
]

export const STATS_FALLBACK: Stat[] = [
  { id: 's1', value: '1,350+', label: 'Campaigns Run', sort_order: 1, visible: true },
  { id: 's2', value: '43+', label: 'Happy Clients', sort_order: 2, visible: true },
  { id: 's3', value: '4,400+', label: 'Content Pieces', sort_order: 3, visible: true },
  { id: 's4', value: '25,000+', label: 'Leads Generated', sort_order: 4, visible: true },
]

export const CLIENTS = ['TechFlow', 'GreenLife', 'Finova', 'NextGen', 'CloudBase']

export const CONTACT_FAQS: [string, string][] = [
  ['How long does a typical project take?', 'A website usually takes 4-8 weeks; larger software projects take 3-6 months.'],
  ['What is your pricing structure?', 'Project-based. After a free consultation we send a detailed proposal.'],
  ['Do you offer ongoing support?', 'Yes, we offer maintenance and support packages after launch.'],
  ['How do we get started?', 'Fill in the form or give us a call, and we will schedule a free consultation.'],
]

export const SERVICE_OPTIONS = ['Website Design', 'Digital Marketing', 'Software Development', 'Mobile App Development', 'Branding', 'Marketing Strategy', 'Business & Analytics', 'Other']
