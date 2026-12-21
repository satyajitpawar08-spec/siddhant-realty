import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { Founder } from '@/components/Founder';
import { Certificate } from '@/components/Certificate';
import { LegalAdvisor } from '@/components/LegalAdvisor';
import { Services } from '@/components/Services';
import { WhyChooseUs } from '@/components/WhyChooseUs';
import { Projects } from '@/components/Projects';
import { Technology } from '@/components/Technology';
import { Process } from '@/components/Process';
import { Testimonials } from '@/components/Testimonials';
import { ServiceAreas } from '@/components/ServiceAreas';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';
import { CONTACT } from '@/data';

function FloatingWhatsApp() {
  return (
    <motion.a
      href={`https://wa.me/${CONTACT.whatsapp.replace(/[^0-9]/g, '')}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: 'spring', stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-green-500 shadow-luxury-lg flex items-center justify-center group"
    >
      <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-20" />
      <MessageCircle className="w-7 h-7 text-white relative z-10" />
    </motion.a>
  );
}

function App() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Founder />
        <Certificate />
        <LegalAdvisor />
        <Services />
        <WhyChooseUs />
        <Projects />
        <Technology />
        <Process />
        <Testimonials />
        <ServiceAreas />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
