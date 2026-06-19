import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { Flame, Dumbbell, RefreshCw, HeartPulse, Apple, Monitor, ArrowRight } from 'lucide-react';

const icons = { Flame, Dumbbell, RefreshCw, HeartPulse, Apple, Monitor };

const services = [
  { icon: 'Flame', title: 'Fat Loss Transformation', desc: 'Science-backed fat loss protocols designed around your metabolism, lifestyle, and food preferences.' },
  { icon: 'Dumbbell', title: 'Muscle Building', desc: 'Structured hypertrophy programmes to build lean muscle, increase strength, and improve aesthetics.' },
  { icon: 'RefreshCw', title: 'Body Recomposition', desc: 'Lose fat and gain muscle simultaneously with precision nutrition and progressive training.' },
  { icon: 'HeartPulse', title: 'Lifestyle Coaching', desc: 'Beyond workouts — sleep, stress management, habits, and long-term wellness strategies.' },
  { icon: 'Apple', title: 'Nutrition Coaching', desc: 'Customised meal plans built around foods you enjoy. No bland diets, no guesswork.' },
  { icon: 'Monitor', title: 'Online Personal Training', desc: 'The full MonkFit experience from anywhere — workout plans, check-ins, and daily support.' },
];

const processSteps = [
  { num: '01', title: 'Assessment', desc: 'Complete body composition & lifestyle analysis' },
  { num: '02', title: 'Custom Plan', desc: 'Personalised nutrition & training programme' },
  { num: '03', title: 'Weekly Tracking', desc: 'Progress check-ins & accountability' },
  { num: '04', title: 'Adjustments', desc: 'Data-driven plan modifications' },
  { num: '05', title: 'Sustainable Results', desc: 'Lasting transformation, not temporary fixes' },
];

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

function ServiceCard({ service, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  const Icon = icons[service.icon];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50, scale: 0.95 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -6, transition: { duration: 0.25 } }}
      className="card-premium p-8 flex flex-col group cursor-pointer"
    >
      <motion.div
        whileHover={{ rotate: [0, -10, 10, 0], scale: 1.2 }}
        transition={{ duration: 0.5 }}
      >
        <Icon className="text-[#F5C518] w-8 h-8" />
      </motion.div>
      <h3 className="font-display text-xl text-white font-bold mt-4 group-hover:text-[#F5C518] transition-colors duration-300">
        {service.title}
      </h3>
      <p className="font-body text-[15px] text-[#888] leading-relaxed mt-3 flex-1">
        {service.desc}
      </p>
      <a
        href={`https://wa.me/919505818494?text=Hi%20MonkFit%2C%20I%20am%20interested%20in%20${encodeURIComponent(service.title)}.`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1 text-[#F5C518] text-sm font-body font-semibold mt-5 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0"
      >
        Enquire <ArrowRight size={14} />
      </a>
    </motion.div>
  );
}

export default function Services() {
  const processRef = useRef(null);
  const processInView = useInView(processRef, { once: true, margin: '-80px' });
  const diffRef = useRef(null);
  const diffInView = useInView(diffRef, { once: true, margin: '-80px' });

  return (
    <>
      {/* Hero */}
      <section className="bg-[#0D0D0D] text-center px-6 pt-20 pb-8 lg:pt-28 lg:pb-12 relative overflow-hidden">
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
            <span className="text-[#888]">Services</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-5xl lg:text-[64px] text-white font-bold tracking-tight-custom"
          >
            What You Can Achieve
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-[#888] text-lg mt-4 max-w-xl mx-auto font-body"
          >
            Every programme is built around you — your body, your schedule, your goals.
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="max-w-6xl mx-auto px-6 py-16 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>
      </section>

      {/* Process Section */}
      <div className="section-divider" />
      <section className="bg-[#141414] py-16 lg:py-24" ref={processRef}>
        <div className="max-w-6xl mx-auto px-6">
          <ScrollFadeUp>
            <h2 className="font-display text-3xl lg:text-4xl text-white font-bold text-center tracking-tight-custom">
              How MonkFit Works
            </h2>
            <p className="text-[#F5C518] text-sm tracking-[0.1em] uppercase text-center mt-3 font-body">
              Our 90-Day Body Transformation Program Approach
            </p>
          </ScrollFadeUp>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 mt-14 relative">
            {/* Connecting line (desktop) */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={processInView ? { scaleX: 1 } : {}}
              transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="hidden lg:block absolute top-6 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-[#F5C518]/30 to-transparent origin-left"
            />

            {processSteps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 40, scale: 0.8 }}
                animate={processInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="text-center relative"
              >
                <motion.div
                  whileHover={{ scale: 1.15, boxShadow: '0 0 30px rgba(245,197,24,0.3)' }}
                  className="w-12 h-12 bg-[#F5C518] text-[#000] font-display font-bold text-sm rounded-full flex items-center justify-center mx-auto relative z-10"
                >
                  {step.num}
                </motion.div>
                <h3 className="font-display text-lg text-white font-semibold mt-4">
                  {step.title}
                </h3>
                <p className="font-body text-sm text-[#888] mt-2">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Differentiation Callout */}
      <div className="section-divider" />
      <section className="bg-[#0D0D0D] py-16 lg:py-24" ref={diffRef}>
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={diffInView ? { opacity: 1, scale: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="border border-[#F5C518]/20 bg-gradient-to-br from-[#F5C518]/5 to-transparent rounded-xl p-8 lg:p-12 text-center relative overflow-hidden"
          >
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-[#F5C518]/5 rounded-full blur-3xl" />
            <p className="font-display text-xl lg:text-2xl text-white font-bold leading-relaxed relative z-10">
              Most fitness coaches sell workouts. MonkFit sells{' '}
              <span className="text-[#F5C518] glow-text">doctor-reviewed transformation planning</span>,{' '}
              customised nutrition, structured training, and continuous accountability.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Bottom CTA */}
      <div className="section-divider" />
      <section className="bg-[#181818] py-16 lg:py-24 text-center px-6">
        <ScrollFadeUp>
          <h2 className="font-display text-2xl lg:text-3xl text-white font-bold tracking-tight-custom">
            Not sure which programme is right for you?
          </h2>
          <p className="text-[#888] text-lg mt-3 font-body">
            WhatsApp us — we'll figure it out together.
          </p>
          <motion.a
            href="https://wa.me/919505818494?text=Hi%20MonkFit%2C%20I%20need%20help%20choosing%20a%20programme."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-8 bg-[#F5C518] text-[#000] font-bold px-8 py-4 rounded-lg"
            whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(245,197,24,0.4)' }}
            whileTap={{ scale: 0.95 }}
          >
            Chat on WhatsApp
          </motion.a>
        </ScrollFadeUp>
      </section>
    </>
  );
}
