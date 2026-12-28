import Image from 'next/image';
import Link from 'next/link';
import { Shield, Target, Award, ArrowRight, Clock, MapPin } from 'lucide-react';
import { getSiteConfig, getFeaturedProducts } from '@/lib/data';
import ProductCard from '@/components/ProductCard';
import Hero from '@/components/Hero';

export const dynamic = "force-dynamic";

const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=3371+Morgantown+Rd+Mohnton+PA+19540';

export const metadata = {
  title: "Premium Firearms, Ammunition & Gunsmithing in Mohnton, PA",
  description: "Kurtz Mill Munitions is now open in Mohnton, PA for firearms, precision ammo, and expert gunsmithing. Walk-ins welcome Tue/Thu/Fri 5–8PM & Sat 10AM–6PM.",
  alternates: {
    canonical: '/',
  }
};

export default async function Home() {
  const config = await getSiteConfig();
  const featuredProducts = await getFeaturedProducts();

  return (
    <div className="flex flex-col w-full">
      <Hero />

      {/* Stats / Features */}
      <section className="bg-neutral-900 border-y border-white/5 py-12">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-[var(--primary)]/10 rounded-lg border border-[var(--primary)]/15">
              <Shield className="text-[var(--primary)]" size={24} />
            </div>
            <div>
              <h3 className="font-bold uppercase text-sm tracking-wider">Quality Focused</h3>
              <p className="text-muted-foreground text-xs uppercase tracking-widest mt-1">Excellence in every detail</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="p-3 bg-[var(--primary)]/10 rounded-lg border border-[var(--primary)]/15">
              <Target className="text-[var(--primary)]" size={24} />
            </div>
            <div>
              <h3 className="font-bold uppercase text-sm tracking-wider">Expert Knowledge</h3>
              <p className="text-muted-foreground text-xs uppercase tracking-widest mt-1">Industry expert guidance</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="p-3 bg-[var(--primary)]/10 rounded-lg border border-[var(--primary)]/15">
              <Award className="text-[var(--primary)]" size={24} />
            </div>
            <div>
              <h3 className="font-bold uppercase text-sm tracking-wider">Premium Quality</h3>
              <p className="text-muted-foreground text-xs uppercase tracking-widest mt-1">Only the best brands in stock</p>
            </div>
          </div>
        </div>
      </section>

      {/* About / Shop Showcase Section */}
      <section className="py-24 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-16 items-center">
        <div className="order-2 lg:order-1">
          <h2 className="text-xs font-bold uppercase tracking-[0.3em] text-[var(--primary)] mb-4">
            Our Story
          </h2>
          <h3 className="text-3xl sm:text-4xl font-bold mb-8 uppercase tracking-tight">
            Built on Integrity and Precision
          </h3>
          <div className="space-y-5 text-muted-foreground leading-relaxed">
            <p>{config.about_text}</p>
            <p>
              Based in Mohnton, PA, we proudly serve customers in Birdsboro, Reading, Pottstown, West Chester, and throughout Berks and Chester Counties.
            </p>
            <p>
              Whether you are a first-time owner or a seasoned competitive shooter, we are here to provide
              the tools and knowledge you need to succeed. Our mission is to support the 2nd Amendment
              through education, safety, and quality gear in our local community.
            </p>
          </div>

          {/* Open Hours Card */}
          <div className="mt-8 p-5 sm:p-6 rounded-2xl bg-neutral-900/90 border border-[var(--primary)]/25 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[var(--primary)]">
                <Clock size={14} /> Shop Now Open
              </span>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-white hover:text-[var(--primary)] transition-colors"
              >
                <MapPin size={13} className="text-[var(--primary)]" />
                Get Directions
              </a>
            </div>
            <div className="text-sm text-white font-semibold">
              Tue / Thu / Fri: 5–8PM &nbsp;|&nbsp; Sat: 10AM–6PM
            </div>
            <div className="text-xs text-muted-foreground">
              Sun after 12PM, Mon / Wed after 4PM by appointment &bull; 3371 Morgantown Rd, Mohnton, PA 19540
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-6">
            <Link
              href="/contact"
              className="flex items-center gap-2 font-bold uppercase tracking-widest text-sm hover:text-[var(--primary)] transition-colors group"
            >
              Visit or contact us <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        <div className="relative aspect-[4/3] sm:aspect-square order-1 lg:order-2 rounded-2xl overflow-hidden shadow-2xl border border-white/10 group">
          <Image
            src="/images/shop-interior.jpg"
            alt="Inside the Kurtz Mill Munitions shop in Mohnton, PA"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-center group-hover:scale-[1.03] transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
          <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-2xl pointer-events-none" />
          <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
            <div>
              <span className="inline-block px-2.5 py-1 rounded-full bg-[var(--primary)] text-black text-[10px] font-black uppercase tracking-widest mb-2">
                Now Open
              </span>
              <p className="text-white font-bold text-sm sm:text-base leading-tight">
                Stop In &amp; Check Out Our Showroom
              </p>
              <p className="text-neutral-300 text-xs mt-0.5">
                3371 Morgantown Rd, Mohnton, PA 19540
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-neutral-950 py-24 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="text-xs font-bold uppercase tracking-[0.3em] text-[var(--primary)] mb-4">
                Products
              </h2>
              <h3 className="text-4xl font-bold uppercase tracking-tight">
                Featured Inventory
              </h3>
            </div>
            <Link href="/ammunition" className="btn-secondary text-sm">
              View All Products
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.length > 0 ? (
              featuredProducts.map((product) => (
                <ProductCard key={product.slug} item={product} />
              ))
            ) : (
              <p className="text-muted-foreground">No featured products available at the moment.</p>
            )}
          </div>
        </div>
      </section>

      {/* Services CTA */}
      <section className="py-24 bg-[var(--primary)] text-black">
         <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-12">
            <div className="max-w-2xl text-center md:text-left">
               <h2 className="text-4xl font-black uppercase tracking-tighter mb-4 leading-none">
                  Need Professional Services?
               </h2>
               <p className="text-lg font-medium opacity-80">
                  From deep cleaning and optics mounting to complete custom builds, our expert, one-on-one service has you covered.
               </p>
            </div>
            <Link href="/services" className="bg-black text-white px-8 py-4 rounded-md font-black uppercase tracking-widest hover:scale-105 transition-transform shrink-0">
               Explore Services
            </Link>
         </div>
      </section>
    </div>
  );
}
