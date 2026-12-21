import { motion } from 'framer-motion';
import { Check, Cpu, Ruler, Boxes, FlaskConical, Scale } from 'lucide-react';
import { Reveal, SectionHeading } from '@/components/ui';
import { IMAGES, TECH_FEATURES } from '@/data';

const techIcons = [Cpu, Boxes, Ruler, FlaskConical, Scale];

export function Technology() {
  return (
    <section className="py-24 md:py-32 bg-[#FAFAFA]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <Reveal y={50}>
            <div className="relative">
              <div className="img-zoom rounded-3xl overflow-hidden shadow-luxury">
                <img
                  src={IMAGES.blueprint}
                  alt="Architectural blueprint and planning"
                  className="w-full h-[520px] object-cover"
                  loading="lazy"
                />
              </div>
              {/* Floating badge */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="absolute -bottom-6 -left-4 md:left-6 glass-light rounded-2xl p-5 shadow-luxury-lg flex items-center gap-3"
              >
                <div className="w-12 h-12 rounded-xl bg-gold-gradient flex items-center justify-center">
                  <Cpu className="w-6 h-6 text-navy-900" />
                </div>
                <div>
                  <div className="font-heading font-bold text-navy-800">Modern Engineering</div>
                  <div className="text-xs text-gray-500 font-btn">Premium Standards</div>
                </div>
              </motion.div>
            </div>
          </Reveal>

          {/* Content */}
          <div>
            <SectionHeading
              center={false}
              small="Technology & Innovation"
              title={
                <>
                  Advanced <span className="text-gold-gradient">Technologies We Use</span>
                </>
              }
              subtitle="We use modern engineering practices, premium construction materials and advanced planning to deliver exceptional projects."
            />

            <div className="mt-10 space-y-4">
              {TECH_FEATURES.map((feature, i) => {
                const Icon = techIcons[i] ?? Check;
                return (
                  <Reveal key={feature} delay={i * 0.1}>
                    <motion.div
                      whileHover={{ x: 8 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                      className="group flex items-center gap-5 p-5 rounded-2xl bg-white shadow-soft hover:shadow-luxury transition-shadow duration-300 border border-gray-100"
                    >
                      <div className="shrink-0 w-12 h-12 rounded-xl bg-gold-50 flex items-center justify-center group-hover:bg-gold-gradient transition-all duration-300">
                        <Icon className="w-6 h-6 text-gold-500 group-hover:text-navy-900 transition-colors" />
                      </div>
                      <span className="font-heading font-semibold text-lg text-navy-800">{feature}</span>
                      <Check className="ml-auto w-5 h-5 text-green-500" />
                    </motion.div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
