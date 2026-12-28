import Link from 'next/link';
import Image from 'next/image';
import { Mail, Phone, MapPin, Share2, Rss } from 'lucide-react';

const FacebookIcon = ({ size = 18 }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978 1.602 0 2.455.163 2.855.211v3.424h-2.052c-1.423 0-1.782.592-1.782 1.812v2.111h3.79l-.541 3.667h-3.249v7.981H9.101z"/>
  </svg>
);

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/5 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Branding */}
        <div className="flex flex-col gap-6">
          <Link href="/" className="flex items-center">
            <img
              src="/images/logo.png?v=4"
              alt="Kurtz Mill Munitions"
              className="h-16 w-auto mix-blend-screen"
              style={{ filter: 'contrast(1.08) brightness(1.03)' }}
            />
          </Link>
          <p className="text-[var(--primary)] text-xs font-bold uppercase tracking-[0.2em] italic -mt-2">
            Where tradition meets readiness
          </p>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Premium firearms, precision ammunition, and professional services. Dedicated to quality, safety, and excellence.
          </p>
          <div className="flex gap-4">
            <a href="https://www.facebook.com/profile.php?id=61568021815140" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-[var(--primary)] hover:text-black transition-all">
              <FacebookIcon size={18} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-bold uppercase tracking-widest text-sm mb-6">Explore</h4>
          <ul className="flex flex-col gap-4 text-sm text-muted-foreground">
            <li><Link href="/ammunition" className="hover:text-[var(--primary)] transition-colors">Ammunition</Link></li>
            <li><Link href="/parts" className="hover:text-[var(--primary)] transition-colors">Parts & Accessories</Link></li>
            <li><Link href="/used-firearms" className="hover:text-[var(--primary)] transition-colors">Used Firearms</Link></li>
            <li><Link href="/services" className="hover:text-[var(--primary)] transition-colors">Services</Link></li>
            <li><Link href="/merch" className="hover:text-[var(--primary)] transition-colors">Merch</Link></li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h4 className="font-bold uppercase tracking-widest text-sm mb-6">Support</h4>
          <ul className="flex flex-col gap-4 text-sm text-muted-foreground">
            <li><Link href="/contact" className="hover:text-[var(--primary)] transition-colors">Contact Us</Link></li>
            <li><Link href="/faq" className="hover:text-[var(--primary)] transition-colors">FAQs</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="font-bold uppercase tracking-widest text-sm mb-6">Get in Touch</h4>
          <ul className="flex flex-col gap-4 text-sm text-muted-foreground">
            <li className="flex gap-3">
              <MapPin size={18} className="text-[var(--primary)] shrink-0 mt-0.5" />
              <a
                href="https://www.google.com/maps/search/?api=1&query=3371+Morgantown+Rd+Mohnton+PA+19540"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                3371 Morgantown Rd, Mohnton, PA 19540
              </a>
            </li>
            <li className="text-xs leading-relaxed border-l-2 border-[var(--primary)]/50 pl-3 py-0.5 space-y-0.5">
              <p className="text-[var(--primary)] font-bold uppercase tracking-widest">Shop Hours</p>
              <p className="text-neutral-300">Tue/Thu/Fri 5–8PM | Sat 10AM–6PM</p>
              <p className="text-muted-foreground">Sun after 12PM, Mon/Wed after 4PM by appt</p>
            </li>
            <li className="flex gap-3 italic text-xs">
              <Share2 size={14} className="text-[var(--primary)] shrink-0 mt-0.5" />
              <span>Serving Birdsboro, Reading, Pottstown, West Chester &amp; surrounding areas</span>
            </li>
            <li className="flex gap-3">
              <Phone size={18} className="text-[var(--primary)] shrink-0" />
              <a href="tel:+16108027359" className="hover:text-white transition-colors">+1 610-802-7359</a>
            </li>
            <li className="flex gap-3">
              <Mail size={18} className="text-[var(--primary)] shrink-0" />
              <a href="mailto:Kurtzmillmunitions@gmail.com" className="hover:text-white transition-colors break-all">Kurtzmillmunitions@gmail.com</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-muted-foreground uppercase tracking-widest">
        <div className="flex flex-col md:items-start gap-2 text-center md:text-left">
          <span>© {new Date().getFullYear()} Kurtz Mill Munitions LLC. All Rights Reserved.</span>
          <span>Powered By <a href="https://www.ctwebcreation.com" target="_blank" rel="noopener noreferrer" className="text-white hover:text-[var(--primary)] transition-colors">CT Web Creation</a></span>
        </div>
        <div className="flex gap-8 items-center">
          <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
          <Link href="/legal" className="hover:text-white transition-colors">Legal Disclaimer</Link>
          <Link href="/admin" className="text-white/20 hover:text-white/50 transition-colors text-[10px]">Admin</Link>
        </div>
      </div>
    </footer>
  );
}
