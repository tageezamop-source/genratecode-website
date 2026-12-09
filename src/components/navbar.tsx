"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { navLinks, serviceLinks } from "@/lib/site-config";
import { cn } from "@/lib/utils";
import ThemeToggle from "@/components/theme-toggle";
import LogoMark from "@/components/logo-mark";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const [prevPathname, setPrevPathname] = useState(pathname);
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isServicesActive = pathname.startsWith("/services");
  const linkClass = (active: boolean) =>
    cn(
      "rounded-md px-3.5 py-2 text-sm font-medium transition-colors",
      active ? "text-foreground" : "text-muted-foreground hover:text-foreground"
    );

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200",
        scrolled || pathname !== "/" ? "border-border bg-surface/95 backdrop-blur-md" : "border-transparent bg-background/60 backdrop-blur-sm"
      )}
    >
      <div className="container-max flex h-16 items-center justify-between px-6">
        <Link href="/" className="z-10 flex items-center gap-2.5">
          <LogoMark size={28} />
          <span className="font-display text-[15px] font-bold text-foreground">Genrate Code</span>
        </Link>

        <div className="hidden md:flex">
          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuTrigger
                  className={isServicesActive ? "text-foreground" : undefined}
                >
                  Services
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="grid w-[420px] gap-1 p-3">
                    {serviceLinks.map((s) => (
                      <NavigationMenuLink asChild key={s.href}>
                        <Link href={s.href} className="block rounded-lg p-3 transition-colors hover:bg-muted">
                          <p className="text-sm font-semibold text-foreground">{s.label}</p>
                          <p className="mt-0.5 text-xs text-muted-foreground">{s.description}</p>
                        </Link>
                      </NavigationMenuLink>
                    ))}
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              {navLinks.map((link) => (
                <NavigationMenuItem key={link.href}>
                  <NavigationMenuLink asChild>
                    <Link href={link.href} className={linkClass(pathname === link.href)}>
                      {link.label}
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        <div className="flex items-center gap-1.5">
          <ThemeToggle />
          <Link
            href="/contact"
            className="group hidden items-center gap-1.5 rounded-md bg-cta px-4 py-2.5 text-sm font-semibold text-cta-foreground transition-colors hover:bg-cta/90 sm:inline-flex"
          >
            Start a project
            <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className="flex h-11 w-11 items-center justify-center rounded-md text-foreground md:hidden"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-border bg-surface md:hidden"
          >
            <nav className="flex flex-col gap-1 px-6 py-4">
              <p className="mt-2 px-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Services
              </p>
              {serviceLinks.map((s) => (
                <Link
                  key={s.href}
                  href={s.href}
                  className="rounded-md px-1 py-2.5 text-[15px] font-medium text-foreground"
                >
                  {s.label}
                </Link>
              ))}
              <div className="my-2 border-t border-border" />
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-md px-1 py-2.5 text-[15px] font-medium text-foreground"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/contact"
                className="mt-3 inline-flex items-center justify-center gap-1.5 rounded-md bg-cta px-4 py-3 text-sm font-semibold text-cta-foreground"
              >
                Start a project
                <ArrowRight size={15} />
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
