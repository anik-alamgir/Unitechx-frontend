import {
  Globe, Smartphone, Palette, Layers, BrainCircuit, Cloud, Plug, Settings,
  LifeBuoy, Users, Zap, ShieldCheck, Server, Workflow, BarChart3, RadioTower,
  UsersRound, Lock, TrendingUp, Search, MonitorSmartphone, Moon, Languages,
  CreditCard, Database, Activity, Headphones, GitBranch, Wrench, Sparkles,
} from "lucide-react";
import type {
  ServiceItem, FeatureItem, TestimonialItem, ProjectItem, PricingPlan,
  BlogPost, JobOpening, FAQItem, TeamMember, TimelineItem, StatItem,
} from "@/types";

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Features", href: "/features" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Pricing", href: "/pricing" },
  { label: "Blog", href: "/blog" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

export const SERVICES: ServiceItem[] = [
  {
    slug: "web-development",
    title: "Web Development",
    description: "Custom, high-performance websites and web apps built with modern frameworks.",
    icon: Globe,
    benefits: ["SEO-friendly architecture", "Blazing fast load times", "Pixel-perfect UI"],
    process: ["Discovery", "Design", "Development", "QA & Launch"],
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    description: "Native and cross-platform mobile apps that feel premium on every device.",
    icon: Smartphone,
    benefits: ["iOS & Android coverage", "Smooth animations", "Offline-first support"],
    process: ["Research", "Prototyping", "Build", "App Store Launch"],
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    description: "Human-centered design systems that turn complex products into delightful experiences.",
    icon: Palette,
    benefits: ["User research driven", "Design systems", "Accessibility first"],
    process: ["Research", "Wireframes", "Visual Design", "Usability Testing"],
  },
  {
    slug: "saas-development",
    title: "SaaS Development",
    description: "End-to-end SaaS platforms with billing, auth, and multi-tenant architecture.",
    icon: Layers,
    benefits: ["Subscription billing", "Multi-tenancy", "Scalable infra"],
    process: ["Strategy", "MVP Build", "Iteration", "Scale"],
  },
  {
    slug: "ai-solutions",
    title: "AI Solutions",
    description: "Custom AI integrations, automation, and intelligent features for your product.",
    icon: BrainCircuit,
    benefits: ["LLM integrations", "Workflow automation", "Predictive analytics"],
    process: ["Use-case Mapping", "Model Selection", "Integration", "Monitoring"],
  },
  {
    slug: "cloud-solutions",
    title: "Cloud Solutions",
    description: "Reliable, secure, and scalable cloud infrastructure tailored to your needs.",
    icon: Cloud,
    benefits: ["Auto-scaling", "Cost optimization", "High availability"],
    process: ["Audit", "Architecture", "Migration", "Optimization"],
  },
  {
    slug: "api-development",
    title: "API Development",
    description: "Robust, well-documented APIs that connect your entire product ecosystem.",
    icon: Plug,
    benefits: ["REST & GraphQL", "Versioned endpoints", "Rate limiting & security"],
    process: ["Spec Design", "Build", "Testing", "Documentation"],
  },
  {
    slug: "devops",
    title: "DevOps",
    description: "CI/CD pipelines and infrastructure automation for fast, reliable releases.",
    icon: Settings,
    benefits: ["Zero-downtime deploys", "Automated pipelines", "Monitoring & alerts"],
    process: ["Assessment", "Pipeline Setup", "Automation", "Continuous Improvement"],
  },
  {
    slug: "maintenance-support",
    title: "Maintenance & Support",
    description: "Ongoing support to keep your product secure, fast, and up to date.",
    icon: LifeBuoy,
    benefits: ["24/7 monitoring", "Regular updates", "Bug-fix SLAs"],
    process: ["Audit", "Plan", "Support", "Report"],
  },
  {
    slug: "dedicated-developers",
    title: "Dedicated Developers",
    description: "Hire vetted, dedicated engineers who integrate directly into your team.",
    icon: Users,
    benefits: ["Flexible engagement", "Senior talent only", "Seamless onboarding"],
    process: ["Requirements", "Matching", "Onboarding", "Ongoing Collaboration"],
  },
];

export const FEATURES: FeatureItem[] = [
  { title: "AI Powered Solutions", description: "Smart automation embedded into your workflows.", icon: BrainCircuit },
  { title: "Modern UI/UX", description: "Interfaces crafted for clarity and delight.", icon: Sparkles },
  { title: "Lightning Fast Performance", description: "Optimized for speed at every layer.", icon: Zap },
  { title: "Secure Architecture", description: "Security built in from day one.", icon: ShieldCheck },
  { title: "Cloud Infrastructure", description: "Reliable, scalable cloud-native deployments.", icon: Server },
  { title: "API Integration", description: "Seamless connections across your ecosystem.", icon: Plug },
  { title: "Automation", description: "Eliminate repetitive manual work.", icon: Workflow },
  { title: "Analytics Dashboard", description: "Real-time insight into what matters.", icon: BarChart3 },
  { title: "Real-time Updates", description: "Live data synced across every client.", icon: RadioTower },
  { title: "Team Collaboration", description: "Built-in tools for teams to work together.", icon: UsersRound },
  { title: "Enterprise Security", description: "Compliance-ready, enterprise-grade protection.", icon: Lock },
  { title: "Scalability", description: "Grows with you from MVP to millions of users.", icon: TrendingUp },
  { title: "SEO Optimization", description: "Built to rank, not just to look good.", icon: Search },
  { title: "Mobile Responsive", description: "Flawless experiences on every screen size.", icon: MonitorSmartphone },
  { title: "Dark Mode Ready", description: "Architected for effortless theming.", icon: Moon },
  { title: "Multi-language Support", description: "Reach global audiences natively.", icon: Languages },
  { title: "Payment Integration", description: "Secure, flexible payment processing.", icon: CreditCard },
  { title: "CRM Integration", description: "Connect customer data across tools.", icon: Database },
  { title: "CMS Integration", description: "Manage content without touching code.", icon: Layers },
  { title: "Database Optimization", description: "Faster queries, lower costs.", icon: Database },
  { title: "Performance Monitoring", description: "Catch issues before users do.", icon: Activity },
  { title: "24/7 Support", description: "Always-on assistance when you need it.", icon: Headphones },
  { title: "Continuous Deployment", description: "Ship safely, multiple times a day.", icon: GitBranch },
  { title: "Version Control", description: "Full history and rollback confidence.", icon: GitBranch },
  { title: "Custom Development", description: "Tailored solutions, built around you.", icon: Wrench },
];

export const TESTIMONIALS: TestimonialItem[] = [
  { name: "Sarah Mitchell", role: "CEO", company: "Northwind Labs", quote: "UNITECH transformed our product into something our users genuinely love using every day.", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop" },
  { name: "James Carter", role: "CTO", company: "Flowbase", quote: "The level of polish and engineering rigor from this team is rare. True partners, not vendors.", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop" },
  { name: "Aiko Tanaka", role: "Product Lead", company: "Skyline App", quote: "From design to deployment, every milestone was delivered on time and beyond expectations.", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop" },
  { name: "Daniel Osei", role: "Founder", company: "Verdant", quote: "Our platform scaled from zero to 50k users without a single architecture rewrite.", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop" },
];

export const PROJECTS: ProjectItem[] = [
  { title: "Flowbase CRM", category: "SaaS", description: "A modern CRM platform for fast-growing sales teams.", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop", tech: ["Next.js", "PostgreSQL", "Stripe"], link: "#" },
  { title: "Skyline Mobile Banking", category: "Mobile App", description: "A secure, delightful banking experience for iOS and Android.", image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&h=600&fit=crop", tech: ["React Native", "Node.js", "AWS"], link: "#" },
  { title: "Verdant Analytics", category: "AI Solutions", description: "Predictive analytics dashboard for sustainability teams.", image: "https://images.unsplash.com/photo-1551288049-b1bbb6dee9d2?w=800&h=600&fit=crop", tech: ["Python", "TensorFlow", "Next.js"], link: "#" },
  { title: "Northwind Marketplace", category: "Web Development", description: "A scalable B2B marketplace with real-time inventory.", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop", tech: ["Next.js", "GraphQL", "Redis"], link: "#" },
];

export const PRICING_PLANS: PricingPlan[] = [
  { name: "Starter", monthlyPrice: 49, yearlyPrice: 470, description: "For small projects and early-stage startups.", features: ["1 active project", "Basic support", "Monthly reporting", "Core integrations"] },
  { name: "Professional", monthlyPrice: 149, yearlyPrice: 1430, description: "For growing teams that need more power.", features: ["5 active projects", "Priority support", "Weekly reporting", "Advanced integrations", "Dedicated Slack channel"], highlighted: true },
  { name: "Enterprise", monthlyPrice: 399, yearlyPrice: 3830, description: "For organizations with complex needs.", features: ["Unlimited projects", "24/7 dedicated support", "Custom SLAs", "Enterprise security", "Dedicated account manager"] },
];

export const BLOG_POSTS: BlogPost[] = [
  { slug: "scaling-saas-architecture", title: "5 Lessons from Scaling a SaaS Architecture to 1M Users", excerpt: "What we learned rebuilding infrastructure under real production load.", category: "Engineering", date: "May 2, 2026", readTime: "6 min", image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=600&fit=crop" },
  { slug: "ai-product-design", title: "Designing AI Features Users Actually Trust", excerpt: "Practical patterns for transparent, trustworthy AI UX.", category: "Design", date: "April 18, 2026", readTime: "5 min", image: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&h=600&fit=crop" },
  { slug: "devops-best-practices", title: "Modern DevOps Practices for Small Engineering Teams", excerpt: "How lean teams ship like enterprises without enterprise headcount.", category: "DevOps", date: "March 30, 2026", readTime: "7 min", image: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=800&h=600&fit=crop" },
  { slug: "mobile-performance", title: "The Hidden Costs of Slow Mobile Apps", excerpt: "Why performance is a product feature, not an afterthought.", category: "Mobile", date: "March 12, 2026", readTime: "4 min", image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=600&fit=crop" },
];

export const BLOG_CATEGORIES = ["All", "Engineering", "Design", "DevOps", "Mobile"];

export const JOB_OPENINGS: JobOpening[] = [
  { title: "Senior Frontend Engineer", department: "Engineering", location: "Remote", type: "Full-time" },
  { title: "Product Designer", department: "Design", location: "Remote", type: "Full-time" },
  { title: "DevOps Engineer", department: "Engineering", location: "Hybrid", type: "Full-time" },
  { title: "AI Engineer", department: "Engineering", location: "Remote", type: "Contract" },
  { title: "Customer Success Manager", department: "Operations", location: "Remote", type: "Full-time" },
];

export const FAQS: FAQItem[] = [
  { question: "What is your typical project timeline?", answer: "Most projects range from 6 to 16 weeks depending on scope, with clear milestones agreed upfront." },
  { question: "Do you offer ongoing support after launch?", answer: "Yes, we offer flexible maintenance and support plans tailored to your product's needs." },
  { question: "Can you work with our existing tech stack?", answer: "Absolutely. We regularly integrate with existing codebases, infrastructure, and internal tools." },
  { question: "How do you handle project pricing?", answer: "We offer both fixed-scope and dedicated-team pricing models depending on your project type." },
  { question: "Do you sign NDAs?", answer: "Yes, we're happy to sign an NDA before any detailed discussion of your project." },
];

export const TEAM: TeamMember[] = [
  { name: "Olivia Bennett", role: "CEO & Co-Founder", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop" },
  { name: "Marcus Lee", role: "CTO & Co-Founder", image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&h=400&fit=crop" },
  { name: "Priya Nair", role: "Head of Design", image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&h=400&fit=crop" },
  { name: "Tomas Vargas", role: "Head of Engineering", image: "https://images.unsplash.com/photo-1556157382-97eda2d62296?w=400&h=400&fit=crop" },
];

export const TIMELINE: TimelineItem[] = [
  { year: "2018", title: "UNITECH Founded", description: "Started as a 3-person studio building websites for local businesses." },
  { year: "2020", title: "First Enterprise Client", description: "Delivered our first large-scale SaaS platform for an enterprise client." },
  { year: "2022", title: "50+ Projects Delivered", description: "Expanded the team and crossed 50 successful product launches." },
  { year: "2024", title: "AI Practice Launched", description: "Built a dedicated AI solutions team for clients across industries." },
  { year: "2026", title: "Global Reach", description: "Now serving clients across 20+ countries with a fully remote team." },
];

export const STATS: StatItem[] = [
  { label: "Projects Delivered", value: 180, suffix: "+" },
  { label: "Happy Clients", value: 120, suffix: "+" },
  { label: "Team Members", value: 45, suffix: "+" },
  { label: "Years of Experience", value: 8, suffix: "+" },
];

export const TRUSTED_COMPANIES = [
  "Northwind", "Flowbase", "Skyline", "Verdant", "Brightline", "Cobalt", "Marigold", "Lumen",
];

export const AWARDS = [
  { title: "Best SaaS Agency 2025", org: "Global Tech Awards" },
  { title: "Top Web Development Firm", org: "Clutch.co" },
  { title: "Excellence in UI/UX Design", org: "Awwwards" },
  { title: "Fastest Growing Agency", org: "Inc. 5000" },
];

export const VALUES = [
  { title: "Craftsmanship", description: "We obsess over the details others overlook." },
  { title: "Transparency", description: "Clear communication, honest timelines, no surprises." },
  { title: "Ownership", description: "We treat every project like it's our own product." },
  { title: "Curiosity", description: "We stay ahead of the curve so our clients don't have to." },
];

export const WHY_CHOOSE_US = [
  "Senior engineers only, no junior outsourcing",
  "Transparent fixed or flexible pricing",
  "Dedicated project manager on every engagement",
  "Post-launch support included as standard",
];

export const BENEFITS = [
  "Competitive salary & equity", "Remote-first culture", "Flexible working hours",
  "Annual learning budget", "Health & wellness stipend", "Quarterly team retreats",
];

export const HIRING_PROCESS = [
  { step: "Apply", description: "Submit your application and portfolio." },
  { step: "Screen", description: "A short call with our talent team." },
  { step: "Interview", description: "Technical or design interview with the team." },
  { step: "Offer", description: "We move fast — offers within days, not weeks." },
];
