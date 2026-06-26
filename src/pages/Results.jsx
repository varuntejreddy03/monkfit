import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { Star, ArrowRight } from 'lucide-react';

const transformations = [
  { image: '/beforeafter/1000000176.jpg.jpeg', tag: 'Fat Loss' },
  { image: '/beforeafter/1000000180.jpg.jpeg', tag: 'Body Transformation' },
  { image: '/beforeafter/1000000184.jpg.jpeg', tag: 'Fat Loss' },
  { image: '/beforeafter/1000154717.jpg.jpeg', tag: 'Body Recomposition' },
  { image: '/beforeafter/1000155266.jpg.jpeg', tag: 'Muscle Building' },
  { image: '/beforeafter/1000155288.jpg.jpeg', tag: 'Fat Loss' },
  { image: '/beforeafter/1000155289.jpg.jpeg', tag: 'Body Transformation' },
  { image: '/beforeafter/1000155646.jpg.jpeg', tag: 'Fat Loss' },
  { image: '/beforeafter/1000155685.jpg.jpeg', tag: 'Body Recomposition' },
  { image: '/beforeafter/1000163130.jpg.jpeg', tag: 'Fat Loss' },
  { image: '/beforeafter/1000163131.jpg.jpeg', tag: 'Muscle Building' },
  { image: '/beforeafter/1000163134.jpg.jpeg', tag: 'Fat Loss' },
  { image: '/beforeafter/1000163136.jpg.jpeg', tag: 'Body Transformation' },
  { image: '/beforeafter/1000163137.jpg.jpeg', tag: 'Fat Loss' },
  { image: '/beforeafter/1000163139.jpg.jpeg', tag: 'Body Recomposition' },
  { image: '/beforeafter/1000167541.jpg.jpeg', tag: 'Fat Loss' },
  { image: '/beforeafter/1000167543.jpg.jpeg', tag: 'Muscle Building' },
  { image: '/beforeafter/1000178571.jpg.jpeg', tag: 'Body Transformation' },
  { image: '/beforeafter/1000178573.jpg.jpeg', tag: 'Fat Loss' },
  { image: '/beforeafter/1000473462.jpg.jpeg', tag: 'Body Recomposition' },
];

const testimonials = [
  { quote: 'Lost 12kg in 3 months. The nutrition plan was the game changer.', name: 'MonkFit Client' },
  { quote: 'Best investment I made. Online coaching made it so easy to stay consistent.', name: 'MonkFit Client' },
  { quote: 'MonkFit didn\u2019t just change my body \u2014 it changed how I think about fitness.', name: 'MonkFit Client' },
  { quote: 'The accountability and daily check-ins made all the difference.', name: 'MonkFit Client' },
];

function TransformationCard({ item, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
      className="card-premium overflow-hidden group"
    >
      <div className="p-2">
        <div className="overflow-hidden rounded-lg">
          <img
            src={item.image}
            alt="Before & After Transformation"
            className="w-full h-[300px] lg:h-[340px] object-cover group-hover:scale-[1.02] transition-transform duration-500"
          />
        </div>
      </div>
      <div className="px-3 pb-3 pt-1 flex items-center justify-between">
        <span className="text-[11px] text-[#F5C518] bg-[#F5C518]/10 px-3 py-1 rounded-full font-body font-medium">
          {item.tag}
        </span>
        <span className="text-[11px] text-[#555] font-body">MonkFit Client</span>
      </div>
    </motion.div>
  );
}

function ScrollFadeUp({ children, delay = 0, className = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40, filter: 'blur(8px)' }}
      animate={inView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function Results() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[#0D0D0D] text-center px-6 pt-20 pb-10 lg:pt-28 lg:pb-14 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(245,197,24,0.04)_0%,transparent_60%)]" />
        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="flex gap-2 items-center justify-center text-sm text-[#666] mb-6 font-body"
          >
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <span>&gt;</span>
            <span className="text-[#888]">Results</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-5xl lg:text-[72px] text-white font-bold tracking-tight-custom"
          >
            Real Transformations.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-[#888] text-lg mt-4 font-body max-w-lg mx-auto"
          >
            No filters. No gimmicks. Just consistency, coaching, and real results from real clients.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex items-center justify-center gap-6 mt-8 text-sm text-[#666] font-body"
          >
            <span className="flex items-center gap-1"><span className="text-[#F5C518] font-bold text-lg">1000+</span> Transformations</span>
            <span className="w-1 h-1 bg-[#333] rounded-full" />
            <span className="flex items-center gap-1"><span className="text-[#F5C518] font-bold text-lg">3+</span> Years</span>
          </motion.div>
        </div>
      </section>

      {/* Results Grid */}
      <section className="bg-[#111] py-16 lg:py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {transformations.map((item, i) => (
              <TransformationCard key={i} item={item} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <div className="section-divider" />
      <section className="bg-[#0D0D0D] py-16 lg:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(245,197,24,0.02)_0%,transparent_70%)]" />
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <ScrollFadeUp>
            <h2 className="font-display text-3xl lg:text-4xl text-white font-bold text-center tracking-tight-custom mb-14">
              What They Say
            </h2>
          </ScrollFadeUp>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.map((t, i) => (
              <ScrollFadeUp key={i} delay={i * 0.1}>
                <div className="card-premium p-6 h-full flex flex-col justify-between">
                  <p className="font-editorial text-lg italic text-white leading-relaxed">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-sm text-[#888] font-body">— {t.name}</span>
                    <div className="flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, j) => (
                        <Star key={j} className="w-3 h-3 text-[#F5C518] fill-[#F5C518]" />
                      ))}
                    </div>
                  </div>
                </div>
              </ScrollFadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <div className="section-divider" />
      <section className="bg-[#181818] py-16 lg:py-24 text-center px-6">
        <ScrollFadeUp>
          <h2 className="font-display text-2xl lg:text-3xl text-white font-bold tracking-tight-custom">
            Your transformation starts with one message.
          </h2>
          <p className="text-[#888] text-base mt-3 font-body">
            Join 1000+ people who chose to change.
          </p>
          <div className="flex gap-4 mt-8 justify-center flex-wrap">
            <motion.a
              href="https://wa.me/919505818494?text=Hi%20MonkFit%2C%20I%20want%20to%20start%20my%20transformation."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#F5C518] text-[#000] font-bold px-8 py-4 rounded-lg"
              whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(245,197,24,0.4)' }}
              whileTap={{ scale: 0.95 }}
            >
              Start Your Transformation
            </motion.a>
            <motion.a
              href="tel:+919505818494"
              className="border border-[#333] text-[#ccc] font-semibold px-8 py-4 rounded-lg"
              whileHover={{ scale: 1.05, borderColor: '#F5C518', color: '#F5C518' }}
              whileTap={{ scale: 0.95 }}
            >
              Call: +91 9505818494
            </motion.a>
          </div>
        </ScrollFadeUp>
      </section>
    </>
  );
}
