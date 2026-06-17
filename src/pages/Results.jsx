import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { Star } from 'lucide-react';

const results = [
  { name: 'Ravi K.', result: 'Lost 12kg in 90 days', tag: 'Fat Loss' },
  { name: 'Priya M.', result: 'Complete body recomposition', tag: 'Body Transformation' },
  { name: 'Sai T.', result: 'Lost 8kg, gained confidence', tag: 'Fat Loss' },
  { name: 'Anjali R.', result: 'From sedentary to athletic', tag: 'Lifestyle Transformation' },
  { name: 'Vikram S.', result: 'Lost 15kg in 5 months', tag: 'Fat Loss' },
  { name: 'Meera D.', result: 'Strength and flexibility transformed', tag: 'Body Transformation' },
];

const testimonials = [
  { quote: 'Lost 12kg in 3 months. The nutrition plan was the game changer.', name: 'Ravi K.', location: 'Vizag' },
  { quote: 'Best investment I made. Online coaching made it so easy to stay consistent.', name: 'Priya M.', location: 'Hyderabad' },
  { quote: 'MonkFit didn\u2019t just change my body \u2014 it changed how I think about fitness.', name: 'Sai T.', location: 'Vizag' },
  { quote: 'I never thought I could enjoy working out. Now I look forward to every session.', name: 'Anjali R.', location: 'Bangalore' },
  { quote: 'The accountability and daily check-ins made all the difference. 10/10 recommend.', name: 'Vikram S.', location: 'Mumbai' },
];

function ResultCard({ item, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: 'easeOut' }}
      className="card-premium overflow-hidden"
    >
      <div className="flex gap-1 p-3">
        <div className="relative w-1/2">
          <img
            src="/images/before.png"
            alt={`${item.name} before`}
            className="rounded-lg object-cover aspect-[3/4] w-full"
          />
          <span className="absolute bottom-2 left-2 text-[11px] text-[#666] uppercase tracking-wider font-body bg-black/60 px-2 py-0.5 rounded">
            Before
          </span>
        </div>
        <div className="relative w-1/2">
          <img
            src="/images/after.png"
            alt={`${item.name} after`}
            className="rounded-lg object-cover aspect-[3/4] w-full"
          />
          <span className="absolute bottom-2 left-2 text-[11px] text-accent uppercase tracking-wider font-body bg-black/60 px-2 py-0.5 rounded">
            After
          </span>
        </div>
      </div>
      <div className="px-4 pb-4 pt-2">
        <p className="text-sm text-muted font-body">
          {item.name} — {item.result}
        </p>
        <span className="text-[11px] text-accent bg-accent/10 px-2 py-0.5 rounded mt-2 inline-block font-body">
          {item.tag}
        </span>
      </div>
    </motion.div>
  );
}

function TestimonialItem({ testimonial, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  const isEven = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: 'easeOut' }}
      className={`flex items-start gap-8 mb-12 flex-col ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}`}
    >
      <div className="flex-1">
        <p className="font-editorial text-xl lg:text-2xl italic text-primary leading-relaxed">
          &ldquo;{testimonial.quote}&rdquo;
        </p>
        <div className="mt-4 flex items-center gap-2">
          <p className="text-sm text-muted font-body font-medium">
            — {testimonial.name}, {testimonial.location}
          </p>
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-3 h-3 text-accent fill-accent" />
          ))}
        </div>
      </div>
      <div className="w-16 h-16 shrink-0 rounded-full bg-surface border border-border flex items-center justify-center">
        <span className="font-display text-xl text-accent font-bold">
          {testimonial.name.charAt(0)}
        </span>
      </div>
    </motion.div>
  );
}

export default function Results() {
  return (
    <>
      {/* Hero */}
      <section className="bg-bg text-center px-6 pt-16 pb-8 lg:pt-20 lg:pb-10">
        <div className="flex gap-2 items-center justify-center text-sm text-[#666] mb-6 font-body">
          <Link to="/" className="hover:text-primary transition-colors">Home</Link>
          <span>&gt;</span>
          <span className="text-muted">Results</span>
        </div>
        <h1 className="font-display text-5xl lg:text-[64px] text-primary font-bold tracking-tight-custom">
          Real Transformations.
        </h1>
        <p className="text-muted text-lg mt-4 font-body">
          No filters. No gimmicks. Just consistency and coaching.
        </p>
      </section>

      {/* Results Grid */}
      <section className="max-w-6xl mx-auto px-6 py-16 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {results.map((item, i) => (
            <ResultCard key={item.name} item={item} index={i} />
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <div className="section-divider" />
      <section className="bg-bg-alt py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="font-display text-3xl lg:text-4xl text-primary font-bold text-center tracking-tight-custom mb-12">
            What They Say
          </h2>
          {testimonials.map((t, i) => (
            <TestimonialItem key={t.name} testimonial={t} index={i} />
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <div className="section-divider" />
      <section className="bg-bg py-16 lg:py-24 text-center px-6">
        <h2 className="font-display text-2xl lg:text-3xl text-primary font-bold tracking-tight-custom">
          Your transformation starts with one message.
        </h2>
        <div className="flex gap-4 mt-8 justify-center flex-wrap">
          <a
            href="https://wa.me/919505818494?text=Hi%20MonkFit%2C%20I%20want%20to%20start%20my%20transformation."
            target="_blank"
            rel="noopener noreferrer"
            className="bg-whatsapp text-white font-semibold px-8 py-4 rounded-lg transition-all duration-200 hover:brightness-110"
          >
            Chat on WhatsApp
          </a>
          <a
            href="tel:9505818494"
            className="border border-border text-muted font-semibold px-8 py-4 rounded-lg hover:text-primary transition-colors"
          >
            Call: 9505818494
          </a>
        </div>
      </section>
    </>
  );
}
