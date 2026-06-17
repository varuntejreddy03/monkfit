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

export default function About() {
  const storyLeftRef = useRef(null);
  const storyRightRef = useRef(null);
  
  const isLeftInView = useInView(storyLeftRef, { once: true, margin: '-100px' });
  const isRightInView = useInView(storyRightRef, { once: true, margin: '-100px' });

  const values = [
    { emoji: '🎯', title: 'Results First', desc: 'We measure success in kg lost, strength gained, and lives changed. Not Instagram likes.' },
    { emoji: '🤝', title: 'Accountability', desc: "You're never figuring it out alone. Daily check-ins, weekly reviews, constant support." },
    { emoji: '🇮🇳', title: 'Built for India', desc: 'Indian food, Indian schedules, Indian budgets. No imported templates — everything is customised.' },
  ];

  const stats = [
    { num: '6 Days', label: 'Available Weekly' },
    { num: 'WhatsApp', label: 'Direct Coach Access' },
    { num: '100%', label: 'Custom Programmes' },
  ];

  return (
    <div className="bg-bg min-h-screen font-body text-primary">
      {/* SECTION 1 — STORY (2 column) */}
      <section className="pt-12 pb-16 lg:pt-16 lg:pb-24">
        <div className="max-w-6xl mx-auto px-6">
          {/* Breadcrumb */}
          <div className="flex gap-2 items-center text-sm text-muted mb-12 font-body">
            <Link to="/" className="hover:text-primary transition-colors">Home</Link>
            <span className="text-[#333]">&gt;</span>
            <span className="text-muted">About</span>
          </div>

          <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">
            {/* Left Column */}
            <motion.div 
              ref={storyLeftRef}
              initial={{ opacity: 0, x: -30 }}
              animate={isLeftInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="w-full lg:w-2/5 relative"
            >
              <img 
                src="/images/coach.png" 
                alt="MonkFit Coach" 
                className="w-full aspect-[5/6] object-cover rounded-lg"
              />
              {/* Yellow corner accent */}
              <div className="absolute -top-2 -left-2 w-16 h-16 border-t-4 border-l-4 border-accent rounded-tl-lg pointer-events-none" />
            </motion.div>

            {/* Right Column */}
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
                Built This Because I Lived It.
              </h1>
              
              <div className="mt-6 space-y-4 font-body text-base text-muted leading-[1.7]">
                <p>
                  I know what it feels like to stare at the mirror and not recognise yourself. To try every diet, every YouTube workout, every shortcut — and still feel stuck. That was me before I found a system that actually worked.
                </p>
                <p>
                  MonkFit was born from that struggle. Not in a boardroom, but in a gym in Vizag, with one client who trusted me enough to try something different. That one client became five, then fifty, then five hundred.
                </p>
                <p>
                  Today, MonkFit is for anyone who's tired of starting over. Whether you're in Vizag or anywhere in India, we build programmes around your life — not the other way around.
                </p>
              </div>

              {/* Bullet Points */}
              <ul className="mt-8 space-y-3">
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 bg-accent rounded-full flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="text-[#000] w-3 h-3" />
                  </span>
                  <span className="text-muted text-sm font-body">
                    Customised for your body type and lifestyle
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 bg-accent rounded-full flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="text-[#000] w-3 h-3" />
                  </span>
                  <span className="text-muted text-sm font-body">
                    Online and offline options across India
                  </span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 2 — VALUES */}
      <div className="section-divider" />
      <section className="bg-bg-alt py-16 lg:py-24">
        <div className="max-w-5xl mx-auto px-6">
          <ScrollFadeUp>
            <h2 className="font-display text-3xl lg:text-4xl text-primary font-bold text-center tracking-tight-custom mb-12">
              What We Stand For
            </h2>
          </ScrollFadeUp>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map((val, index) => (
              <ScrollFadeUp key={val.title} delay={index * 0.1}>
                <div className="card-premium p-8 text-center h-full flex flex-col items-center">
                  <span className="text-4xl mb-4" role="img" aria-label={val.title}>
                    {val.emoji}
                  </span>
                  <h3 className="font-display text-xl text-primary font-semibold mt-2 tracking-tight-custom">
                    {val.title}
                  </h3>
                  <p className="font-body text-[15px] text-muted leading-relaxed mt-3">
                    {val.desc}
                  </p>
                </div>
              </ScrollFadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3 — CREDENTIALS/NUMBERS */}
      <div className="section-divider" />
      <section className="bg-radial-glow py-20 lg:py-28">
        <div className="max-w-4xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-center items-stretch gap-8 md:gap-0">
            {stats.map((stat, index) => (
              <div key={stat.label} className="flex-1 flex flex-col md:flex-row items-center">
                <div className="flex-1 text-center px-4 lg:px-8">
                  <div className="font-display text-4xl lg:text-6xl text-accent font-bold leading-none">
                    {stat.num}
                  </div>
                  <div className="font-body text-[13px] text-muted uppercase tracking-[0.1em] mt-3">
                    {stat.label}
                  </div>
                </div>
                {index < stats.length - 1 && (
                  <div className="hidden md:block w-px h-16 bg-border self-center" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4 — MINI CTA */}
      <div className="section-divider" />
      <section className="bg-bg py-16 lg:py-24 text-center px-6">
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
