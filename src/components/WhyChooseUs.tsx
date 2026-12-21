import { motion } from 'framer-motion';
import {
  ShieldCheck, Eye, Compass, HeartHandshake, Award, Calendar, ScrollText, Users,
  type LucideIcon,
} from 'lucide-react';
import { Reveal, SectionHeading } from '@/components/ui';
import { WHY_CHOOSE_US, IMAGES } from '@/data';

const iconMap: Record<string, LucideIcon> = {
  ShieldCheck, Eye, Compass, HeartHandshake, Award, Calendar, ScrollText, Users,
};

export function WhyChooseUs() {
  return (
    <section className="relative py-24 md:py-32 bg-navy-gradient overflow-hidden">
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <img
          src={IMAGES.aboutInterior}
          alt="Luxury interior"
          className="w-full h-full object-cover opacity-10"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-900 via-navy-900/95 to-navy-950" />
      </div>

      {/* Decorative gold orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-gold-500/10 blur-3xl" />
      <div className="absolute bottom-20 right-10 w-80 h-80 rounded-full bg-gold-500/10 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6">
        <SectionHeading
          light
          small="Why Choose Us"
          title={
            <>
              The Siddhant <span className="text-gold-gradient">Difference</span>
            </>
          }
          subtitle="We combine two decades of experience with unwavering commitment to transparency, quality and customer satisfaction."
        />

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {WHY_CHOOSE_US.map((item, i) => {
            const Icon = iconMap[item.icon] ?? ShieldCheck;
            return (
              <Reveal key={item.title} delay={(i % 4) * 0.1}>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="group relative h-full p-7 rounded-2xl glass-dark hover:border-gold-400/50 transition-all duration-300"
                >
                  <div className="w-14 h-14 rounded-xl bg-gold-gradient/20 border border-gold-400/30 flex items-center justify-center group-hover:bg-gold-gradient transition-all duration-300 group-hover:rotate-6">
                    <Icon className="w-7 h-7 text-gold-400 group-hover:text-navy-900 transition-colors" />
                  </div>
                  <h3 className="mt-5 font-heading font-semibold text-lg text-white">{item.title}</h3>
                  <div className="mt-3 h-0.5 w-12 bg-gold-gradient rounded-full group-hover:w-full transition-all duration-500" />
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
