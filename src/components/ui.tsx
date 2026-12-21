import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useMotionValue, useSpring, animate } from 'framer-motion';

export function Reveal({
  children,
  delay = 0,
  y = 40,
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function AnimatedCounter({
  value,
  suffix = '',
  duration = 2,
}: {
  value: number;
  suffix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(Math.floor(v)),
    });
    return () => controls.stop();
  }, [inView, value, duration]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

export function GoldButton({
  children,
  href,
  onClick,
  type,
  variant = 'solid',
  className = '',
}: {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  variant?: 'solid' | 'outline' | 'ghost';
  className?: string;
}) {
  const base =
    'group relative inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full font-btn font-medium text-sm tracking-wide overflow-hidden transition-all duration-300';
  const styles = {
    solid:
      'bg-gold-gradient text-navy-900 shadow-gold hover:shadow-luxury-lg hover:-translate-y-0.5',
    outline:
      'border-2 border-gold-500 text-gold-500 hover:bg-gold-500 hover:text-navy-900 hover:-translate-y-0.5',
    ghost: 'text-navy-800 hover:text-gold-500 hover:bg-gold-50',
  }[variant];

  const content = (
    <>
      <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent group-hover:translate-x-full transition-transform duration-700" />
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </>
  );

  if (href) {
    return (
      <a href={href} className={`${base} ${styles} ${className}`}>
        {content}
      </a>
    );
  }
  return (
    <button type={type ?? 'button'} onClick={onClick} className={`${base} ${styles} ${className}`}>
      {content}
    </button>
  );
}

export function SectionHeading({
  small,
  title,
  subtitle,
  center = true,
  light = false,
}: {
  small: string;
  title: React.ReactNode;
  subtitle?: string;
  center?: boolean;
  light?: boolean;
}) {
  return (
    <div className={center ? 'text-center max-w-3xl mx-auto' : 'max-w-3xl'}>
      <Reveal>
        <span className="inline-flex items-center gap-2 font-btn text-sm font-semibold uppercase tracking-[0.2em] text-gold-500">
          <span className="h-px w-8 bg-gold-500" />
          {small}
          {center && <span className="h-px w-8 bg-gold-500" />}
        </span>
      </Reveal>
      <Reveal delay={0.1}>
        <h2
          className={`mt-4 text-4xl md:text-5xl font-bold ${
            light ? 'text-white' : 'text-navy-800'
          }`}
        >
          {title}
        </h2>
      </Reveal>
      {subtitle && (
        <Reveal delay={0.2}>
          <p className={`mt-5 text-lg leading-relaxed ${light ? 'text-navy-100' : 'text-gray-500'}`}>
            {subtitle}
          </p>
        </Reveal>
      )}
    </div>
  );
}

export function FloatingBadge({
  icon,
  label,
  className = '',
  delay = 0,
}: {
  icon: React.ReactNode;
  label: string;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`glass-light rounded-2xl px-5 py-4 shadow-luxury flex items-center gap-3 ${className}`}
    >
      <span className="text-2xl">{icon}</span>
      <span className="font-btn font-semibold text-navy-800 text-sm">{label}</span>
    </motion.div>
  );
}

export function useParallax(strength = 50) {
  const y = useMotionValue(0);
  const smoothY = useSpring(y, { stiffness: 100, damping: 30 });
  return { y: smoothY, setY: y.set, strength };
}
