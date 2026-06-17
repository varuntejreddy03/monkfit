import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Flame, TrendingUp, Apple, Monitor, MapPin, Heart } from 'lucide-react';

const services = [
  { icon: Flame, title: 'Fat Loss Programme', desc: 'Science-backed protocols to shed fat and keep it off permanently.' },
  { icon: TrendingUp, title: 'Body Transformation', desc: 'Complete physique overhaul — strength, aesthetics, and confidence.' },
  { icon: Apple, title: 'Nutrition & Diet Planning', desc: 'Custom meal plans built for Indian food preferences and your targets.' },
  { icon: Monitor, title: 'Online Coaching', desc: 'Train from anywhere in India with real-time WhatsApp support.' },
  { icon: MapPin, title: 'Offline Coaching', desc: 'In-person sessions in Vizag with hands-on form correction.' },
  { icon: Heart, title: 'Lifestyle Transformation', desc: 'Beyond the gym — sleep, stress, habits, and long-term wellness.' },
];

export default function Services() {
  const gridRef = useRef(null);
  const isInView = useInView(gridRef, { once: true, margin: '-100px' });

  return (
    <section id="services" className="bg-bg py-16 lg:py-24">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="font-display text-3xl lg:text-5xl text-primary font-bold text-center">
          What We Offer
        </h2>
        <p className="font-body text-lg text-muted text-center mt-4 max-w-lg mx-auto">
          Programmes built around your life, your body, your goals.
        </p>

        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-16"
        >
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1, ease: 'easeOut' }}
              className="bg-surface border border-border rounded-lg p-8 transition-all duration-200 hover:border-accent"
            >
              <service.icon className="text-accent w-7 h-7 mb-4" />
              <h3 className="font-display text-xl text-primary font-semibold mt-2">
                {service.title}
              </h3>
              <p className="font-body text-[15px] text-muted leading-relaxed mt-3">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
