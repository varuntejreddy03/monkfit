import { motion } from 'framer-motion';

export default function CTA() {
  return (
    <section className="bg-accent py-16 lg:py-24">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="text-center max-w-3xl mx-auto px-6"
      >
        <h2 className="font-display text-4xl lg:text-5xl text-bg font-bold">
          Ready to Turn Fat Into Fit?
        </h2>

        <p className="font-body text-lg text-[#1A1A1A] mt-4">
          Join 500+ people who chose to change. Start with a free consultation.
        </p>

        <div className="flex gap-4 mt-8 justify-center flex-wrap sm:flex-row flex-col">
          <a
            href="https://wa.me/919505818494?text=Hi%20MonkFit%2C%20I%20want%20to%20know%20more%20about%20your%20coaching%20programmes."
            target="_blank"
            rel="noopener noreferrer"
            className="bg-bg text-accent font-semibold px-6 py-3 rounded-lg transition-all duration-200 hover:bg-[#1a1a1a] w-full sm:w-auto"
          >
            WhatsApp Us Now
          </a>

          <a
            href="tel:+919505818494"
            className="border border-bg text-bg bg-transparent font-semibold px-6 py-3 rounded-lg transition-all duration-200 hover:bg-black/10 w-full sm:w-auto"
          >
            Call: 9505818494
          </a>
        </div>
      </motion.div>
    </section>
  );
}
