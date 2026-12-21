import { motion } from 'framer-motion';
import { Quote, Award, Users, Building2, ShieldCheck } from 'lucide-react';
import { Reveal, AnimatedCounter } from '@/components/ui';
import { IMAGES } from '@/data';

const achievements = [
  { icon: Award, value: 20, suffix: '+', label: 'Years Experience' },
  { icon: Users, value: 500, suffix: '+', label: 'Happy Clients' },
  { icon: Building2, value: 200, suffix: '+', label: 'Projects Done' },
  { icon: ShieldCheck, value: 100, suffix: '%', label: 'Transparency' },
];

export function Founder() {
  return (
    <section className="py-24 md:py-32 bg-white relative overflow-hidden">
      {/* Decorative gold blob */}
      <div className="absolute -right-40 top-20 w-96 h-96 rounded-full bg-gold-100/40 blur-3xl" />
      <div className="absolute -left-40 bottom-20 w-96 h-96 rounded-full bg-navy-100/30 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Founder image */}
          <Reveal className="lg:col-span-5" y={50}>
            <div className="relative">
              <div className="img-zoom rounded-3xl overflow-hidden shadow-luxury-lg">
                <img
                  src={IMAGES.founder}
                  alt="Siddhant Realty & Constructions — signature project"
                  className="w-full h-[600px] object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900/40 to-transparent" />
              </div>
              {/* Gold frame */}
              <div className="absolute -bottom-5 -right-5 w-40 h-40 border-2 border-gold-400/50 rounded-3xl -z-10" />
            </div>
          </Reveal>

          {/* Info card */}
          <div className="lg:col-span-7">
            <Reveal>
              <div className="glass-light rounded-3xl p-8 md:p-10 shadow-luxury">
                <span className="inline-flex items-center gap-2 font-btn text-sm font-semibold uppercase tracking-[0.2em] text-gold-500">
                  <span className="h-px w-8 bg-gold-500" />
                  Our Founder
                </span>

                <h2 className="mt-4 text-3xl md:text-4xl font-bold text-navy-800">
                  Er. Shirish Sharad Dumbre
                </h2>
                <p className="mt-1 text-gold-500 font-btn font-semibold">Founder &amp; Managing Director</p>

                <div className="mt-6 relative pl-8">
                  <Quote className="absolute left-0 top-0 w-6 h-6 text-gold-400" />
                  <p className="font-heading text-xl md:text-2xl text-navy-700 italic leading-relaxed">
                    “We don’t just build homes — we build lifelong trust.”
                  </p>
                </div>

                <p className="mt-6 text-gray-500 leading-relaxed">
                  Our vision is to provide honest property guidance and quality construction while
                  maintaining complete transparency and customer satisfaction. With over two decades
                  of experience, we have helped hundreds of families find their dream homes and
                  investors build profitable portfolios.
                </p>
              </div>
            </Reveal>

            {/* Achievements */}
            <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
              {achievements.map((a, i) => (
                <Reveal key={a.label} delay={i * 0.1}>
                  <div className="group p-5 rounded-2xl bg-navy-800 hover:bg-gold-gradient transition-all duration-300 text-center">
                    <a.icon className="w-7 h-7 mx-auto text-gold-400 group-hover:text-navy-900 transition-colors" />
                    <div className="mt-3 text-3xl font-bold text-white group-hover:text-navy-900 font-heading transition-colors">
                      <AnimatedCounter value={a.value} suffix={a.suffix} />
                    </div>
                    <div className="mt-1 text-xs text-navy-200 group-hover:text-navy-800 font-btn transition-colors">
                      {a.label}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
