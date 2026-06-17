import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { Flame, TrendingUp, Apple, Monitor, MapPin, Heart } from 'lucide-react';

const icons = { Flame, TrendingUp, Apple, Monitor, MapPin, Heart };

const services = [
  {
    num: '01',
    icon: 'Flame',
    title: 'Fat Loss Programme',
    desc: 'Science-backed fat loss protocols designed around your metabolism, lifestyle, and food preferences.',
    includes: ['Custom calorie & macro targets', 'Weekly check-ins', 'Plateau-busting adjustments'],
    image: '/images/service_training.png',
  },
  {
    num: '02',
    icon: 'TrendingUp',
    title: 'Body Transformation',
    desc: 'Complete physique rebuild — from body composition to strength benchmarks to the way you carry yourself.',
    includes: ['Training programme', 'Nutrition plan', 'Monthly assessments'],
    image: '/images/coach.png',
  },
  {
    num: '03',
    icon: 'Apple',
    title: 'Nutrition & Diet Planning',
    desc: 'Indian food-first meal plans. No bland boiled chicken. Plans built around what you actually eat.',
    includes: ['Full meal plan', 'Recipe suggestions', 'Supplement guidance'],
    image: '/images/service_nutrition.png',
  },
  {
    num: '04',
    icon: 'Monitor',
    title: 'Online Coaching',
    desc: 'The full MonkFit experience from anywhere in India — workout plans, check-ins, and WhatsApp support daily.',
    includes: ['Custom workout plan', 'WhatsApp access', 'Form video reviews'],
    image: '/images/service_online.png',
  },
  {
    num: '05',
    icon: 'MapPin',
    title: 'Offline Coaching',
    desc: 'In-person sessions in Vizag with hands-on coaching, real-time form correction, and direct accountability.',
    includes: ['1-on-1 sessions', 'Progress tracking', 'In-gym support'],
    image: '/images/service_training.png',
  },
  {
    num: '06',
    icon: 'Heart',
    title: 'Lifestyle Transformation',
    desc: 'Fitness is the vehicle. The destination is a better life — better sleep, less stress, more energy, sharper focus.',
    includes: ['Habit coaching', 'Sleep & recovery guidance', 'Mindset work'],
    image: '/images/service_online.png',
  },
];

function ServiceCard({ service, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const Icon = icons[service.icon];
  const encodedTitle = encodeURIComponent(service.title);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: 'easeOut' }}
      className="card-premium overflow-hidden flex flex-col justify-between"
    >
      {service.image && (
        <div className="relative h-48 w-full overflow-hidden">
          <img
            src={service.image}
            alt={service.title}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] to-transparent opacity-80" />
        </div>
      )}
      <div className="p-8 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex justify-between items-start">
            <Icon className="text-accent w-8 h-8" />
            <span className="text-[48px] font-display font-bold text-[#1F1F1F] leading-none">
              {service.num}
            </span>
          </div>
          <h3 className="font-display text-2xl text-primary font-bold mt-4 tracking-tight-custom">
            {service.title}
          </h3>
          <p className="font-body text-[15px] text-muted leading-relaxed mt-3">
            {service.desc}
          </p>
          <ul className="mt-4 space-y-2">
            {service.includes.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="text-accent text-sm">✓</span>
                <span className="text-muted text-sm font-body">{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-5">
          <a
            href={`https://wa.me/919505818494?text=Hi%20MonkFit%2C%20I%20am%20interested%20in%20${encodedTitle}.`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent text-sm font-body font-semibold hover:underline underline-offset-4"
          >
            Enquire About This →
          </a>
        </div>
      </div>
    </motion.div>
  );
}

export default function Services() {
  return (
    <>
      {/* Hero */}
      <section className="bg-bg text-center px-6 pt-16 pb-8 lg:pt-20 lg:pb-10">
        <div className="flex gap-2 items-center justify-center text-sm text-[#666] mb-6 font-body">
          <Link to="/" className="hover:text-primary transition-colors">Home</Link>
          <span>&gt;</span>
          <span className="text-muted">Services</span>
        </div>
        <h1 className="font-display text-5xl lg:text-[64px] text-primary font-bold tracking-tight-custom">
          What We Offer
        </h1>
        <p className="text-muted text-lg mt-4 max-w-xl mx-auto font-body">
          Every programme is built around you — your body, your schedule, your goals.
        </p>
      </section>

      {/* Services Grid */}
      <section className="max-w-6xl mx-auto px-6 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {services.map((service, i) => (
            <ServiceCard key={service.num} service={service} index={i} />
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <div className="section-divider" />
      <section className="bg-bg-alt py-16 lg:py-24 text-center px-6">
        <h2 className="font-display text-2xl lg:text-3xl text-primary font-bold tracking-tight-custom">
          Not sure which programme is right for you?
        </h2>
        <p className="text-muted text-lg mt-3 font-body">
          WhatsApp us — we'll figure it out together.
        </p>
        <div className="mt-8">
          <a
            href="https://wa.me/919505818494?text=Hi%20MonkFit%2C%20I%20need%20help%20choosing%20a%20programme."
            target="_blank"
            rel="noopener noreferrer"
            className="bg-whatsapp text-white font-semibold px-8 py-4 rounded-lg transition-all duration-200 hover:brightness-110 inline-block"
          >
            Chat on WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}
