import {
  siDocker,
  siExpress,
  siFigma,
  siGit,
  siGithub,
  siJavascript,
  siLangchain,
  siLanggraph,
  siMongodb,
  siNestjs,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siPython,
  siQdrant,
  siReact,
  siRedis,
  siStripe,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siVercel,
  type SimpleIcon,
} from "simple-icons";
import {
  Binary,
  Bot,
  Cloud,
  KeyRound,
  Layers,
  Library,
  Network,
  RefreshCw,
  ScanSearch,
  Server,
  ShieldCheck,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

// A technology shows a brand logo when one exists, otherwise a general icon.
export type Tech = { name: string; brand: SimpleIcon } | { name: string; icon: LucideIcon };

export type TechGroup = { title: string; note: string; items: Tech[] };

export const techGroups: TechGroup[] = [
  {
    title: "Frontend & Design",
    note: "Fast, accessible interfaces",
    items: [
      { name: "TypeScript", brand: siTypescript },
      { name: "JavaScript", brand: siJavascript },
      { name: "React", brand: siReact },
      { name: "Next.js", brand: siNextdotjs },
      { name: "Tailwind CSS", brand: siTailwindcss },
      { name: "Figma", brand: siFigma },
    ],
  },
  {
    title: "Backend & APIs",
    note: "Secure, documented services",
    items: [
      { name: "Node.js", brand: siNodedotjs },
      { name: "Express.js", brand: siExpress },
      { name: "NestJS", brand: siNestjs },
      { name: "Python", brand: siPython },
      { name: "REST APIs", icon: Network },
      { name: "JWT Auth", icon: KeyRound },
      { name: "OAuth", icon: ShieldCheck },
    ],
  },
  {
    title: "AI Engineering",
    note: "Agents and search that use your data",
    items: [
      { name: "OpenAI GPT-4", icon: Sparkles },
      { name: "LangChain", brand: siLangchain },
      { name: "LangGraph", brand: siLanggraph },
      { name: "Agentic AI", icon: Bot },
      { name: "RAG", icon: Library },
      { name: "Embeddings", icon: Binary },
      { name: "Semantic Search", icon: ScanSearch },
      { name: "Multimodal AI", icon: Layers },
    ],
  },
  {
    title: "Databases",
    note: "Reliable storage and vector search",
    items: [
      { name: "PostgreSQL", brand: siPostgresql },
      { name: "MongoDB", brand: siMongodb },
      { name: "Qdrant", brand: siQdrant },
      { name: "Supabase", brand: siSupabase },
      { name: "Redis", brand: siRedis },
    ],
  },
  {
    title: "Cloud, DevOps & Payments",
    note: "Shipped, monitored and billed",
    items: [
      { name: "Docker", brand: siDocker },
      { name: "Git", brand: siGit },
      { name: "GitHub", brand: siGithub },
      { name: "CI/CD", icon: RefreshCw },
      { name: "AWS", icon: Cloud },
      { name: "Vercel", brand: siVercel },
      { name: "VPS Deployment", icon: Server },
      { name: "Stripe Connect", brand: siStripe },
    ],
  },
];

