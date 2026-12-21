import { motion } from 'framer-motion';
import { Award, BadgeCheck, ArrowUpRight, Sparkles } from 'lucide-react';
import { Reveal } from '@/components/ui';

const certificateImage = '/images/4f9db549-2ac9-405d-8b18-d972d9d5227a.jpg';

export function Certificate() {
  return (
    <section id="certification" className="relative overflow-hidden bg-navy-900 py-24 md:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(200,155,60,0.18),transparent_28%),radial-gradient(circle_at_90%_80%,rgba(30,76,98,0.5),transparent_34%)]" />
      <div className="absolute -right-24 top-16 h-72 w-72 rounded-full border border-gold-400/20" />
      <div className="absolute -right-12 top-28 h-72 w-72 rounded-full border border-gold-400/10" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-7" y={40}>
            <div className="group relative rounded-[2rem] border border-gold-400/30 bg-white/5 p-3 shadow-2xl backdrop-blur-sm md:p-5">
              <div className="absolute -left-3 -top-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-gold-gradient text-navy-900 shadow-gold md:-left-5 md:-top-5 md:h-16 md:w-16">
                <Award className="h-7 w-7 md:h-8 md:w-8" />
              </div>
              <div className="overflow-hidden rounded-[1.4rem] bg-navy-800">
                <img
                  src={certificateImage}
                  alt="Certificate of Completion for the Real Estate Mastery Course awarded to Shirish Sharad Dumbre"
                  className="h-auto w-full object-cover transition-transform duration-700 group-hover:scale-[1.025]"
                  loading="lazy"
                />
              </div>
              <div className="pointer-events-none absolute inset-3 rounded-[1.6rem] border border-white/10 md:inset-5" />
            </div>
          </Reveal>

          <div className="lg:col-span-5">
            <Reveal>
              <div className="flex items-center gap-3 font-btn text-sm font-semibold uppercase tracking-[0.22em] text-gold-400">
                <span className="h-px w-10 bg-gold-400" />
                Professional Growth
              </div>
              <h2 className="mt-5 text-4xl font-bold leading-tight text-white md:text-5xl">
                Knowledge that strengthens every decision.
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-navy-100">
                Trusted guidance begins with continuous learning. This certification reflects our commitment to staying informed, strategic, and prepared to create better real estate outcomes for every client.
              </p>
            </Reveal>

            <div className="mt-9 space-y-4">
              <Reveal delay={0.1}>
                <div className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.06] p-5 transition-colors duration-300 hover:border-gold-400/40 hover:bg-white/[0.1]">
                  <BadgeCheck className="mt-1 h-6 w-6 shrink-0 text-gold-400" />
                  <div>
                    <h3 className="font-heading text-lg font-semibold text-white">Real Estate Mastery Course</h3>
                    <p className="mt-1 text-sm leading-relaxed text-navy-200">Advanced learning completed through Sonu Sharma Academy.</p>
                  </div>
                </div>
              </Reveal>
              <Reveal delay={0.2}>
                <div className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.06] p-5 transition-colors duration-300 hover:border-gold-400/40 hover:bg-white/[0.1]">
                  <Sparkles className="mt-1 h-6 w-6 shrink-0 text-gold-400" />
                  <div>
                    <h3 className="font-heading text-lg font-semibold text-white">A commitment to better service</h3>
                    <p className="mt-1 text-sm leading-relaxed text-navy-200">Sharper market insight and more confident property guidance for clients.</p>
                  </div>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.3}>
              <a
                href="#contact"
                className="group mt-9 inline-flex items-center gap-3 rounded-full bg-gold-gradient px-6 py-3.5 font-btn text-sm font-semibold text-navy-900 shadow-gold transition-all duration-300 hover:-translate-y-1 hover:shadow-luxury-lg"
              >
                Discuss your property goals
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
