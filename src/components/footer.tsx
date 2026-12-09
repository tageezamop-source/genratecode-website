import Link from "next/link";
import LogoMark from "@/components/logo-mark";
import { Mail, MapPin, Phone } from "lucide-react";
import { InstagramIcon, LinkedInIcon, TwitterIcon } from "@/components/icons";
import { serviceLinks, siteConfig } from "@/lib/site-config";

const footerColumns = [
  {
    title: "Services",
    links: serviceLinks.map((s) => ({ label: s.label, href: s.href })),
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Case Studies", href: "/case-studies" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="container-max grid gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <Link href="/" className="inline-flex items-center gap-2.5">
            <LogoMark size={28} />
            <span className="font-display text-base font-bold text-foreground">Genrate Code</span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
            {siteConfig.tagline}
          </p>
          <div className="mt-6 flex items-center gap-1 -ml-2.5">
            <a
              href={siteConfig.social.twitter}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Twitter"
              className="flex h-11 w-11 items-center justify-center text-muted-foreground transition-colors hover:text-accent"
            >
              <TwitterIcon size={17} />
            </a>
            <a
              href={siteConfig.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-11 w-11 items-center justify-center text-muted-foreground transition-colors hover:text-accent"
            >
              <LinkedInIcon size={17} />
            </a>
            <a
              href={siteConfig.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex h-11 w-11 items-center justify-center text-muted-foreground transition-colors hover:text-accent"
            >
              <InstagramIcon size={17} />
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              aria-label="Email"
              className="flex h-11 w-11 items-center justify-center text-muted-foreground transition-colors hover:text-accent"
            >
              <Mail size={17} />
            </a>
          </div>
        </div>

        {footerColumns.map((col) => (
          <div key={col.title}>
            <p className="bracket-label">{col.title}</p>
            <ul className="mt-4 space-y-3">
              {col.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="container-max flex flex-col items-start justify-between gap-3 border-t border-border px-6 py-6 sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-5 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <Phone size={13} /> {siteConfig.phoneDisplay}
          </span>
          <a
            href={siteConfig.address.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 transition-colors hover:text-foreground"
          >
            <MapPin size={13} aria-hidden="true" /> {siteConfig.address.display}
          </a>
        </div>
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} Genrate Code. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
