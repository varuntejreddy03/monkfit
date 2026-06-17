import { motion } from 'framer-motion';

const WHATSAPP_URL =
  'https://wa.me/919505818494?text=Hi%20MonkFit%2C%20I%20want%20to%20know%20more%20about%20your%20coaching%20programmes.';

const pills = ['💪 Body Transformation', '🔥 Fat Loss', '🥗 Nutrition Plans'];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay, ease: 'easeOut' },
});

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center">
      <img
        src="/images/hero-bg.png"
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/70" />

      <div className="relative z-10 text-center px-6">
        <motion.p
          {...fadeUp(0.1)}
          className="text-accent text-xs tracking-[0.15em] font-body uppercase mb-4"
        >
          VIZAG&apos;S PREMIER FITNESS COACHING
        </motion.p>

        <motion.h1
          {...fadeUp(0.2)}
          className="font-display text-4xl lg:text-7xl font-bold leading-[1.1]"
        >
          <span className="text-primary">Turn Fat</span>
          <br />
          <span className="text-accent">Into Fit.</span>
        </motion.h1>

        <motion.p
          {...fadeUp(0.4)}
          className="text-muted text-lg max-w-md mx-auto mt-6 font-body"
        >
          Personalised coaching. Real results. Online &amp; Offline.
        </motion.p>

        <motion.div
          {...fadeUp(0.6)}
          className="flex gap-4 mt-8 justify-center flex-wrap"
        >
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-accent text-bg font-semibold px-6 py-3 rounded-lg transition-all duration-200 hover:brightness-110"
          >
            WhatsApp Us Now
          </a>
          <a
            href="#services"
            className="border border-accent text-accent bg-transparent px-6 py-3 rounded-lg transition-all duration-200 hover:bg-accent/10"
          >
            View Services
          </a>
        </motion.div>

        <motion.div
          {...fadeUp(0.8)}
          className="flex gap-3 mt-8 justify-center flex-wrap"
        >
          {pills.map((pill) => (
            <span
              key={pill}
              className="bg-[#1A1A1A] text-muted text-sm px-4 py-2 rounded-lg"
            >
              {pill}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
