import { BarChart3, Bot, Dumbbell, HeartPulse, Mail, Palette, PawPrint, Stethoscope, Zap, type LucideIcon } from "lucide-react";

export type Project = {
  title: string;
  category: string;
  description: string;
  icon: LucideIcon;
  accent: string;
  url?: string;
};

export const projects: Project[] = [
  {
    title: "FitCore",
    category: "AI Fitness & Gym Platform",
    description:
      "Gym platform with AI diet and workout plans, memberships, trainer hiring with weekly schedules, and gym announcements in one place.",
    icon: Dumbbell,
    accent: "#22c55e",
    url: "https://fitcore.umerhassan.site",
  },
  {
    title: "MythPets",
    category: "Game Pet E-commerce Store",
    description:
      "Online store for Adopt Me pets and items with live stock, cart and checkout, and in-game delivery by a trader.",
    icon: PawPrint,
    accent: "#e11d48",
    url: "https://mythpets.com",
  },
  {
    title: "Sendio",
    category: "Email Marketing SaaS Platform",
    description:
      "Full email marketing SaaS — campaign builder, contact lists, analytics, A/B testing, and Stripe billing. Live and sending 10,000+ emails/month at launch.",
    icon: Mail,
    accent: "#3b82f6",
  },
  {
    title: "GTM Outbound",
    category: "AI B2B Lead Generation",
    description:
      "AI-powered outbound engine replacing 3 manual SDRs. Personalized email via GPT-4, HubSpot CRM sync, and automated follow-up sequences.",
    icon: Bot,
    accent: "#6366f1",
  },
  {
    title: "Kito Health",
    category: "Wellness & Health Platform",
    description:
      "Wellness-focused platform for healthy living education. Scalable secure architecture supporting content delivery, community features, and health tracking.",
    icon: HeartPulse,
    accent: "#34d399",
  },
  {
    title: "Defeat Diabetes",
    category: "Healthcare Education Platform",
    description:
      "Awareness and education platform for diabetes prevention. Community engagement, program promotion, and accessible content delivery at scale.",
    icon: Stethoscope,
    accent: "#f59e0b",
  },
  {
    title: "Outcomes",
    category: "Analytics & Performance Tracking",
    description:
      "Enterprise performance platform enabling data-driven insights through reporting and analytics. Reliability, scalability, and ease of use.",
    icon: BarChart3,
    accent: "#fb923c",
  },
  {
    title: "Biohacking Bestie",
    category: "Wellness & Bio-Optimization",
    description:
      "Bio-optimization platform delivering educational content and health improvement tools. Performance, accessibility, and modern UX first.",
    icon: Zap,
    accent: "#a78bfa",
  },
  {
    title: "Wxllspace",
    category: "Creative Community Platform",
    description:
      "Digital platform for creative content and community engagement. Modern branding, content sharing, and future-proof scalable architecture.",
    icon: Palette,
    accent: "#38bdf8",
  },
];
