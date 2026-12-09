import {
  Bot,
  Cloud,
  Code2,
  LayoutDashboard,
  LifeBuoy,
  Megaphone,
  Paintbrush,
  PhoneCall,
  Plug,
  Rocket,
  Users,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  icon: LucideIcon;
  title: string;
  description: string;
  points: string[];
  link: string;
};

export const services: Service[] = [
  {
    icon: Rocket,
    title: "MVPs & SaaS Products",
    description: "We cut your idea down to the features that matter, get it in front of users fast, and keep improving it with you.",
    points: ["Scoping & feature plan", "Login, payments & subscriptions", "Admin dashboard", "Launch & post-launch support"],
    link: "/services/saas-mvp",
  },
  {
    icon: Code2,
    title: "Custom Software & Apps",
    description: "Software built around how your business actually works, with clean code any engineer can pick up later.",
    points: ["Customer portals & dashboards", "Booking & payment systems", "Web applications", "iOS & Android apps"],
    link: "/contact",
  },
  {
    icon: Bot,
    title: "AI Agents & Automation",
    description: "AI that takes over repetitive calls, replies and data entry, built into the tools you already use.",
    points: ["Voice agents", "Chat assistants trained on your data", "Automated workflows", "AI added to existing software"],
    link: "/services/ai-automation",
  },
  {
    icon: PhoneCall,
    title: "AI Receptionist",
    description: "An AI receptionist that answers calls around the clock for home service and dental teams.",
    points: ["Answers calls 24/7", "Books into your calendar", "Passes emergencies to a human", "Call summaries & confirmation texts"],
    link: "/contact",
  },
  {
    icon: Cloud,
    title: "Cloud & Infrastructure",
    description: "We set up, move and look after the infrastructure your product runs on.",
    points: ["Hosting, domains & SSL", "Automated deployments (CI/CD)", "Monitoring, backups & alerts", "Migrations & cost reviews"],
    link: "/contact",
  },
  {
    icon: LifeBuoy,
    title: "Support & Growth After Launch",
    description: "We keep your product fast, secure and growing, so you never have to hunt for a new developer.",
    points: ["Bug fixes & monitoring", "New features each month", "Performance & security updates", "Monthly support plans"],
    link: "/contact",
  },
  {
    icon: Megaphone,
    title: "Growth & Marketing",
    description: "Get found and launch properly, with engineers making sure the tracking and tech are right.",
    points: ["Technical SEO & site speed", "Product launch marketing", "Social media & content", "Meta & Google ads"],
    link: "/contact",
  },
  {
    icon: Paintbrush,
    title: "UI / UX Design",
    description: "Interfaces that convert, with accessibility and performance built in from day one.",
    points: ["UX design", "UI design", "Prototypes", "Design systems"],
    link: "/contact",
  },
  {
    icon: LayoutDashboard,
    title: "Internal Tools & Dashboards",
    description: "Reporting dashboards, inventory systems and CRM extensions in one place, with real-time data.",
    points: ["Custom dashboards", "Data management tools", "Role-based access", "Performance monitoring"],
    link: "/services/internal-tools",
  },
  {
    icon: Plug,
    title: "API Integrations & Architecture",
    description: "Connect your CRM, finance and operations tools so data flows automatically.",
    points: ["CRM integrations", "Finance platform links", "System architecture", "Data syncing"],
    link: "/contact",
  },
  {
    icon: Users,
    title: "Team Augmentation",
    description: "Senior engineers embedded directly into your team, with the skills you need when you need them.",
    points: ["Hire developers", "Scale your team", "Exact skill matching", "Flexible timing"],
    link: "/contact",
  },
];
