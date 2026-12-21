import { Building2, Facebook, Instagram, Linkedin, MessageCircle, ArrowUp } from 'lucide-react';
import { NAV_LINKS, SERVICES, CONTACT } from '@/data';

export function Footer() {
  return (
    <footer className="bg-navy-950 text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-gold-gradient flex items-center justify-center">
                <Building2 className="w-6 h-6 text-navy-900" />
              </div>
              <div className="leading-tight">
                <div className="font-heading font-bold text-lg">Siddhant Realty</div>
                <div className="font-btn text-[10px] tracking-[0.25em] uppercase text-gold-400">
                  & Developers
                </div>
              </div>
            </div>
            <p className="mt-5 text-white/60 text-sm leading-relaxed">
              Trusted real estate, expert vastu consultation and quality construction services
              across Maharashtra since 2004. Building trust, one property at a time.
            </p>
            <div className="mt-6 flex gap-3">
              {[
                { icon: Facebook, href: '#', label: 'Facebook' },
                { icon: Instagram, href: '#', label: 'Instagram' },
                { icon: Linkedin, href: '#', label: 'LinkedIn' },
                {
                  icon: MessageCircle,
                  href: `https://wa.me/${CONTACT.whatsapp.replace(/[^0-9]/g, '')}`,
                  label: 'WhatsApp',
                },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-10 h-10 rounded-xl bg-white/5 hover:bg-gold-gradient flex items-center justify-center transition-all duration-300 hover:-translate-y-1"
                >
                  <s.icon className="w-5 h-5 text-white/70 hover:text-navy-900 transition-colors" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-heading font-bold text-lg text-gold-400">Quick Links</h3>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/60 hover:text-gold-300 text-sm font-body transition-colors inline-flex items-center gap-2 group"
                  >
                    <span className="w-0 h-px bg-gold-400 group-hover:w-4 transition-all duration-300" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-heading font-bold text-lg text-gold-400">Our Services</h3>
            <ul className="mt-5 space-y-3">
              {SERVICES.slice(0, 6).map((s) => (
                <li key={s.title}>
                  <a
                    href="#services"
                    className="text-white/60 hover:text-gold-300 text-sm font-body transition-colors"
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading font-bold text-lg text-gold-400">Contact</h3>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="text-white/60">{CONTACT.office}</li>
              <li>
                <a href={`tel:${CONTACT.phone.replace(/\s/g, '')}`} className="text-white/60 hover:text-gold-300 transition-colors">
                  {CONTACT.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${CONTACT.email}`} className="text-white/60 hover:text-gold-300 transition-colors break-all">
                  {CONTACT.email}
                </a>
              </li>
              <li className="text-white/60">{CONTACT.hours}</li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/50 text-sm font-body text-center sm:text-left">
            © 2026 Siddhant Realty &amp; Developers. All Rights Reserved.
          </p>
          <a
            href="#home"
            className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 hover:bg-gold-gradient text-white/70 hover:text-navy-900 font-btn text-sm font-medium transition-all duration-300"
          >
            Back to Top
            <ArrowUp className="w-4 h-4 group-hover:-translate-y-1 transition-transform" />
          </a>
        </div>
      </div>
    </footer>
  );
}
