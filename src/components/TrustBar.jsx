import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const stats = [
  { number: '500+', label: 'Clients Transformed', large: true },
  { number: '3+', label: 'Years Experience', large: true },
  { number: 'Online & Offline', label: 'Coaching Available', large: false },
  { number: 'Vizag', label: 'Based, Pan-India Online', large: false },
];

export default function TrustBar() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      id="trust"
      className="bg-surface border-t border-b border-border py-12"
    >
      <div ref={ref} className="max-w-6xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: i * 0.15, ease: 'easeOut' }}
            className={`text-center py-4 ${
              i < stats.length - 1 ? 'lg:border-r lg:border-border' : ''
            }`}
          >
            <p
              className={`font-display font-bold text-accent ${
                stat.large ? 'text-5xl' : 'text-3xl'
              }`}
            >
              {stat.number}
            </p>
            <p className="font-body text-sm text-muted mt-2">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
