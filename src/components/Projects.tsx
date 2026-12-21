import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Eye, MessageCircle } from 'lucide-react';
import { Reveal, SectionHeading } from '@/components/ui';
import { PROJECTS, CONTACT } from '@/data';

const categories = ['All', 'Residential', 'Completed'];

const statusColors: Record<string, string> = {
  'Ready to Move': 'bg-green-500/90 text-white',
  'Under Construction': 'bg-gold-500 text-navy-900',
  Ongoing: 'bg-gold-500 text-navy-900',
  'Open for Booking': 'bg-accent-500 text-white',
  Completed: 'bg-green-500/90 text-white',
};

export function Projects() {
  const [active, setActive] = useState('All');

  const filtered =
    active === 'All'
      ? PROJECTS
      : active === 'Completed'
        ? PROJECTS.filter((p) => p.status === active)
        : PROJECTS.filter((p) => p.category === active);

  return (
    <section id="projects" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          small="Our Projects"
          title={
            <>
              Featured <span className="text-gold-gradient">Properties &amp; Projects</span>
            </>
          }
          subtitle="Explore our portfolio of premium residential, commercial and construction projects across Maharashtra."
        />

        {/* Filters */}
        <Reveal delay={0.2}>
          <div className="mt-12 flex flex-wrap justify-center gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-6 py-2.5 rounded-full font-btn text-sm font-medium transition-all duration-300 ${
                  active === cat
                    ? 'bg-gold-gradient text-navy-900 shadow-gold'
                    : 'bg-navy-50 text-navy-700 hover:bg-navy-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Grid */}
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filtered.map((p, i) => (
              <motion.div
                layout
                key={p.name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
              >
                <div className="group h-full rounded-3xl overflow-hidden bg-white shadow-soft hover:shadow-luxury-lg transition-shadow duration-500 border border-gray-100">
                  {/* Image */}
                  <div className="img-zoom relative h-64 overflow-hidden">
                    <img
                      src={p.image}
                      alt={p.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-900/70 via-navy-900/10 to-transparent" />
                    <span
                      className={`absolute top-4 right-4 px-3 py-1.5 rounded-full text-xs font-btn font-semibold ${
                        statusColors[p.status] ?? 'bg-gold-500 text-navy-900'
                      }`}
                    >
                      {p.status}
                    </span>
                    <span className="absolute top-4 left-4 px-3 py-1.5 rounded-full text-xs font-btn font-medium bg-white/90 text-navy-800">
                      {p.type}
                    </span>
                    <div className="absolute bottom-4 left-4 flex items-center gap-1.5 text-white/90 text-sm font-btn">
                      <MapPin className="w-4 h-4 text-gold-400" />
                      {p.location}
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-6">
                    <h3 className="font-heading font-bold text-xl text-navy-800 group-hover:text-gold-500 transition-colors">
                      {p.name}
                    </h3>
                    <p className="mt-2 text-sm text-gray-500 leading-relaxed">{p.desc}</p>

                    <div className="mt-5 flex gap-3">
                      <a
                        href="#contact"
                        className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-navy-800 hover:bg-gold-gradient text-white hover:text-navy-900 font-btn text-sm font-medium transition-all duration-300"
                      >
                        <Eye className="w-4 h-4" /> Get Details
                      </a>
                      <a
                        href={`https://wa.me/${CONTACT.whatsapp.replace(/[^0-9]/g, '')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-green-500/10 text-green-600 hover:bg-green-500 hover:text-white transition-all duration-300"
                        aria-label="WhatsApp"
                      >
                        <MessageCircle className="w-5 h-5" />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
