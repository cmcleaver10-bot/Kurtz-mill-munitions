"use client";

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, MapPin } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-[78vh] flex flex-col items-center justify-center pt-10 pb-20 md:pt-14 md:pb-24 overflow-hidden bg-[#050505]">
      {/* Seamless layered ambient backdrop */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 62% 56% at 50% 42%, rgba(129, 138, 94, 0.22) 0%, rgba(129, 138, 94, 0.06) 46%, rgba(5, 5, 5, 0) 76%)',
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'radial-gradient(rgba(255,255,255,0.6) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#171717] via-[#0d0d0d]/70 to-transparent" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full flex flex-col items-center text-center">
        {/* Seamless blended logo (no hard rectangular box) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="relative w-full max-w-[300px] sm:max-w-[390px] md:max-w-[460px] lg:max-w-[500px] mb-6 flex items-center justify-center mx-auto"
        >
          <div
            className="pointer-events-none absolute inset-[-18%] rounded-full"
            style={{
              background:
                'radial-gradient(circle at 50% 46%, rgba(129, 138, 94, 0.2) 0%, rgba(129, 138, 94, 0.05) 45%, transparent 72%)',
              filter: 'blur(28px)',
            }}
          />
          <img
            src="/images/logo.png?v=4"
            alt="Kurtz Mill Munitions LLC — Where tradition meets readiness"
            className="relative z-10 w-full h-auto object-contain select-none mix-blend-screen"
            style={{
              filter: 'contrast(1.08) brightness(1.04)',
              WebkitMaskImage:
                'radial-gradient(ellipse 76% 76% at 50% 49%, #000 58%, transparent 100%)',
              maskImage:
                'radial-gradient(ellipse 76% 76% at 50% 49%, #000 58%, transparent 100%)',
            }}
          />
        </motion.div>

        {/* Areas Served */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.7 }}
          className="mt-2 mb-10 flex flex-col items-center w-full px-4"
        >
          <span className="text-[var(--primary)] font-black uppercase tracking-[0.45em] text-[11px] md:text-xs mb-4 opacity-90">
            Areas Served
          </span>
          <div className="flex flex-wrap justify-center items-center gap-x-6 sm:gap-x-8 gap-y-3 max-w-3xl mx-auto">
            {['Mohnton', 'Birdsboro', 'Reading', 'Pottstown', 'West Chester'].map((city, i) => (
              <span
                key={city}
                className="text-[var(--primary)] text-[11px] md:text-[13px] uppercase tracking-[0.22em] font-black flex items-center"
              >
                {city}
                {i < 4 && (
                  <span className="hidden md:block ml-8 w-1.5 h-1.5 rounded-full bg-[var(--primary)]/50 shadow-[0_0_8px_var(--primary)]/40" />
                )}
              </span>
            ))}
          </div>
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.7 }}
          className="flex flex-col items-center gap-5"
        >
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/ammunition"
              className="btn-primary px-8 py-3.5 text-xs min-w-[210px] gap-2"
            >
              Shop Inventory Catalog
              <ArrowRight size={15} />
            </Link>
            <Link
              href="/services"
              className="btn-secondary px-8 py-3.5 text-xs min-w-[210px] bg-white/5 hover:bg-white/10 border-white/15"
            >
              Our Professional Services
            </Link>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-[var(--primary)] transition-colors tracking-wide"
          >
            <MapPin size={14} className="text-[var(--primary)]" />
            <span>Visit our open storefront in Mohnton, PA</span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
