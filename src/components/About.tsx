import { motion } from 'framer-motion';
import { Target, Eye, Heart, ShieldCheck, Building2, Compass, FileCheck } from 'lucide-react';
import { Reveal, SectionHeading } from '@/components/ui';
import { IMAGES } from '@/data';

const pillars = [
  {
    icon: Target,
    title: 'Mission',
    desc: 'To deliver trusted real estate solutions with complete transparency, quality construction and expert vastu guidance.',
  },
  {
    icon: Eye,
    title: 'Vision',
    desc: 'To be Maharashtra’s most trusted real estate brand known for honesty, quality and customer satisfaction.',
  },
  {
    icon: Heart,
    title: 'Core Values',
    desc: 'Transparency, integrity, quality and customer-first approach in every transaction and project.',
  },
];

const features = [
  { icon: ShieldCheck, title: 'Verified Properties', desc: 'Every property is legally verified with clear titles.' },
  { icon: Building2, title: 'Construction Excellence', desc: 'Premium materials and modern engineering standards.' },
  { icon: Compass, title: 'Expert Vastu Guidance', desc: 'Vastu-compliant properties for peace and prosperity.' },
  { icon: FileCheck, title: 'Transparent Deals', desc: '100% transparent transactions with no hidden costs.' },
];

export function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-[#FAFAFA]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <Reveal y={60}>
            <div className="relative">
              <div className="img-zoom rounded-3xl overflow-hidden shadow-luxury">
                <img
                  src={IMAGES.aboutBuilding}
                  alt="Modern luxury villa facade at dusk"
                  className="w-full h-[520px] object-cover"
                  loading="lazy"
                />
              </div>
              {/* Floating stat card */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="absolute -bottom-8 -right-4 md:-right-8 glass-light rounded-2xl p-6 shadow-luxury-lg w-56"
              >
                <div className="text-4xl font-bold text-gold-gradient font-heading">20+</div>
                <div className="text-sm text-navy-700 font-btn font-medium mt-1">
                  Years of Trust &amp; Excellence
                </div>
              </motion.div>
              {/* Gold accent */}
              <div className="absolute -top-6 -left-6 w-24 h-24 border-2 border-gold-400/40 rounded-3xl -z-10" />
            </div>
          </Reveal>

          {/* Content */}
          <div>
            <SectionHeading
              center={false}
              small="About Us"
              title={
                <>
                  Building Trust <span className="text-gold-gradient">Since 2004</span>
                </>
              }
              subtitle="Founded in 2004, Siddhant Realty & Developers has been delivering trusted real estate, premium construction and professional vastu consultation across Maharashtra. We believe every client deserves transparency, honesty and complete guidance throughout their property journey."
            />

            {/* Pillars */}
            <div className="mt-10 space-y-4">
              {pillars.map((p, i) => (
                <Reveal key={p.title} delay={0.15 + i * 0.1}>
                  <div className="group flex gap-5 p-5 rounded-2xl bg-white shadow-soft hover:shadow-luxury hover:-translate-y-1 transition-all duration-300 border border-gray-100">
                    <div className="shrink-0 w-14 h-14 rounded-xl bg-gold-50 flex items-center justify-center group-hover:bg-gold-gradient transition-all duration-300">
                      <p.icon className="w-7 h-7 text-gold-500 group-hover:text-navy-900 transition-colors" />
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-xl text-navy-800">{p.title}</h3>
                      <p className="mt-1 text-gray-500 text-sm leading-relaxed">{p.desc}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        {/* Feature cards */}
        <div className="mt-20 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.1}>
              <div className="group h-full p-7 rounded-2xl bg-white shadow-soft hover:shadow-luxury hover:-translate-y-2 transition-all duration-300 border border-gray-100 text-center">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-navy-800 flex items-center justify-center group-hover:bg-gold-gradient transition-all duration-300 group-hover:rotate-6">
                  <f.icon className="w-8 h-8 text-gold-400 group-hover:text-navy-900 transition-colors" />
                </div>
                <h3 className="mt-5 font-heading font-bold text-lg text-navy-800">{f.title}</h3>
                <p className="mt-2 text-sm text-gray-500 leading-relaxed">{f.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
