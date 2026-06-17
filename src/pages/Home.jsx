import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { Flame, TrendingUp, Heart, Star } from 'lucide-react';

const WA_LINK =
  'https://wa.me/919505818494?text=Hi%20MonkFit%2C%20I%20want%20to%20know%20more%20about%20your%20coaching%20programmes.';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: 'easeOut', delay },
});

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

/* ─── SECTION 1 — HERO ─── */
function Hero() {
  const counters = [
    ['500+', 'Clients'],
    ['3+', 'Years'],
    ['100%', 'Dedication'],
  ];

  return (
    <section className="min-h-[calc(100vh-4rem)] relative flex items-center justify-center">
      <img
        src="/images/hero-bg.png"
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/75" />

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <motion.div
          initial={{ width: 40 }}
          animate={{ width: 80 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="h-[2px] bg-accent mx-auto mb-6"
        />

        <motion.p {...fadeUp(0.2)} className="text-accent text-[11px] tracking-[0.25em] font-body uppercase mb-6">
          VIZAG&apos;S PREMIER FITNESS COACHING
        </motion.p>

        <motion.h1
          {...fadeUp(0.3)}
          className="font-display font-bold leading-[0.9] hero-glow tracking-tight-custom text-[44px] lg:text-[88px]"
        >
          <span className="text-primary">Turn Fat</span>
          <br />
          <span className="text-accent">Into Fit.</span>
        </motion.h1>

        <motion.hr {...fadeUp(0.5)} className="w-20 h-px bg-accent mx-auto my-5 border-0" />

        <motion.p {...fadeUp(0.6)} className="text-muted text-lg font-body max-w-md mx-auto">
          Personalised coaching. Real results. Online &amp; Offline.
        </motion.p>

        <motion.div {...fadeUp(0.8)} className="flex gap-4 mt-8 justify-center flex-wrap">
          <a
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-accent text-[#000] font-bold px-8 py-4 rounded-lg btn-glow"
          >
            WhatsApp Us Now
          </a>
          <Link
            to="/services"
            className="border border-white/20 text-primary bg-transparent backdrop-blur-sm px-8 py-4 rounded-lg transition-all duration-200 hover:bg-white/5"
          >
            View Services
          </Link>
        </motion.div>

        <motion.div {...fadeUp(1.0)} className="flex gap-8 lg:gap-16 mt-12 justify-center flex-wrap text-center">
          {counters.map(([num, label]) => (
            <div key={label}>
              <div className="font-display text-2xl lg:text-3xl text-accent font-bold">{num}</div>
              <div className="text-xs text-muted uppercase tracking-wider mt-1">{label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ─── SECTION 2 — MARQUEE STRIP ─── */
function MarqueeStrip() {
  const text = '⚡ FAT LOSS · 💪 BODY TRANSFORMATION · 🥗 NUTRITION · 🏋️ STRENGTH · 🔥 ONLINE COACHING · 📍 VIZAG · ';

  return (
    <div className="bg-accent h-11 overflow-hidden flex items-center">
      <div className="marquee-track flex whitespace-nowrap">
        {Array.from({ length: 8 }).map((_, i) => (
          <span key={i} className="font-display text-[13px] font-bold tracking-[0.1em] text-[#000] px-2">
            {text}
          </span>
        ))}
      </div>
    </div>
  );
}

function SocialProof() {
  const stats = [
    ['500+', 'Clients Transformed'],
    ['3+', 'Years of Coaching'],
    ['Pan-India', 'Online Reach'],
  ];

  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section className="bg-radial-glow py-12 lg:py-16" ref={ref}>
      <div className="max-w-5xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-center items-center gap-10 md:gap-0">
          {stats.map(([num, label], i) => (
            <div key={label} className="flex-1 flex flex-col md:flex-row items-center w-full">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.5, ease: 'easeOut', delay: i * 0.15 }}
                className="flex-1 text-center px-4 lg:px-8"
              >
                <div className="font-display text-5xl lg:text-[80px] text-accent font-bold leading-none">
                  {num}
                </div>
                <div className="font-body text-[13px] text-muted uppercase tracking-[0.1em] mt-3">
                  {label}
                </div>
              </motion.div>
              {i < stats.length - 1 && (
                <div className="hidden md:block w-px h-16 bg-border self-center" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── SECTION 4 — SERVICES TEASER ─── */
function ServicesTeaser() {
  const cards = [
    { icon: Flame, title: 'Fat Loss Programme', desc: 'Science-backed protocols to shed fat and keep it off permanently.', image: '/images/service_training.png' },
    { icon: TrendingUp, title: 'Body Transformation', desc: 'Complete physique overhaul — strength, aesthetics, and confidence.', image: '/images/coach.png' },
    { icon: Heart, title: 'Lifestyle Transformation', desc: 'Beyond the gym — sleep, stress, habits, and long-term wellness.', image: '/images/service_online.png' },
  ];

  return (
    <>
      <div className="section-divider" />
      <section className="bg-bg py-12 lg:py-16">
        <div className="max-w-6xl mx-auto px-6">
          <ScrollFadeUp>
            <h2 className="font-display text-3xl lg:text-5xl text-primary font-bold text-center tracking-tight-custom">
              What We Offer
            </h2>
            <p className="text-muted text-lg text-center mt-4 max-w-lg mx-auto">
              Programmes built around your life, your body, your goals.
            </p>
          </ScrollFadeUp>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            {cards.map((card, i) => (
              <ScrollFadeUp key={card.title} delay={i * 0.1}>
                <div className="card-premium overflow-hidden flex flex-col justify-between h-full">
                  {card.image && (
                    <div className="relative h-40 w-full overflow-hidden">
                      <img
                        src={card.image}
                        alt={card.title}
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] to-transparent opacity-80" />
                    </div>
                  )}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <card.icon className="text-accent w-7 h-7 mb-4" />
                      <h3 className="font-display text-xl text-primary font-semibold mt-2">{card.title}</h3>
                      <p className="font-body text-[15px] text-muted leading-relaxed mt-3">{card.desc}</p>
                    </div>
                  </div>
                </div>
              </ScrollFadeUp>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link to="/services" className="text-accent font-body font-semibold text-sm hover:underline underline-offset-4">
              View All 6 Services →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

/* ─── SECTION 5 — TRANSFORMATION TEASER ─── */
function TransformationTeaser() {
  const pairs = [
    { name: 'Ravi K. — Lost 12kg in 90 days', tag: 'Fat Loss' },
    { name: 'Priya M. — Complete body recomposition', tag: 'Body Transformation' },
  ];

  return (
    <>
      <div className="section-divider" />
      <section className="bg-bg-alt py-12 lg:py-16">
        <div className="max-w-5xl mx-auto px-6">
          <ScrollFadeUp>
            <h2 className="font-display text-3xl lg:text-4xl text-primary font-bold text-center tracking-tight-custom">
              Real Transformations. Not Filters.
            </h2>
            <p className="text-muted text-lg text-center mt-4">
              See what MonkFit clients have achieved.
            </p>
          </ScrollFadeUp>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
            {pairs.map((pair, i) => (
              <ScrollFadeUp key={pair.name} delay={i * 0.15}>
                <div className="card-premium p-4">
                  <div className="flex gap-2">
                    <div className="relative w-1/2">
                      <img src="/images/before.png" className="w-full rounded-lg object-cover aspect-[3/4]" alt="Before" />
                      <span className="absolute bottom-2 left-2 text-[11px] text-[#666] uppercase tracking-wider font-body bg-black/60 px-2 py-1 rounded">
                        BEFORE
                      </span>
                    </div>
                    <div className="relative w-1/2">
                      <img src="/images/after.png" className="w-full rounded-lg object-cover aspect-[3/4]" alt="After" />
                      <span className="absolute bottom-2 left-2 text-[11px] text-accent uppercase tracking-wider font-body bg-black/60 px-2 py-1 rounded">
                        AFTER
                      </span>
                    </div>
                  </div>
                  <p className="text-sm text-muted mt-3 font-body">{pair.name}</p>
                  <span className="text-[11px] text-accent bg-accent/10 px-2 py-0.5 rounded mt-1 inline-block font-body">
                    {pair.tag}
                  </span>
                </div>
              </ScrollFadeUp>
            ))}
          </div>

          <Link to="/results" className="text-accent font-body font-semibold text-sm hover:underline underline-offset-4 block text-center mt-10">
            See All Results →
          </Link>
        </div>
      </section>
    </>
  );
}

/* ─── SECTION 6 — HERO QUOTE ─── */
function HeroQuote() {
  return (
    <>
      <div className="section-divider" />
      <section className="bg-bg py-12 lg:py-16">
        <ScrollFadeUp className="max-w-3xl mx-auto px-6 text-center">
          <p className="font-editorial text-2xl lg:text-4xl italic text-primary leading-relaxed">
            &ldquo;Lost 12kg in 3 months. MonkFit changed my entire relationship with fitness.&rdquo;
          </p>
          <div className="mt-6 flex items-center justify-center gap-2">
            <span className="text-muted text-sm font-body">— Ravi K., Vizag</span>
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="w-3.5 h-3.5 text-accent fill-accent" />
            ))}
          </div>
        </ScrollFadeUp>
      </section>
    </>
  );
}

/* ─── SECTION 7 — CTA BANNER ─── */
function CtaBanner() {
  return (
    <section className="cta-angled bg-accent py-12 lg:py-16 text-center">
      <div className="max-w-3xl mx-auto px-6">
        <ScrollFadeUp>
          <h2 className="font-display text-3xl lg:text-5xl text-[#000] font-bold tracking-tight-custom">
            Ready to Turn Fat Into Fit?
          </h2>
          <p className="font-body text-lg text-[#1A1A1A] mt-4">
            Join 500+ people who chose to change. Start with a free consultation.
          </p>
        </ScrollFadeUp>

        <ScrollFadeUp delay={0.15}>
          <div className="flex gap-4 mt-8 justify-center flex-wrap flex-col sm:flex-row">
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-bg text-accent font-semibold px-6 py-3 rounded-lg transition-all duration-200 hover:bg-[#1a1a1a] w-full sm:w-auto"
            >
              WhatsApp Us Now
            </a>
            <a
              href="tel:+919505818494"
              className="border border-[#000] text-[#000] bg-transparent font-semibold px-6 py-3 rounded-lg transition-all duration-200 hover:bg-black/10 w-full sm:w-auto"
            >
              Call: 9505818494
            </a>
          </div>
        </ScrollFadeUp>
      </div>
    </section>
  );
}

/* ─── PAGE ─── */
export default function Home() {
  return (
    <>
      <Hero />
      <MarqueeStrip />
      <SocialProof />
      <ServicesTeaser />
      <TransformationTeaser />
      <HeroQuote />
      <CtaBanner />
    </>
  );
}
