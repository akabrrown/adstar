import Link from "next/link";
import { LucideIcon } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-100 text-ink py-10 border-t border-gray-200">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 px-4">
        {/* Brand column */}
        <div className="space-y-4">
          <Link href="/" className="inline-block">
            <img src="/logo.jpeg" alt="ADSTAR GH" className="h-12 w-auto object-contain" />
          </Link>
          <p className="text-ink-muted">Ghana's Intelligent Outdoor Advertising Network</p>
          <div className="flex space-x-4 mt-2">
            {/* Social icons placeholders */}
            <Link href="#" aria-label="Facebook" className="hover:text-brand-orange-light">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.988H7.898v-2.89h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562v1.875h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/></svg>
            </Link>
            <Link href="#" aria-label="Twitter" className="hover:text-brand-orange-light">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.3 4.3 0 001.88-2.38 8.59 8.59 0 01-2.73 1.04 4.28 4.28 0 00-7.3 3.9A12.14 12.14 0 013 4.93a4.27 4.27 0 001.33 5.71 4.24 4.24 0 01-1.94-.54v.05a4.28 4.28 0 003.44 4.19 4.3 4.3 0 01-1.94.07 4.28 4.28 0 003.99 2.97A8.58 8.58 0 012 19.54a12.1 12.1 0 006.56 1.92c7.88 0 12.2-6.53 12.2-12.2 0-.19-.01-.38-.02-.57A8.73 8.73 0 0024 5.55a8.5 8.5 0 01-2.54.7z"/></svg>
            </Link>
            <Link href="#" aria-label="Instagram" className="hover:text-brand-orange-light">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M7 2C4.23858 2 2 4.23858 2 7v10c0 2.7614 2.23858 5 5 5h10c2.7614 0 5-2.2386 5-5V7c0-2.76142-2.2386-5-5-5H7zm0 2h10c1.6569 0 3 1.34315 3 3v10c0 1.6569-1.3431 3-3 3H7c-1.65685 0-3-1.3431-3-3V7c0-1.65685 1.34315-3 3-3zm5 3a5 5 0 100 10 5 5 0 000-10zm0 2a3 3 0 110 6 3 3 0 010-6zm4.5-3a1.5 1.5 0 100 3 1.5 1.5 0 000-3z"/></svg>
            </Link>
          </div>
        </div>
        {/* Platform column */}
        <div className="space-y-2">
          <h4 className="font-semibold mb-2">Platform</h4>
          <ul className="space-y-1">
            <li><Link href="/" className="hover:text-brand-orange-light">Home</Link></li>
            <li><Link href="/how-it-works" className="hover:text-brand-orange-light">How It Works</Link></li>
            <li><Link href="/billboards" className="hover:text-brand-orange-light">Browse Billboards</Link></li>
            <li><Link href="/pricing" className="hover:text-brand-orange-light">Pricing</Link></li>
          </ul>
        </div>
        {/* Company column */}
        <div className="space-y-2">
          <h4 className="font-semibold mb-2">Company</h4>
          <ul className="space-y-1">
            <li><Link href="/about" className="hover:text-brand-orange-light">About</Link></li>
            <li><Link href="/blog" className="hover:text-brand-orange-light">Blog</Link></li>
            <li><Link href="/contact" className="hover:text-brand-orange-light">Contact</Link></li>
            <li><Link href="/faq" className="hover:text-brand-orange-light">FAQ</Link></li>
          </ul>
        </div>
        {/* For Owners column */}
        <div className="space-y-2">
          <h4 className="font-semibold mb-2">For Owners</h4>
          <ul className="space-y-1">
            <li><Link href="/for-owners" className="hover:text-brand-orange-light">List Your Billboard</Link></li>
            <li><Link href="/owner-portal" className="hover:text-brand-orange-light">Owner Portal Login</Link></li>
            <li><Link href="/partnership" className="hover:text-brand-orange-light">Partnership Models</Link></li>
          </ul>
        </div>
      </div>
      <div className="mt-8 text-center text-ink-muted text-sm">
        © 2025 Adstar GH. All rights reserved. • <Link href="/privacy" className="hover:text-brand-orange-light">Privacy Policy</Link> • <Link href="/terms" className="hover:text-brand-orange-light">Terms of Service</Link>
      </div>
    </footer>
  );
}
