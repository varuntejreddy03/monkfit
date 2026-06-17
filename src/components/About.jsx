import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Check } from 'lucide-react';

export default function About() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section id="about" className="bg-bg py-16 lg:py-24">
      <div
        ref={sectionRef}
        className="max-w-6xl mx-auto px-6 flex flex-col-reverse lg:flex-row gap-12 lg:gap-16 items-center"
      >
        <motion.div
          className="lg:w-3/5"
          initial={{ opacity: 0, x: -40 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <span className="text-accent text-xs tracking-[0.15em] font-body uppercase mb-4 block">
            ABOUT MONKFIT
          </span>
          <h2 className="font-display text-4xl lg:text-[42px] text-primary font-bold leading-[1.1]">
            We Don&apos;t Just Train You. We Transform You.
          </h2>
          <p className="font-body text-base text-muted leading-[1.7] mt-6">
            MonkFit was built on one belief — that every body can change with the right system, coach,
            and consistency. Based in Vizag, we combine personalised nutrition, structured training,
            and accountability to deliver results that actually last.
          </p>

          <ul className="mt-6 space-y-3">
            <li className="flex items-start gap-3">
              <span className="w-5 h-5 bg-accent rounded-full flex items-center justify-center shrink-0 mt-0.5">
                <Check className="text-bg w-3 h-3" />
              </span>
              <span className="text-muted text-sm">Customised for your body type and lifestyle</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-5 h-5 bg-accent rounded-full flex items-center justify-center shrink-0 mt-0.5">
                <Check className="text-bg w-3 h-3" />
              </span>
              <span className="text-muted text-sm">Online and offline options across India</span>
            </li>
          </ul>

          <a
            href="https://wa.me/919505818494?text=Hi%20MonkFit%2C%20I%20want%20to%20start%20my%20transformation."
            className="inline-block mt-8 bg-accent text-bg font-semibold px-6 py-3 rounded-lg transition-all duration-200 hover:brightness-110"
          >
            Start Your Transformation
          </a>
        </motion.div>

        <motion.div
          className="lg:w-2/5"
          initial={{ opacity: 0, x: 40 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <img
            src="/images/coach.png"
            alt="MonkFit Coach"
            className="aspect-[4/5] object-cover rounded-lg w-full"
          />
        </motion.div>
      </div>
    </section>
  );
}
