import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Star } from 'lucide-react';

const testimonials = [
  {
    quote: 'Lost 12kg in 3 months. The nutrition plan was the game changer.',
    name: 'Ravi K.',
    location: 'Vizag',
  },
  {
    quote: 'Best investment I made. Online coaching made it so easy to stay consistent.',
    name: 'Priya M.',
    location: 'Hyderabad',
  },
  {
    quote: "MonkFit didn\u2019t just change my body \u2014 it changed how I think about fitness.",
    name: 'Sai T.',
    location: 'Vizag',
  },
];

export default function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="testimonials" className="bg-bg py-16 lg:py-24">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="font-display text-4xl lg:text-[42px] text-primary font-bold text-center">
          Real People. Real Results.
        </h2>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
              transition={{ duration: 0.5, delay: i * 0.15, ease: 'easeOut' }}
              className="bg-surface border border-border rounded-lg p-7"
            >
              <div className="flex gap-1">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className="w-4 h-4 text-accent fill-accent" />
                ))}
              </div>

              <p className="font-body text-[15px] text-[#CCCCCC] italic leading-[1.7] mt-4">
                {'\u201C'}{t.quote}{'\u201D'}
              </p>

              <p className="font-body text-sm text-muted font-medium mt-4">
                {t.name}, {t.location}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
