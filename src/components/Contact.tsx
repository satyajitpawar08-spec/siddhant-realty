import { motion } from 'framer-motion';
import { Phone, MessageCircle, Mail, MapPin, Clock, Navigation } from 'lucide-react';
import { Reveal, SectionHeading } from '@/components/ui';
import { CONTACT } from '@/data';

const items = [
  { icon: Phone, label: 'Phone', value: CONTACT.phone, href: `tel:${CONTACT.phone.replace(/\s/g, '')}` },
  { icon: MessageCircle, label: 'WhatsApp', value: CONTACT.whatsapp, href: `https://wa.me/${CONTACT.whatsapp.replace(/[^0-9]/g, '')}` },
  { icon: Mail, label: 'Email', value: CONTACT.email, href: `mailto:${CONTACT.email}` },
  { icon: MapPin, label: 'Office', value: CONTACT.office, href: '#contact' },
];

export function Contact() {
  return (
    <section id="contact" className="relative py-24 md:py-32 bg-navy-gradient overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-20 right-20 w-72 h-72 rounded-full bg-gold-500/10 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6">
        <SectionHeading
          light
          small="Contact Us"
          title={
            <>
              Get in <span className="text-gold-gradient">Touch</span>
            </>
          }
          subtitle="Have a question or ready to start your property journey? We’re here to help you every step of the way."
        />

        {/* Contact cards */}
        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((item, i) => (
            <Reveal key={item.label} delay={i * 0.1}>
              <motion.a
                href={item.href}
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="group block h-full p-7 rounded-2xl glass-dark hover:border-gold-400/50 transition-all duration-300 text-center"
              >
                <div className="w-14 h-14 mx-auto rounded-xl bg-gold-gradient/20 border border-gold-400/30 flex items-center justify-center group-hover:bg-gold-gradient transition-all duration-300 group-hover:rotate-6">
                  <item.icon className="w-7 h-7 text-gold-400 group-hover:text-navy-900 transition-colors" />
                </div>
                <div className="mt-4 font-btn text-xs uppercase tracking-wider text-gold-400">
                  {item.label}
                </div>
                <div className="mt-1.5 text-white font-heading font-semibold text-sm break-words">
                  {item.value}
                </div>
              </motion.a>
            </Reveal>
          ))}
        </div>

        {/* Hours + Map */}
        <div className="mt-10 grid lg:grid-cols-3 gap-6">
          {/* Hours card */}
          <Reveal>
            <div className="h-full p-8 rounded-3xl glass-dark flex flex-col justify-center">
              <div className="flex items-center gap-3">
                <Clock className="w-7 h-7 text-gold-400" />
                <h3 className="font-heading font-bold text-xl text-white">Working Hours</h3>
              </div>
              <div className="mt-6 space-y-3">
                <div className="flex justify-between items-center pb-3 border-b border-white/10">
                  <span className="text-white/70 font-btn text-sm">Monday - Saturday</span>
                  <span className="text-gold-300 font-btn font-semibold text-sm">9:00 AM - 7:00 PM</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-white/70 font-btn text-sm">Sunday</span>
                  <span className="text-red-400/80 font-btn font-semibold text-sm">Closed</span>
                </div>
              </div>
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=Otur+Junnar+Pune+Maharashtra+412409`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-gold-gradient text-navy-900 font-btn font-semibold text-sm hover:shadow-gold transition-all"
              >
                <Navigation className="w-4 h-4" /> Get Directions
              </a>
            </div>
          </Reveal>

          {/* Map */}
          <Reveal delay={0.15} className="lg:col-span-2">
            <div className="h-full rounded-3xl overflow-hidden shadow-luxury min-h-[320px]">
              <iframe
                title="Siddhant Realty location map - Otur, Junnar, Pune, Maharashtra"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3755.1!2d73.98!3d19.38!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDIyJzQ4LjAiTiA3M8KwNTgnNDguMCJF!5e0!3m2!1sen!2sin!4v1700000000000"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '320px' }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
