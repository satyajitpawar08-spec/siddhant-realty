import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { Reveal, SectionHeading } from '@/components/ui';
import { SERVICE_AREAS } from '@/data';

export function ServiceAreas() {
  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          small="Service Areas"
          title={
            <>
              Where We <span className="text-gold-gradient">Serve</span>
            </>
          }
          subtitle="Proudly serving clients across Junnar, Pune and the wider Maharashtra region with trusted real estate solutions."
        />

        <div className="mt-12 flex flex-wrap justify-center gap-4">
          {SERVICE_AREAS.map((area, i) => (
            <Reveal key={area} delay={i * 0.08}>
              <motion.div
                whileHover={{ y: -4, scale: 1.03 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="group inline-flex items-center gap-2 px-7 py-4 rounded-full bg-navy-50 hover:bg-gold-gradient text-navy-800 hover:text-navy-900 font-btn font-semibold text-base shadow-soft hover:shadow-gold transition-all duration-300 cursor-default"
              >
                <MapPin className="w-5 h-5 text-gold-500 group-hover:text-navy-900 transition-colors" />
                {area}
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
