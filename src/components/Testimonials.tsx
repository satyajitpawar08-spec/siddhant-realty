import { motion } from 'framer-motion';
import { Star, BadgeCheck, Quote } from 'lucide-react';
import { Reveal, SectionHeading } from '@/components/ui';
import { TESTIMONIALS } from '@/data';

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative py-24 md:py-32 overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #C89B3C 0%, #F59E0B 50%, #D98E0A 100%)',
      }}
    >
      {/* Decorative pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-64 h-64 rounded-full border-2 border-white/20" />
        <div className="absolute bottom-10 right-10 w-80 h-80 rounded-full border-2 border-white/20" />
        <div className="absolute top-1/2 left-1/3 w-40 h-40 rounded-full border-2 border-white/20" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        <SectionHeading
          light
          small="Client Testimonials"
          title={
            <>
              What Our <span className="text-white">Clients Say</span>
            </>
          }
          subtitle="Real stories from real clients who trusted us with their property journey."
        />

        {/* Overall rating */}
        <Reveal delay={0.2}>
          <div className="mt-10 flex flex-col items-center gap-3">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-8 h-8 fill-white text-white" />
              ))}
            </div>
            <div className="text-3xl font-heading font-bold text-white">4.9 / 5</div>
            <div className="flex items-center gap-2 text-white/90 font-btn text-sm">
              <BadgeCheck className="w-5 h-5" />
              500+ Google Reviews
            </div>
          </div>
        </Reveal>

        {/* Cards */}
        <div className="mt-16 grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.15}>
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="group h-full p-8 rounded-3xl bg-white shadow-luxury hover:shadow-luxury-lg transition-shadow duration-300 relative overflow-hidden"
              >
                <Quote className="absolute top-6 right-6 w-12 h-12 text-gold-100 group-hover:text-gold-200 transition-colors" />

                <div className="flex gap-1 mb-4">
                  {[...Array(t.rating)].map((_, j) => (
                    <Star key={j} className="w-5 h-5 fill-gold-500 text-gold-500" />
                  ))}
                </div>

                <p className="text-gray-600 leading-relaxed relative z-10">“{t.review}”</p>

                <div className="mt-6 flex items-center gap-4 pt-5 border-t border-gray-100">
                  <div className="img-zoom w-14 h-14 rounded-full overflow-hidden border-2 border-gold-200">
                    <img
                      src={t.image}
                      alt={t.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div>
                    <div className="font-heading font-bold text-navy-800">{t.name}</div>
                    <div className="text-sm text-gray-400 font-btn">{t.location}</div>
                    <div className="mt-1 inline-flex items-center gap-1 text-xs text-green-600 font-btn font-medium">
                      <BadgeCheck className="w-3.5 h-3.5" /> Google Verified
                    </div>
                  </div>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
