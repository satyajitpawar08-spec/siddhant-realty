import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, MessageCircle, Clock, MapPin, CheckCircle2, Loader2, Send } from 'lucide-react';
import { Reveal, SectionHeading } from '@/components/ui';
import { GOOGLE_SCRIPT_WEBAPP_URL, CONTACT } from '@/data';

const services = [
  'Real Estate Property Sales',
  'Construction Projects',
  'Plot & Land Sales',
  'Property Buying Assistance',
  'Property Selling Assistance',
  'Investment Consultation',
  'Rental & Leasing',
  'Property Documentation',
  'Vastu Consultation',
];

const budgets = ['Below ₹10 Lakh', '₹10 - 25 Lakh', '₹25 - 50 Lakh', '₹50 Lakh - 1 Crore', 'Above ₹1 Crore'];

type FormState = {
  name: string;
  phone: string;
  email: string;
  service: string;
  budget: string;
  message: string;
};

const initial: FormState = {
  name: '',
  phone: '',
  email: '',
  service: '',
  budget: '',
  message: '',
};

export function Callback() {
  const [form, setForm] = useState<FormState>(initial);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const update = (key: keyof FormState, value: string) =>
    setForm((f) => ({ ...f, [key]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) return;
    setStatus('loading');
    try {
      const payload = {
        Timestamp: new Date().toISOString(),
        Name: form.name.trim(),
        Phone: form.phone.trim(),
        Email: form.email.trim(),
        Service: form.service,
        Budget: form.budget,
        Message: form.message.trim(),
        Source: 'Website',
        Status: 'New',
      };

      const response = await fetch(GOOGLE_SCRIPT_WEBAPP_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload),
      });

      if (!response.ok) throw new Error('Request failed');

      setStatus('success');
      setForm(initial);
      setTimeout(() => setStatus('idle'), 6000);
    } catch {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 6000);
    }
  };

  const inputClass =
    'w-full px-5 py-3.5 rounded-xl border border-gray-200 bg-white text-navy-800 placeholder:text-gray-400 focus:outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 transition-all font-body text-sm';

  return (
    <section id="callback" className="py-24 md:py-32 bg-[#FAFAFA]">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          small="Request a Callback"
          title={
            <>
              Let’s Build Your <span className="text-gold-gradient">Dream Property</span>
            </>
          }
          subtitle="Fill out the form below and our team will get back to you within 24 hours with personalized guidance."
        />

        <div className="mt-16 grid lg:grid-cols-2 gap-10">
          {/* Form */}
          <Reveal y={50}>
            <form
              onSubmit={handleSubmit}
              className="p-8 md:p-10 rounded-3xl bg-white shadow-luxury border border-gray-100"
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block font-btn text-sm font-medium text-navy-700 mb-2">
                    Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => update('name', e.target.value)}
                    placeholder="Your full name"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block font-btn text-sm font-medium text-navy-700 mb-2">
                    Phone *
                  </label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => update('phone', e.target.value)}
                    placeholder="+91 98604 05555"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block font-btn text-sm font-medium text-navy-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => update('email', e.target.value)}
                    placeholder="you@example.com"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block font-btn text-sm font-medium text-navy-700 mb-2">
                    Service
                  </label>
                  <select
                    value={form.service}
                    onChange={(e) => update('service', e.target.value)}
                    className={inputClass}
                  >
                    <option value="">Select a service</option>
                    {services.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="block font-btn text-sm font-medium text-navy-700 mb-2">
                    Budget
                  </label>
                  <select
                    value={form.budget}
                    onChange={(e) => update('budget', e.target.value)}
                    className={inputClass}
                  >
                    <option value="">Select your budget</option>
                    {budgets.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="block font-btn text-sm font-medium text-navy-700 mb-2">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    value={form.message}
                    onChange={(e) => update('message', e.target.value)}
                    placeholder="Tell us about your requirements..."
                    className={`${inputClass} resize-none`}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={status === 'loading'}
                className="mt-6 w-full inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-gold-gradient text-navy-900 font-btn font-semibold text-sm shadow-gold hover:shadow-luxury-lg hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {status === 'loading' ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" /> Submitting...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" /> Submit Enquiry
                  </>
                )}
              </button>

              <AnimatePresence>
                {status === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-4 flex items-center gap-2 p-4 rounded-xl bg-green-50 text-green-700 text-sm font-btn"
                  >
                    <CheckCircle2 className="w-5 h-5" />
                    Thank you! Your enquiry has been submitted successfully. Our team will contact you shortly.
                  </motion.div>
                )}
                {status === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-4 flex items-center gap-2 p-4 rounded-xl bg-red-50 text-red-700 text-sm font-btn"
                  >
                    Something went wrong. Please try again.
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </Reveal>

          {/* Right - Map + info */}
          <Reveal delay={0.15} y={50}>
            <div className="flex flex-col gap-6 h-full">
              {/* Map */}
              <div className="rounded-3xl overflow-hidden shadow-luxury flex-1 min-h-[280px]">
                <iframe
                  title="Siddhant Realty office location - Otur, Junnar, Pune"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3755.1!2d73.98!3d19.38!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDIyJzQ4LjAiTiA3M8KwNTgnNDguMCJF!5e0!3m2!1sen!2sin!4v1700000000000"
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: '280px' }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              {/* Company info */}
              <div className="p-7 rounded-3xl bg-navy-800 text-white shadow-luxury">
                <h3 className="font-heading font-bold text-xl">Company Information</h3>
                <div className="mt-5 space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-gold-400 mt-0.5 shrink-0" />
                    <span className="text-white/80 text-sm">{CONTACT.office}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-gold-400 shrink-0" />
                    <span className="text-white/80 text-sm">{CONTACT.hours}</span>
                  </div>
                </div>
                <div className="mt-6 flex gap-3">
                  <a
                    href={`tel:${CONTACT.phone.replace(/\s/g, '')}`}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-gold-gradient text-navy-900 font-btn font-semibold text-sm hover:shadow-gold transition-all"
                  >
                    <Phone className="w-4 h-4" /> Call
                  </a>
                  <a
                    href={`https://wa.me/${CONTACT.whatsapp.replace(/[^0-9]/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-green-500/20 text-green-400 border border-green-500/30 font-btn font-semibold text-sm hover:bg-green-500 hover:text-white transition-all"
                  >
                    <MessageCircle className="w-4 h-4" /> WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
