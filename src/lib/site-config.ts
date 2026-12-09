export const siteConfig = {
  name: "Genrate Code",
  url: "https://genratecode.com",
  description:
    "Genrate Code is an AI-powered software development partner helping founders and companies go from ideas to products to scale. MVP development, AI-driven solutions, and scalable software systems. Based in Torrance, California.",
  tagline: "Your AI-powered product design & development partner.",
  phone: "+1-786-655-9396",
  phoneDisplay: "(786) 655-9396",
  email: "hello@genratecode.com",
  address: {
    street: "444 Alaska Ave",
    locality: "Torrance",
    region: "CA",
    regionName: "California",
    postalCode: "90503",
    country: "US",
    // Full one-line address, and the short "city, state" form used in running text.
    display: "444 Alaska Ave, Torrance, CA 90503",
    short: "Torrance, California",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=444%20Alaska%20Ave%2C%20Torrance%2C%20CA%2090503",
  },
  social: {
    twitter: "https://x.com/genratecode",
    twitterHandle: "@genratecode",
    linkedin: "https://linkedin.com/company/genratecode",
    instagram: "https://instagram.com/genratecode",
  },
} as const;

export const navLinks = [
  { label: "Case Studies", href: "/case-studies" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const serviceLinks = [
  {
    label: "AI Automation",
    href: "/services/ai-automation",
    description: "Replace manual processes with AI-driven systems.",
  },
  {
    label: "SaaS MVP Development",
    href: "/services/saas-mvp",
    description: "Validated idea to working product in 4–8 weeks.",
  },
  {
    label: "Internal Tools & Dashboards",
    href: "/services/internal-tools",
    description: "Custom dashboards that replace disconnected tools.",
  },
  {
    label: "View All Services",
    href: "/services",
    description: "The full picture of how we can help.",
  },
] as const;
