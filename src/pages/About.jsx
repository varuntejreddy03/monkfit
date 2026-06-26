import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';

const WA_LINK = 'https://wa.me/919505818494?text=Hi%20MonkFit%2C%20I%20want%20to%20start%20my%20transformation.';

function ScrollFadeUp({ children, delay = 0, className = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.5, ease: 'easeOut', delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const features = [
  '1000+ Transformations Guided',
  'Evidence-Based Nutrition Protocols',
  'Structured Training Systems',
  'Personalised Transformation Planning',
  'Health Marker & Blood Work Assessment',
  'Online & Offline Coaching',
  'Sustainable Results Without Guesswork',
];

const pillars = [
  {
    title: 'Science Over Guesswork',
    desc: 'Evidence-based protocols and structured systems designed to produce measurable results.',
  },
  {
    title: 'Personalised, Not Standardised',
    desc: 'Your transformation plan is built around your body, lifestyle, health markers, and goals.',
  },
  {
    title: 'Results That Last',
    desc: 'We focus on sustainable fat loss, muscle gain, and long-term health — not temporary changes.',
  },
];

export default function About() {
  const storyLeftRef = useRef(null);
  const storyRightRef = useRef(null);
  const isLeftInView = useInView(storyLeftRef, { once: true, margin: '-100px' });
  const isRightInView = useInView(storyRightRef, { once: true, margin: '-100px' });

  return (
    <div className="bg-[#0D0D0D] min-h-screen font-body text-primary">
      {/* SECTION 1 — THE COACH */}
      <section className="pt-12 pb-16 lg:pt-16 lg:pb-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex gap-2 items-center text-sm text-muted mb-12 font-body">
            <Link to="/" className="hover:text-primary transition-colors">Home</Link>
            <span className="text-[#333]">&gt;</span>
            <span className="text-muted">About</span>
          </div>

          <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">
            {/* Left Column — Image */}
            <motion.div
              ref={storyLeftRef}
              initial={{ opacity: 0, x: -30 }}
              animate={isLeftInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="w-full lg:w-2/5 relative"
            >
              <img
                src="/Monkfitowner .png"
                alt="MonkFit Coach"
                className="w-full aspect-[5/6] object-cover rounded-lg"
              />
              <div className="absolute -top-2 -left-2 w-16 h-16 border-t-4 border-l-4 border-accent rounded-tl-lg pointer-events-none" />
            </motion.div>

            {/* Right Column — Copy */}
            <motion.div
              ref={storyRightRef}
              initial={{ opacity: 0, x: 30 }}
              animate={isRightInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="w-full lg:w-3/5"
            >
              <span className="text-accent text-xs tracking-[0.15em] font-body uppercase block mb-4">
                THE COACH
              </span>
              <h1 className="font-display text-3xl lg:text-[42px] text-primary font-bold leading-[1.1] tracking-tight-custom">
                Evidence-Based Coaching. Proven Results.
              </h1>

              <div className="mt-6 space-y-4 font-body text-base text-muted leading-[1.7]">
                <p>
                  At MonkFit, we believe successful body transformation is built on assessment, strategy, and execution — not guesswork.
                </p>
                <p>
                  We don't build programmes based on weight alone. We evaluate your body composition, lifestyle, health indicators, training capacity, and long-term objectives before designing your transformation roadmap.
                </p>
                <p>
                  Every programme begins with a comprehensive assessment. We analyse your physique, lifestyle, training background, recovery patterns, health markers, and available blood work to create a strategy tailored specifically to you.
                </p>
                <p>
                  Our coaching combines evidence-based nutrition protocols, structured training systems, progress tracking, and continuous accountability to deliver measurable and sustainable results.
                </p>
                <p className="text-primary font-semibold">
                  No fad diets. No shortcuts. No one-size-fits-all programmes.
                </p>
                <p>
                  Whether your goal is fat loss, muscle gain, body recomposition, or overall health improvement, every recommendation is built around your individual requirements and supported by proven coaching principles.
                </p>
                <p>
                  Having guided hundreds of successful transformations, MonkFit continues to focus on what matters most: helping clients achieve lasting results through personalised coaching, practical systems, and a science-backed approach.
                </p>
                <p className="text-primary italic">
                  Because transformation is not about following trends. It's about following the right plan.
                </p>
              </div>
            </motion.div>
          </div>

          {/* Feature Grid */}
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {features.map((feature, i) => (
              <ScrollFadeUp key={feature} delay={i * 0.05}>
                <div className="flex items-center gap-3 bg-surface border border-border rounded-lg px-5 py-4">
                  <span className="w-6 h-6 bg-accent rounded-full flex items-center justify-center shrink-0">
                    <Check className="text-[#000] w-3.5 h-3.5" />
                  </span>
                  <span className="text-sm text-primary font-body">{feature}</span>
                </div>
              </ScrollFadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2 — WHAT WE STAND FOR */}
      <div className="section-divider" />
      <section className="bg-[#141414] py-16 lg:py-24">
        <div className="max-w-5xl mx-auto px-6">
          <ScrollFadeUp>
            <h2 className="font-display text-3xl lg:text-4xl text-primary font-bold text-center tracking-tight-custom mb-12">
              What We Stand For
            </h2>
          </ScrollFadeUp>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pillars.map((pillar, index) => (
              <ScrollFadeUp key={pillar.title} delay={index * 0.1}>
                <div className="card-premium p-8 text-center h-full flex flex-col items-center">
                  <h3 className="font-display text-xl text-accent font-semibold tracking-tight-custom">
                    {pillar.title}
                  </h3>
                  <p className="font-body text-[15px] text-muted leading-relaxed mt-3">
                    {pillar.desc}
                  </p>
                </div>
              </ScrollFadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <div className="section-divider" />
      <section className="bg-[#181818] py-16 lg:py-24 text-center px-6">
        <div className="max-w-3xl mx-auto">
          <ScrollFadeUp>
            <h2 className="font-display text-2xl lg:text-3xl text-primary font-bold tracking-tight-custom">
              Ready to work with us?
            </h2>
            <p className="text-muted text-lg mt-3 font-body">
              Start with a free consultation. No pressure, no hard sell.
            </p>
            <div className="mt-8">
              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-accent text-[#000] font-bold px-8 py-4 rounded-lg btn-glow transition-all duration-200"
              >
                Start Your Transformation
              </a>
            </div>
          </ScrollFadeUp>
        </div>
      </section>
    </div>
  );
}
