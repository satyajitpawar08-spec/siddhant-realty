import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Reveal, SectionHeading } from '@/components/ui';
import { PROCESS_STEPS } from '@/data';

export function Process() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 70%', 'end 30%'],
  });
  const lineWidth = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section id="process" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          small="Work Process"
          title={
            <>
              Our <span className="text-gold-gradient">Step-by-Step Process</span>
            </>
          }
          subtitle="A transparent and structured approach to ensure you find the perfect property with complete peace of mind."
        />

        <div ref={containerRef} className="mt-20 relative">
          {/* Horizontal connecting line (desktop) */}
          <div className="hidden lg:block absolute top-12 left-0 right-0 h-1 bg-navy-100 rounded-full">
            <motion.div
              style={{ width: lineWidth }}
              className="h-full bg-gold-gradient rounded-full"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-8 lg:gap-4">
            {PROCESS_STEPS.map((step, i) => (
              <Reveal key={step.num} delay={i * 0.1}>
                <div className="group relative text-center lg:text-left">
                  {/* Number circle */}
                  <div className="relative z-10 w-24 h-24 mx-auto lg:mx-0 rounded-full bg-white border-4 border-navy-100 flex items-center justify-center group-hover:border-gold-400 transition-all duration-300 shadow-soft group-hover:shadow-gold">
                    <span className="font-heading font-bold text-3xl text-navy-800 group-hover:text-gold-gradient transition-all">
                      {step.num}
                    </span>
                  </div>

                  <h3 className="mt-5 font-heading font-bold text-lg text-navy-800">{step.title}</h3>
                  <p className="mt-2 text-sm text-gray-500 leading-relaxed">{step.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
