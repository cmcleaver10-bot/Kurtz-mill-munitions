import { Mail, Phone, MapPin, Clock, ExternalLink } from 'lucide-react';
import ContactForm from '@/components/ContactForm';
import { getSiteConfig } from '@/lib/data';

const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=3371+Morgantown+Rd+Mohnton+PA+19540';

export const metadata = {
  title: "Contact Kurtz Mill Munitions | Mohnton, PA Gun Shop",
  description: "Visit our open gun shop in Mohnton, PA. Hours: Tue/Thu/Fri 5–8PM, Sat 10AM–6PM. Sun after 12PM & Mon/Wed after 4PM by appointment. Serving Berks & Chester Counties.",
};

export default async function ContactPage() {
  const config = await getSiteConfig();

  return (
    <div className="pt-14 md:pt-20 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block px-3 py-1 rounded-full bg-[var(--primary)]/15 border border-[var(--primary)]/30 text-[var(--primary)] text-[11px] font-black uppercase tracking-widest mb-4">
            Shop Now Open
          </span>
          <h1 className="text-4xl md:text-5xl font-bold uppercase tracking-tight mb-4">
            Contact Us
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Located in Mohnton, PA, we proudly serve Birdsboro, Reading, and the surrounding communities. Stop by during open hours or reach out for expert assistance with firearms, ammunition, or gunsmithing services.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-8">
            <div className="p-8 bg-neutral-900 border border-white/5 rounded-2xl">
              <h3 className="text-xl font-bold uppercase tracking-tight mb-8">Shop Information</h3>

              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="p-3 bg-[var(--primary)]/10 rounded-lg shrink-0 h-fit">
                    <MapPin className="text-[var(--primary)]" size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-xs uppercase tracking-widest text-muted-foreground mb-1">Our Location</h4>
                    <a
                      href={MAPS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm leading-relaxed hover:text-[var(--primary)] transition-colors inline-flex items-start gap-1.5"
                    >
                      <span>{config.address}</span>
                      <ExternalLink size={13} className="shrink-0 mt-1 opacity-70" />
                    </a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="p-3 bg-[var(--primary)]/10 rounded-lg shrink-0 h-fit">
                    <Phone className="text-[var(--primary)]" size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-xs uppercase tracking-widest text-muted-foreground mb-1">Phone Number</h4>
                    <a
                      href="tel:+16108027359"
                      className="text-sm leading-relaxed hover:text-[var(--primary)] transition-colors"
                    >
                      {config.phone}
                    </a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="p-3 bg-[var(--primary)]/10 rounded-lg shrink-0 h-fit">
                    <Mail className="text-[var(--primary)]" size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-xs uppercase tracking-widest text-muted-foreground mb-1">Email Address</h4>
                    <a
                      href={`mailto:${config.email}`}
                      className="text-sm leading-relaxed hover:text-[var(--primary)] transition-colors break-all"
                    >
                      {config.email}
                    </a>
                  </div>
                </div>

                <div className="flex gap-4 border-t border-white/5 pt-6">
                  <div className="p-3 bg-[var(--primary)]/10 rounded-lg shrink-0 h-fit">
                    <Clock className="text-[var(--primary)]" size={20} />
                  </div>
                  <div className="w-full">
                    <h4 className="font-bold text-xs uppercase tracking-widest text-[var(--primary)] mb-2">Shop Hours — Now Open</h4>
                    <div className="text-sm space-y-2.5">
                      <div className="flex justify-between gap-2 pb-2 border-b border-white/5">
                        <span className="text-muted-foreground">Tue / Thu / Fri</span>
                        <span className="text-white font-bold whitespace-nowrap">5:00 – 8:00 PM</span>
                      </div>
                      <div className="flex justify-between gap-2 pb-2 border-b border-white/5">
                        <span className="text-muted-foreground">Saturday</span>
                        <span className="text-white font-bold whitespace-nowrap">10:00 AM – 6:00 PM</span>
                      </div>
                      <div className="pt-1 space-y-1.5 text-xs">
                        <p className="uppercase tracking-widest font-bold text-[var(--primary)]">By Appointment</p>
                        <div className="flex justify-between gap-2 text-neutral-300">
                          <span>Sunday</span>
                          <span className="font-semibold">After 12:00 PM</span>
                        </div>
                        <div className="flex justify-between gap-2 text-neutral-300">
                          <span>Mon / Wed</span>
                          <span className="font-semibold">After 4:00 PM</span>
                        </div>
                      </div>
                      <div className="pt-3 border-t border-white/5 text-xs text-muted-foreground">
                        <p className="mb-1">For appointments, call/text <a href="tel:+16108027359" className="text-white hover:text-[var(--primary)] font-semibold">610-802-7359</a> or email <a href="mailto:Kurtzmillmunitions@gmail.com" className="text-white hover:text-[var(--primary)] font-semibold break-all">Kurtzmillmunitions@gmail.com</a>.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="p-8 md:p-12 bg-neutral-900 border border-white/5 rounded-2xl h-full">
              <h3 className="text-2xl font-bold uppercase tracking-tight mb-8">Send a Message</h3>
              <ContactForm />
            </div>
          </div>
        </div>

        {/* Embedded Google Map */}
        <div className="mt-16 rounded-2xl border border-white/10 overflow-hidden bg-neutral-900 relative">
          <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 border-b border-white/5 bg-neutral-900">
            <div className="flex items-center gap-3">
              <MapPin className="text-[var(--primary)] shrink-0" size={20} />
              <div>
                <h3 className="font-bold uppercase tracking-tight text-sm">Find Our Shop</h3>
                <p className="text-xs text-muted-foreground">3371 Morgantown Rd, Mohnton, PA 19540</p>
              </div>
            </div>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline py-2 px-4 text-xs gap-2"
            >
              Open in Google Maps
              <ExternalLink size={14} />
            </a>
          </div>
          <div className="h-[380px] w-full relative">
            <iframe
              title="Kurtz Mill Munitions Location Map"
              src="https://maps.google.com/maps?q=3371%20Morgantown%20Rd,%20Mohnton,%20PA%2019540&t=&z=14&ie=UTF8&iwloc=&output=embed"
              className="w-full h-full border-0 grayscale invert contrast-[0.9] opacity-85 hover:opacity-100 transition-opacity duration-300"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </div>
  );
}
