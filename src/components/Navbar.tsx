import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Menu, X } from 'lucide-react';
import { NAV_LINKS, CONTACT } from '@/data';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const linkClass = scrolled
    ? 'text-navy-700 hover:text-gold-500'
    : 'text-white/90 hover:text-white';

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-white/80 backdrop-blur-xl shadow-soft py-2'
            : 'bg-transparent py-4'
        }`}
      >
        <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="flex items-center">
            <img
              src="/ChatGPT_Image_Aug_5,_2026,_09_40_51_PM.png"
              alt="Siddhant Realty & Constructions"
              className="h-14 w-auto object-contain"
            />
          </a>

          {/* Desktop links */}
          <ul className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`font-btn text-sm font-medium transition-colors duration-300 relative group ${linkClass}`}
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gold-500 group-hover:w-full transition-all duration-300" />
                </a>
              </li>
            ))}
          </ul>

          {/* Call button */}
          <div className="hidden lg:flex items-center">
            <a
              href={`tel:${CONTACT.phone.replace(/\s/g, '')}`}
              className="group relative inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gold-gradient text-navy-900 font-btn font-semibold text-sm shadow-gold hover:shadow-luxury-lg hover:-translate-y-0.5 transition-all duration-300 overflow-hidden"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent group-hover:translate-x-full transition-transform duration-700" />
              <Phone className="w-4 h-4 relative z-10" />
              <span className="relative z-10">Call Now</span>
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen(true)}
            className={`lg:hidden ${scrolled ? 'text-navy-800' : 'text-white'}`}
            aria-label="Open menu"
          >
            <Menu className="w-7 h-7" />
          </button>
        </nav>
      </motion.header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] lg:hidden"
          >
            <div className="absolute inset-0 bg-navy-900/80 backdrop-blur-sm" onClick={() => setOpen(false)} />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 32 }}
              className="absolute right-0 top-0 h-full w-80 max-w-[85%] bg-white shadow-luxury-lg p-8 flex flex-col"
            >
              <div className="flex items-center justify-between mb-10">
                <span className="font-heading font-bold text-xl text-navy-800">Menu</span>
                <button onClick={() => setOpen(false)} className="text-navy-800" aria-label="Close menu">
                  <X className="w-6 h-6" />
                </button>
              </div>
              <ul className="flex flex-col gap-2">
                {NAV_LINKS.map((link, i) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.06 }}
                  >
                    <a
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="block py-3 px-4 rounded-xl font-btn font-medium text-navy-700 hover:bg-gold-50 hover:text-gold-500 transition-colors"
                    >
                      {link.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
              <a
                href={`tel:${CONTACT.phone.replace(/\s/g, '')}`}
                className="mt-8 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-gold-gradient text-navy-900 font-btn font-semibold shadow-gold"
              >
                <Phone className="w-4 h-4" />
                Call Now
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
