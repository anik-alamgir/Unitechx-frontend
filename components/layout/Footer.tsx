import Link from "next/link";
import { NAV_LINKS } from "@/constants/data";
import { Twitter, Linkedin, Github, Instagram, Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-text-primary text-white">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div>
          <Link href="/" className="text-xl font-bold tracking-tight">
            UNI<span className="text-primary-300">TECH</span>
          </Link>
          <p className="mt-4 text-sm text-gray-400 leading-relaxed">
            Premium software products for ambitious companies. Web, mobile, AI, and cloud.
          </p>
          <div className="flex gap-3 mt-6">
            {[Twitter, Linkedin, Github, Instagram].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center hover:bg-primary hover:border-primary transition-colors"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold mb-4 text-gray-300">Navigation</h4>
          <ul className="space-y-3">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-sm text-gray-400 hover:text-primary-300 transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold mb-4 text-gray-300">Resources</h4>
          <ul className="space-y-3 text-sm text-gray-400">
            <li><Link href="/blog" className="hover:text-primary-300">Blog</Link></li>
            <li><Link href="/careers" className="hover:text-primary-300">Careers</Link></li>
            <li><Link href="/portfolio" className="hover:text-primary-300">Case Studies</Link></li>
            <li><Link href="/pricing" className="hover:text-primary-300">Pricing</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold mb-4 text-gray-300">Contact</h4>
          <ul className="space-y-3 text-sm text-gray-400">
            <li className="flex items-center gap-2"><Mail className="w-4 h-4" /> hello@unitech.com</li>
            <li className="flex items-center gap-2"><Phone className="w-4 h-4" /> +1 (555) 010-2030</li>
            <li className="flex items-center gap-2"><MapPin className="w-4 h-4" /> San Francisco, CA</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-6">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} UNITECH. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-primary-300">Privacy Policy</Link>
            <Link href="#" className="hover:text-primary-300">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
