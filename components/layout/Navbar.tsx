"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, Globe, Smartphone, Palette, Layers, BrainCircuit, Cloud } from "lucide-react";
import { NAV_LINKS } from "@/constants/data";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const MEGA_SERVICES = [
  { title: "Web Development", icon: Globe, href: "/services#web-development" },
  { title: "Mobile App Development", icon: Smartphone, href: "/services#mobile-app-development" },
  { title: "UI/UX Design", icon: Palette, href: "/services#ui-ux-design" },
  { title: "SaaS Development", icon: Layers, href: "/services#saas-development" },
  { title: "AI Solutions", icon: BrainCircuit, href: "/services#ai-solutions" },
  { title: "Cloud Solutions", icon: Cloud, href: "/services#cloud-solutions" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 w-full z-50 transition-all duration-300",
        scrolled ? "glass shadow-soft py-3" : "bg-transparent py-5"
      )}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold tracking-tight">
          UNI<span className="text-primary">TECH</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) =>
            link.label === "Services" ? (
              <div
                key={link.href}
                className="relative"
                onMouseEnter={() => setMegaOpen(true)}
                onMouseLeave={() => setMegaOpen(false)}
              >
                <button className="flex items-center gap-1 text-sm font-medium text-text-primary hover:text-primary transition-colors">
                  {link.label} <ChevronDown className="w-3.5 h-3.5" />
                </button>
                <AnimatePresence>
                  {megaOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-[520px] p-4 rounded-xl2 glass shadow-soft-lg grid grid-cols-2 gap-2"
                    >
                      {MEGA_SERVICES.map((s) => (
                        <Link
                          key={s.title}
                          href={s.href}
                          className="flex items-center gap-3 p-3 rounded-xl2 hover:bg-primary-50 transition-colors"
                        >
                          <div className="w-9 h-9 rounded-full bg-primary-50 flex items-center justify-center">
                            <s.icon className="w-4 h-4 text-primary" />
                          </div>
                          <span className="text-sm font-medium">{s.title}</span>
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-text-primary hover:text-primary transition-colors"
              >
                {link.label}
              </Link>
            )
          )}
        </nav>

        <div className="hidden lg:block">
          <Button href="/contact" size="sm">Get Started</Button>
        </div>

        <button className="lg:hidden" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden glass mt-2 overflow-hidden"
          >
            <div className="flex flex-col gap-4 px-6 py-6">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-sm font-medium text-text-primary hover:text-primary"
                >
                  {link.label}
                </Link>
              ))}
              <Button href="/contact" size="sm" className="w-full">Get Started</Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
