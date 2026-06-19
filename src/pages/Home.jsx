import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { Flame, TrendingUp, Heart, Star, ArrowRight } from 'lucide-react';

const WA_LINK =
  'https://wa.me/919505818494?text=Hi%20MonkFit%2C%20I%20want%20to%20know%20more%20about%20your%20coaching%20programmes.';

function ScrollFadeUp({ children, delay = 0, className = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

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

/* ─── HERO ─── */
function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const counters = [
    ['1000+', 'Clients'],
    ['3+', 'Years'],
    ['100%', 'Dedication'],
  ];

  return (
    <section ref={ref} className="min-h-screen relative flex items-center justify-center overflow-hidden">
      <motion.img
        src="/images/hero-bg.png"
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
        style={{ y: bgY }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-black/90" />

      <motion.div style={{ opacity }} className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="h-[2px] w-20 bg-[#F5C518] mx-auto mb-6 origin-center"
        />

        <motion.p
          initial={{ opacity: 0, y: 20, letterSpacing: '0.1em' }}
          animate={{ opacity: 1, y: 0, letterSpacing: '0.25em' }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-[#F5C518] text-[11px] font-body uppercase mb-6"
        >
          PERSONALISED FITNESS COACHING — ANYWHERE
        </motion.p>

        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-bold leading-[0.95] tracking-tight-custom text-[48px] sm:text-[64px] lg:text-[96px]"
          >
            <span className="text-white">Turn Fat </span>
            <motion.span
              className="text-[#F5C518] inline-block"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              Into Fit.
            </motion.span>
          </motion.h1>
        </div>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="w-16 h-px bg-[#F5C518]/50 mx-auto my-6 origin-left"
        />

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.1 }}
          className="text-[#999] text-lg font-body max-w-md mx-auto"
        >
          Personalised coaching. Real results. Online & Offline.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.3 }}
          className="flex gap-4 mt-8 justify-center flex-wrap"
        >
          <motion.a
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#F5C518] text-[#000] font-bold px-8 py-4 rounded-lg relative overflow-hidden group"
            whileHover={{ scale: 1.03, boxShadow: '0 0 40px rgba(245,197,24,0.4)' }}
            whileTap={{ scale: 0.97 }}
          >
            <span className="relative z-10">WhatsApp Us Now</span>
            <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500" />
          </motion.a>
          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
            <Link
              to="/services"
              className="border border-white/20 text-white backdrop-blur-sm px-8 py-4 rounded-lg inline-flex items-center gap-2 hover:border-[#F5C518]/50 hover:text-[#F5C518] transition-all duration-300"
            >
              View Services <ArrowRight size={16} />
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.6 }}
          className="flex gap-8 lg:gap-16 mt-14 justify-center flex-wrap text-center"
        >
          {counters.map(([num, label], i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 1.8 + i * 0.15, type: 'spring' }}
            >
              <div className="font-display text-3xl lg:text-4xl text-[#F5C518] font-bold">{num}</div>
              <div className="text-xs text-[#888] uppercase tracking-wider mt-1">{label}</div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-5 h-8 border-2 border-white/30 rounded-full flex justify-center pt-1.5"
        >
          <div className="w-1 h-2 bg-[#F5C518] rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ─── MARQUEE STRIP ─── */
function MarqueeStrip() {
  const text = '⚡ FAT LOSS · 💪 BODY TRANSFORMATION · 🥗 NUTRITION · 🏋️ STRENGTH · 🔥 ONLINE COACHING · ';

  return (
    <div className="bg-[#F5C518] h-11 overflow-hidden flex items-center">
      <motion.div
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
        className="flex whitespace-nowrap"
      >
        {Array.from({ length: 8 }).map((_, i) => (
          <span key={i} className="font-display text-[13px] font-bold tracking-[0.1em] text-[#000] px-2">
            {text}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

/* ─── SOCIAL PROOF ─── */
function SocialProof() {
  const stats = [
    ['1000+', 'Clients Transformed'],
    ['3+', 'Years of Coaching'],
    ['Worldwide', 'Online & Offline'],
  ];

  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section className="bg-[#141414] py-16 lg:py-20 relative overflow-hidden" ref={ref}>
      {/* Radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,#1A1600_0%,transparent_70%)]" />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-center items-center gap-10 md:gap-0">
          {stats.map(([num, label], i) => (
            <div key={label} className="flex-1 flex flex-col md:flex-row items-center w-full">
              <motion.div
                initial={{ opacity: 0, scale: 0.8, y: 30 }}
                animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="flex-1 text-center px-4 lg:px-8"
              >
                <div className="font-display text-5xl lg:text-[80px] text-[#F5C518] font-bold leading-none">
                  {num}
                </div>
                <div className="font-body text-[13px] text-[#888] uppercase tracking-[0.1em] mt-3">
                  {label}
                </div>
              </motion.div>
              {i < stats.length - 1 && (
                <div className="hidden md:block w-px h-16 bg-[#222] self-center" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── SERVICES TEASER ─── */
function ServicesTeaser() {
  const cards = [
    { icon: Flame, title: 'Fat Loss Programme', desc: 'Science-backed protocols to shed fat and keep it off permanently.', image: '/images/service_training.png' },
    { icon: TrendingUp, title: 'Body Transformation', desc: 'Complete physique overhaul — strength, aesthetics, and confidence.', image: '/images/coach.png' },
    { icon: Heart, title: 'Lifestyle Transformation', desc: 'Beyond the gym — sleep, stress, habits, and long-term wellness.', image: '/images/service_online.png' },
  ];

  return (
    <>
      <div className="section-divider" />
      <section className="bg-[#0D0D0D] py-16 lg:py-24">
        <div className="max-w-6xl mx-auto px-6">
          <ScrollFadeUp>
            <h2 className="font-display text-3xl lg:text-5xl text-white font-bold text-center tracking-tight-custom">
              What You Can Achieve
            </h2>
            <p className="text-[#888] text-lg text-center mt-4 max-w-lg mx-auto">
              Programmes built around your life, your body, your goals.
            </p>
          </ScrollFadeUp>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-14">
            {cards.map((card, i) => (
              <ScrollFadeUp key={card.title} delay={i * 0.15}>
                <motion.div
                  className="group card-premium overflow-hidden flex flex-col h-full cursor-pointer"
                  whileHover={{ y: -8, transition: { duration: 0.3 } }}
                >
                  <div className="relative h-44 w-full overflow-hidden">
                    <motion.img
                      src={card.image}
                      alt={card.title}
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-transparent to-transparent opacity-90" />
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <card.icon className="text-[#F5C518] w-7 h-7 mb-3 group-hover:scale-110 transition-transform duration-300" />
                    <h3 className="font-display text-xl text-white font-semibold">{card.title}</h3>
                    <p className="font-body text-[15px] text-[#888] leading-relaxed mt-3 flex-1">{card.desc}</p>
                    <div className="mt-4 flex items-center gap-1 text-[#F5C518] text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      Learn more <ArrowRight size={14} />
                    </div>
                  </div>
                </motion.div>
              </ScrollFadeUp>
            ))}
          </div>

          <ScrollFadeUp delay={0.3} className="text-center mt-12">
            <Link to="/services" className="inline-flex items-center gap-2 text-[#F5C518] font-body font-semibold hover:gap-3 transition-all duration-300">
              View All Services <ArrowRight size={16} />
            </Link>
          </ScrollFadeUp>
        </div>
      </section>
    </>
  );
}

/* ─── TRANSFORMATION TEASER ─── */
function TransformationTeaser() {
  const pairs = [
    { name: 'Client A — Lost 12kg in 90 days', tag: 'Fat Loss' },
    { name: 'Client B — Complete body recomposition', tag: 'Body Transformation' },
  ];

  return (
    <>
      <div className="section-divider" />
      <section className="bg-[#181818] py-16 lg:py-24">
        <div className="max-w-5xl mx-auto px-6">
          <ScrollFadeUp>
            <h2 className="font-display text-3xl lg:text-4xl text-white font-bold text-center tracking-tight-custom">
              Real Transformations. Not Filters.
            </h2>
            <p className="text-[#888] text-lg text-center mt-4">
              See what MonkFit clients have achieved.
            </p>
          </ScrollFadeUp>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
            {pairs.map((pair, i) => (
              <ScrollFadeUp key={pair.name} delay={i * 0.15}>
                <motion.div
                  className="card-premium p-4 group"
                  whileHover={{ y: -4, borderColor: 'rgba(245,197,24,0.3)' }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex gap-2">
                    <div className="relative w-1/2 overflow-hidden rounded-lg">
                      <img src="/images/before.png" className="w-full object-cover aspect-[3/4] group-hover:scale-105 transition-transform duration-500" alt="Before" />
                      <span className="absolute bottom-2 left-2 text-[11px] text-[#666] uppercase tracking-wider font-body bg-black/70 backdrop-blur-sm px-2 py-1 rounded">
                        BEFORE
                      </span>
                    </div>
                    <div className="relative w-1/2 overflow-hidden rounded-lg">
                      <img src="/images/after.png" className="w-full object-cover aspect-[3/4] group-hover:scale-105 transition-transform duration-500" alt="After" />
                      <span className="absolute bottom-2 left-2 text-[11px] text-[#F5C518] uppercase tracking-wider font-body bg-black/70 backdrop-blur-sm px-2 py-1 rounded">
                        AFTER
                      </span>
                    </div>
                  </div>
                  <p className="text-sm text-[#888] mt-3 font-body">{pair.name}</p>
                  <span className="text-[11px] text-[#F5C518] bg-[#F5C518]/10 px-2 py-0.5 rounded mt-1 inline-block font-body">
                    {pair.tag}
                  </span>
                </motion.div>
              </ScrollFadeUp>
            ))}
          </div>

          <ScrollFadeUp delay={0.3} className="text-center mt-10">
            <Link to="/results" className="inline-flex items-center gap-2 text-[#F5C518] font-body font-semibold hover:gap-3 transition-all duration-300">
              See All Results <ArrowRight size={16} />
            </Link>
          </ScrollFadeUp>
        </div>
      </section>
    </>
  );
}

/* ─── TESTIMONIAL ─── */
function HeroQuote() {
  return (
    <>
      <div className="section-divider" />
      <section className="bg-[#111] py-16 lg:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(245,197,24,0.03)_0%,transparent_70%)]" />
        <ScrollFadeUp className="max-w-3xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="font-editorial text-2xl lg:text-4xl italic text-white leading-relaxed">
              &ldquo;Lost 12kg in 3 months. MonkFit changed my entire relationship with fitness.&rdquo;
            </p>
            <div className="mt-6 flex items-center justify-center gap-2">
              <span className="text-[#888] text-sm font-body">— MonkFit Client</span>
              {Array.from({ length: 5 }).map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                >
                  <Star className="w-3.5 h-3.5 text-[#F5C518] fill-[#F5C518]" />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </ScrollFadeUp>
      </section>
    </>
  );
}

/* ─── CTA BANNER ─── */
function CtaBanner() {
  return (
    <section className="relative py-16 lg:py-24 text-center overflow-hidden">
      <div className="absolute inset-0 bg-[#F5C518]" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23000%22%20fill-opacity%3D%220.03%22%3E%3Cpath%20d%3D%22M36%2034v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6%2034v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6%204V0H4v4H0v2h4v4h2V6h4V4H6z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E')] opacity-50" />

      <div className="max-w-3xl mx-auto px-6 relative z-10">
        <ScrollFadeUp>
          <h2 className="font-display text-3xl lg:text-5xl text-[#000] font-bold tracking-tight-custom">
            Ready to Turn Fat Into Fit?
          </h2>
          <p className="font-body text-lg text-[#1A1A1A] mt-4">
            Join 1000+ people who chose to change. Start with a free consultation.
          </p>
        </ScrollFadeUp>

        <ScrollFadeUp delay={0.2}>
          <div className="flex gap-4 mt-8 justify-center flex-wrap flex-col sm:flex-row">
            <motion.a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#0D0D0D] text-[#F5C518] font-bold px-8 py-4 rounded-lg w-full sm:w-auto"
              whileHover={{ scale: 1.05, boxShadow: '0 10px 40px rgba(0,0,0,0.3)' }}
              whileTap={{ scale: 0.95 }}
            >
              WhatsApp Us Now
            </motion.a>
            <motion.a
              href="tel:+919505818494"
              className="border-2 border-[#000] text-[#000] font-bold px-8 py-4 rounded-lg w-full sm:w-auto"
              whileHover={{ scale: 1.05, backgroundColor: 'rgba(0,0,0,0.1)' }}
              whileTap={{ scale: 0.95 }}
            >
              Call: +91 9505818494
            </motion.a>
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
