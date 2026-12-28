"use client";

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Menu, X, Phone, MapPin, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Ammunition', href: '/ammunition' },
  { name: 'Parts & Accessories', href: '/parts' },
  { name: 'Used Firearms', href: '/used-firearms' },
  { name: 'Services', href: '/services' },
  { name: 'Merch', href: '/merch' },
  { name: 'Contact', href: '/contact' },
];

const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=3371+Morgantown+Rd+Mohnton+PA+19540';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="sticky top-0 inset-x-0 z-50 w-full">
      {/* Shop Now Open Announcement Bar */}
      <div className="bg-[var(--primary)] text-black border-b border-black/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex flex-col lg:flex-row items-center justify-center lg:justify-between gap-1.5 lg:gap-4 text-center lg:text-left">
          <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-0.5 text-[11px] sm:text-xs font-extrabold uppercase tracking-wider">
            <span className="inline-flex items-center gap-1.5 bg-black text-[var(--primary)] px-2.5 py-0.5 rounded-full text-[10px] sm:text-[11px] tracking-widest shrink-0">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--primary)] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--primary)]" />
              </span>
              Shop Now Open!
            </span>
            <span className="inline-flex items-center gap-1.5 font-bold normal-case tracking-normal text-[11px] sm:text-xs">
              <Clock size={13} className="shrink-0 opacity-80 hidden sm:inline" />
              <span>
                <strong className="uppercase tracking-wide">Hours:</strong> Tue/Thu/Fri 5–8PM | Sat 10AM–6PM
              </span>
            </span>
            <span className="hidden xl:inline opacity-40">•</span>
            <span className="font-semibold normal-case tracking-normal text-[10px] sm:text-[11px] opacity-90">
              Sun after 12PM, Mon/Wed after 4PM by appointment
            </span>
          </div>

          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-bold tracking-wide hover:underline underline-offset-2 shrink-0 opacity-90 hover:opacity-100 transition-opacity"
          >
            <MapPin size={12} className="shrink-0" />
            <span>3371 Morgantown Rd, Mohnton, PA 19540</span>
          </a>
        </div>
      </div>

      {/* Main Navigation */}
      <nav
        className={`w-full transition-all duration-300 border-b ${
          scrolled
            ? 'bg-black/90 backdrop-blur-xl border-white/10 py-2.5 shadow-2xl shadow-black/50'
            : 'bg-black/80 backdrop-blur-md border-white/5 py-3.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center gap-4">
          <Link href="/" className="flex items-center shrink-0">
            <img
              src="/images/logo.png?v=4"
              alt="Kurtz Mill Munitions"
              className="h-11 md:h-12 w-auto mix-blend-screen"
              style={{ filter: 'contrast(1.08) brightness(1.03)' }}
            />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-5 xl:gap-7">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-xs xl:text-[13px] font-medium uppercase tracking-widest text-neutral-200 hover:text-[var(--primary)] transition-colors whitespace-nowrap"
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="hidden lg:flex items-center shrink-0">
            <a
              href="tel:+16108027359"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white border border-white/15 hover:border-[var(--primary)] hover:text-[var(--primary)] px-3.5 py-2 rounded-md transition-colors whitespace-nowrap"
            >
              <Phone size={14} className="text-[var(--primary)]" />
              (610) 802-7359
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            className="lg:hidden text-white p-1"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
              className="absolute top-full left-0 w-full bg-black/95 backdrop-blur-xl border-b border-white/10 lg:hidden shadow-2xl"
            >
              <div className="flex flex-col p-6 gap-5">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="text-base font-medium uppercase tracking-widest hover:text-[var(--primary)] transition-colors"
                  >
                    {link.name}
                  </Link>
                ))}
                <div className="flex flex-col gap-3 pt-4 border-t border-white/10">
                  <a
                    href="tel:+16108027359"
                    className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[var(--primary)]"
                  >
                    <Phone size={16} /> (610) 802-7359
                  </a>
                  <a
                    href={MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-xs text-muted-foreground hover:text-white"
                  >
                    <MapPin size={15} className="text-[var(--primary)] shrink-0" />
                    3371 Morgantown Rd, Mohnton, PA 19540
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
