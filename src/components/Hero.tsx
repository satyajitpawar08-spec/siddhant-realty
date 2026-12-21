import { motion } from 'framer-motion';
import { ArrowRight, Phone, Play, Star, MapPin, Home, ChevronDown } from 'lucide-react';
import { GoldButton, AnimatedCounter } from '@/components/ui';
import { IMAGES, CONTACT } from '@/data';

const stats = [
  { value: 20, suffix: '+', label: 'Years Experience' },
  { value: 500, suffix: '+', label: 'Happy Clients' },
  { value: 200, suffix: '+', label: 'Projects Completed' },
  { value: 100, suffix: '%', label: 'Transparent Deals' },
];

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={IMAGES.heroVilla}
          alt="Luxury villa at twilight"
          className="w-full h-full object-cover animate-slow-zoom"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900/90 via-navy-900/70 to-navy-900/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 via-transparent to-navy-900/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-20 w-full grid lg:grid-cols-12 gap-12 items-center">
        {/* Left - glass card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <div className="glass rounded-3xl p-8 md:p-10 shadow-luxury-lg">
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold-500/20 border border-gold-400/30 text-gold-300 font-btn text-xs font-semibold tracking-wider uppercase"
            >
              <span className="w-2 h-2 rounded-full bg-gold-400 animate-pulse" />
              Trusted Since 2004
            </motion.span>

            <h1 className="mt-6 text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.1]">
              Trusted Real Estate
              <br />
              <span className="text-gold-gradient">Solutions</span>
            </h1>
            <h2 className="mt-4 text-xl md:text-2xl font-heading font-medium text-white/90 leading-snug">
              Expert Vastu Guidance &amp;
              <br className="hidden sm:block" /> Quality Construction
            </h2>

            <p className="mt-5 text-white/70 text-base md:text-lg leading-relaxed max-w-xl">
              Helping individuals, families and investors find the perfect property with trusted
              guidance, verified documentation and premium construction services.
            </p>

            {/* Buttons */}
            <div className="mt-8 flex flex-wrap gap-4">
              <GoldButton href="#projects" variant="solid">
                Explore Properties <ArrowRight className="w-4 h-4" />
              </GoldButton>
              <GoldButton href="#contact" variant="outline">
                <Phone className="w-4 h-4" /> Request Callback
              </GoldButton>
              <a
                href="#about"
                className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-white/90 font-btn font-medium text-sm hover:text-gold-300 transition-colors"
              >
                <span className="w-10 h-10 rounded-full border-2 border-white/40 flex items-center justify-center group-hover:border-gold-400 group-hover:bg-gold-400/10 transition-all">
                  <Play className="w-4 h-4 ml-0.5" />
                </span>
                Watch Company Profile
              </a>
            </div>

            {/* Stats */}
            <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-6 border-t border-white/15 pt-8">
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                >
                  <div className="text-3xl md:text-4xl font-bold text-gold-gradient font-heading">
                    <AnimatedCounter value={s.value} suffix={s.suffix} />
                  </div>
                  <div className="mt-1 text-xs md:text-sm text-white/60 font-btn">{s.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right - floating cards */}
        <div className="lg:col-span-5 hidden lg:flex flex-col gap-5 items-end relative h-[480px]">
          <motion.div
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="glass rounded-2xl px-6 py-5 shadow-luxury flex items-center gap-4"
          >
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-gold-400 text-gold-400" />
              ))}
            </div>
            <div>
              <div className="font-heading font-bold text-white text-lg">500+ Happy Clients</div>
              <div className="text-white/60 text-xs font-btn">5.0 Star Rating</div>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            className="glass rounded-2xl px-6 py-5 shadow-luxury flex items-center gap-4 mr-12"
          >
            <Home className="w-8 h-8 text-gold-400" />
            <div>
              <div className="font-heading font-bold text-white text-lg">Premium Villas</div>
              <div className="text-white/60 text-xs font-btn">Luxury Living</div>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
            className="glass rounded-2xl px-6 py-5 shadow-luxury flex items-center gap-4"
          >
            <MapPin className="w-8 h-8 text-gold-400" />
            <div>
              <div className="font-heading font-bold text-white text-lg">Junnar &amp; Pune</div>
              <div className="text-white/60 text-xs font-btn">Maharashtra, India</div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-white/70 hover:text-gold-300 transition-colors"
      >
        <span className="font-btn text-xs tracking-widest uppercase">Scroll</span>
        <span className="w-6 h-10 rounded-full border-2 border-white/40 flex items-start justify-center p-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-scroll-indicator" />
        </span>
        <ChevronDown className="w-4 h-4" />
      </motion.a>
    </section>
  );
}
