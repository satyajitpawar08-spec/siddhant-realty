import { motion } from 'framer-motion';
import {
  Home, Building2, Map, Search, TrendingUp, LineChart, Key, FileText, MapPin,
  ArrowRight, type LucideIcon,
} from 'lucide-react';
import { Reveal, SectionHeading } from '@/components/ui';
import { SERVICES } from '@/data';

const iconMap: Record<string, LucideIcon> = {
  Home, Building2, Map, Search, TrendingUp, LineChart, Key, FileText, MapPin,
};

export function Services() {
  return (
    <section id="services" className="py-24 md:py-32 bg-[#FAFAFA]">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          small="Our Services"
          title={
            <>
              Premium <span className="text-gold-gradient">Real Estate Services</span>
            </>
          }
          subtitle="From property sales to construction and vastu consultation, we offer comprehensive real estate solutions tailored to your needs."
        />

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((s, i) => {
            const Icon = iconMap[s.icon] ?? Home;
            return (
              <Reveal key={s.title} delay={(i % 3) * 0.1}>
                <motion.div
                  whileHover={{ y: -8 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="group relative h-full p-8 rounded-3xl bg-white shadow-soft hover:shadow-luxury transition-shadow duration-300 border border-gray-100 overflow-hidden"
                >
                  {/* Hover gold glow */}
                  <div className="absolute inset-0 bg-gradient-to-br from-gold-50/0 to-gold-50/0 group-hover:from-gold-50/60 group-hover:to-transparent transition-all duration-500" />

                  <div className="relative">
                    <div className="w-16 h-16 rounded-2xl bg-navy-800 flex items-center justify-center group-hover:bg-gold-gradient transition-all duration-500 group-hover:rotate-6 group-hover:scale-110">
                      <Icon className="w-8 h-8 text-gold-400 group-hover:text-navy-900 transition-colors" />
                    </div>

                    <h3 className="mt-6 font-heading font-bold text-xl text-navy-800">{s.title}</h3>
                    <p className="mt-3 text-gray-500 text-sm leading-relaxed">{s.desc}</p>

                    <a
                      href="#contact"
                      className="mt-6 inline-flex items-center gap-2 font-btn font-medium text-sm text-gold-500 group-hover:gap-3 transition-all"
                    >
                      Learn More
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>

                  {/* Corner accent */}
                  <div className="absolute top-0 right-0 w-20 h-20 bg-gold-gradient opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-bl-3xl" />
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
