import type { CaseStudy } from "@/components/sections/case-study-card";

export const caseStudies: CaseStudy[] = [
  {
    tag: "AI Fitness Platform",
    title: "FITCORE",
    summary:
      "A gym platform that puts AI diet and workout plans, memberships, trainer hiring and gym announcements in one member account.",
    metrics: ["AI Diet & Workouts", "3 Membership Plans", "Trainer Hiring", "Live"],
    challenge:
      "A gym was running memberships, trainer bookings and member updates through separate, manual channels. Members had no single place to see their plan, find a trainer or get a plan that fit their body and goals, and staff had no simple way to approve cash payments or broadcast news.",
    solution:
      "One web platform with a single member account. FitCore AI chats about gym questions and builds a diet and exercise plan from the member's profile, keeping a history of past chats. Members see their plan, price and renewal date, buy a plan and pay cash at the gym (it activates once an admin approves), browse trainers by specialization and weekly availability, and read priority-sorted gym announcements with pinned items on top. Body metrics, fitness goal and emergency contact live on their profile.",
    results:
      "FitCore is live in production. Members get personalized plans, a clear view of their membership and direct trainer hiring in one place, while the gym runs plan approvals and announcements from the same system.",
    tech: ["Next.js", "React", "AI Chat", "Admin Approvals"],
    url: "fitcore.umerhassan.site",
    image: "/projects/fitcore.webp",
  },
  {
    tag: "E-commerce",
    title: "MYTHPETS",
    summary:
      "An online store for Adopt Me pets and items with live stock, cart and checkout, and in-game delivery by a real trader.",
    metrics: ["Live Stock", "In-Game Delivery", "3-Step Checkout", "Live"],
    challenge:
      "Buying in-game items is a trust problem. Players worry about scams and about being asked for their Roblox login, prices are unclear, and listings are often out of stock by the time a buyer replies.",
    solution:
      "A store built around trust and speed. Every listed pet and item shows its price, the discount and an in-stock status up front, and stock is live, so nothing is listed that can't be delivered. Buyers add pets to a cart, check out securely and get an order confirmation straight away, then a trader arranges the trade and hands the pet over inside Adopt Me. The store never asks for a Roblox password. Featured pets, high-tier collections and a reviews page help buyers choose.",
    results:
      "MythPets is live with a simple three-step flow, pick a pet, check out, meet in-game, and clear trust signals on every page.",
    tech: ["Next.js", "React", "Cart & Checkout", "Live Inventory"],
    url: "mythpets.com",
    image: "/projects/mythpets.webp",
  },
  {
    tag: "Email Marketing SaaS",
    title: "SENDIO",
    summary:
      "A full email marketing platform with a campaign builder, contact lists, analytics, A/B testing and Stripe billing.",
    metrics: ["10,000+ Emails/Month", "A/B Testing", "Stripe Billing", "Live"],
    challenge:
      "Small teams wanted to send and measure email campaigns without stitching together separate tools for lists, design, testing, reporting and payments.",
    solution:
      "A single SaaS product covering the whole loop: a campaign builder, contact list management, analytics, A/B testing, and subscription billing through Stripe so customers can sign up and pay on their own.",
    results:
      "Sendio launched live and was sending 10,000+ emails a month from day one.",
    tech: ["SaaS", "Stripe", "Analytics", "A/B Testing"],
    image: "/projects/sendio.webp",
  },
  {
    tag: "AI B2B Lead Generation",
    title: "GTM OUTBOUND",
    summary:
      "An AI-powered outbound engine that replaced 3 manual SDRs with personalized email, CRM sync and automated follow-ups.",
    metrics: ["Replaces 3 SDRs", "GPT-4 Emails", "HubSpot Sync", "Live"],
    challenge:
      "Outbound prospecting depended on several people writing and following up on emails by hand, which was slow, inconsistent and hard to scale.",
    solution:
      "An outbound engine that writes personalized emails with GPT-4, syncs every contact and reply with HubSpot CRM, and runs automated follow-up sequences without manual chasing.",
    results:
      "The system does the work of three manual SDRs, with every lead and conversation tracked in the CRM.",
    tech: ["GPT-4", "HubSpot CRM", "Automation", "Email Sequences"],
    image: "/projects/gtm-outbound.webp",
  },
  {
    tag: "Wellness & Health",
    title: "KITO HEALTH",
    summary:
      "A wellness platform for healthy-living education with content delivery, community features and health tracking.",
    metrics: ["Content Platform", "Community", "Health Tracking", "Live"],
    challenge:
      "A wellness brand needed one secure place to teach healthy living, build a community and let people track their progress, and it had to grow without being rebuilt.",
    solution:
      "A scalable, secure platform that delivers educational content, supports community features and includes health tracking, built on an architecture that can take on more users and content over time.",
    results: "Kito Health is live, giving its audience education, community and tracking in one product.",
    tech: ["Web App", "Secure Architecture", "Content Delivery", "Community"],
    image: "/projects/kito-health.webp",
  },
  {
    tag: "Healthcare Education",
    title: "DEFEAT DIABETES",
    summary:
      "An awareness and education platform for diabetes prevention, with community engagement and accessible content.",
    metrics: ["Prevention Content", "Community", "Program Promotion", "Live"],
    challenge:
      "A diabetes-prevention organization needed to reach many people with clear, trustworthy information and to promote its programs and community.",
    solution:
      "An education platform that delivers accessible content at scale, promotes the organization's programs and gives its community a place to engage.",
    results: "Defeat Diabetes is live, with prevention content and programs available to anyone who visits.",
    tech: ["Web Platform", "Accessibility", "Content Delivery", "Community"],
    image: "/projects/defeat-diabetes.webp",
  },
  {
    tag: "Analytics & Performance",
    title: "OUTCOMES",
    summary:
      "An enterprise performance platform that turns reporting and analytics into data-driven decisions for teams.",
    metrics: ["Reporting", "Analytics", "Team Insights", "Live"],
    challenge:
      "Teams needed dependable, easy-to-read reporting to understand performance and act on it, instead of piecing numbers together by hand.",
    solution:
      "A reporting and analytics platform with overview dashboards and team views, designed for reliability, scalability and ease of use.",
    results: "Outcomes is live, giving teams clear performance insights from one place.",
    tech: ["Dashboards", "Reporting", "Analytics", "Scalable Backend"],
    image: "/projects/outcomes.webp",
  },
  {
    tag: "Wellness & Bio-Optimization",
    title: "BIOHACKING BESTIE",
    summary:
      "A bio-optimization platform delivering educational content and health-improvement tools with a modern, accessible UX.",
    metrics: ["Education Content", "Health Tools", "Accessible UX", "Live"],
    challenge:
      "Bio-optimization information is scattered and hard to act on. The brand wanted education and practical tools in a fast, accessible product.",
    solution:
      "A platform that pairs educational content with health-improvement tools, built performance-first with accessibility and modern UX at the center.",
    results: "Biohacking Bestie is live, delivering content and tools in one fast, accessible experience.",
    tech: ["Web App", "Performance", "Accessibility", "Modern UX"],
    image: "/projects/biohacking-bestie.webp",
  },
  {
    tag: "Creative Community",
    title: "WXLLSPACE",
    summary:
      "A digital platform for creative content and community engagement, with modern branding and scalable architecture.",
    metrics: ["Content Sharing", "Community", "Brand Identity", "Live"],
    challenge:
      "A creative brand needed a home for its content and community that looked distinctive and could keep growing.",
    solution:
      "A platform for sharing creative content and engaging the community, with modern branding and a future-proof, scalable architecture.",
    results: "Wxllspace is live as a branded home for creators and their audience.",
    tech: ["Web Platform", "Branding", "Content Sharing", "Scalable Architecture"],
    image: "/projects/wxllspace.webp",
  },
  {
    tag: "UI/UX Design",
    title: "GTM OUTBOUND SERVICES",
    summary:
      "Full multi-page marketing website designed for enterprise buyer credibility, with complex content architecture and conversion-focused layout.",
    metrics: ["6 Pages", "4 Weeks", "100% On Brief", "Live"],
    challenge: "GTM Outbound Services needed a complete web presence that could stand up to enterprise-level scrutiny.",
    solution:
      "Full multi-page marketing website designed for enterprise buyer credibility. Complex content architecture covering methodology, case studies, pricing framework, and service pages.",
    results:
      "The website launched with a fully operational enterprise-grade presence — including detailed case studies showing £2.4M+ in pipeline generated for clients.",
    tech: ["Next.js", "React", "Tailwind CSS", "Vercel"],
    url: "gtmoutboundservices.com",
  },
  {
    tag: "AI Powered Solution",
    title: "AI WORKFLOW DASHBOARD",
    summary: "Custom internal dashboard with automated report generation that eliminated 6 hours of weekly manual reporting.",
    metrics: ["6hrs Saved Weekly", "2 Month ROI", "4 Depts Connected", "0 Manual Errors"],
    challenge: "A logistics business with 40+ staff running internal reporting through Excel and manual email chains.",
    solution:
      "Custom internal dashboard connected to existing data sources. Automated report generation — weekly reports now compile in under 3 minutes.",
    results: "6 hours of weekly manual reporting eliminated. Management now has live dashboards accessible from any device.",
    tech: ["Next.js", "Node.js", "PostgreSQL", "AWS", "Python"],
  },
  {
    tag: "MVP Development",
    title: "B2B SAAS PLATFORM",
    summary: "Full SaaS application delivered in 6 weeks. Founder closed first paying customers before investor pitch.",
    metrics: ["6 Weeks", "12 Users at Launch", "$0 Rewrite Needed", "Series A Ready"],
    challenge: "A non-technical founder had a validated B2B subscription platform idea with customer commitments but no product.",
    solution:
      "Full SaaS application with user authentication, Stripe billing, provider and client dashboards with separate permission layers.",
    results:
      "MVP delivered in 6 weeks. Founder closed first paying customers before investor pitch. Series A conversations began with 12 active users.",
    tech: ["Next.js", "Node.js", "PostgreSQL", "Supabase", "Stripe", "AWS"],
  },
];
