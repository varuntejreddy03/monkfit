import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, Clock, Send, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const WA_LINK = 'https://wa.me/919505818494?text=Hi%20MonkFit%2C%20I%20want%20to%20know%20more%20about%20your%20coaching%20programmes.';

const FacebookIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
);

const InstagramIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
  </svg>
);

const WhatsAppIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.705 1.459h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const contactMethods = [
  { icon: Phone, label: 'Call Us', value: '+91 9505818494', href: 'tel:+919505818494' },
  { icon: Mail, label: 'Email', value: 'monkfit.trainings@gmail.com', href: 'mailto:monkfit.trainings@gmail.com' },
  { icon: MessageCircle, label: 'WhatsApp', value: 'Chat Now', href: WA_LINK },
  { icon: Clock, label: 'Hours', value: 'Mon–Sat: 6am–9pm', href: null },
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 1500);
  };

  return (
    <div className="bg-[#0D0D0D] min-h-screen font-body text-white">
      {/* Hero */}
      <section className="text-center px-6 pt-20 pb-10 lg:pt-28 lg:pb-14 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(245,197,24,0.04)_0%,transparent_60%)]" />
        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex gap-2 items-center justify-center text-sm text-[#666] mb-6 font-body"
          >
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <span>&gt;</span>
            <span className="text-[#888]">Contact</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-5xl lg:text-[72px] text-white font-bold tracking-tight-custom"
          >
            Let's Talk.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-[#888] text-lg mt-4 font-body max-w-md mx-auto"
          >
            Got questions? We respond within 2 hours.
          </motion.p>
        </div>
      </section>

      {/* Contact Method Cards */}
      <section className="max-w-5xl mx-auto px-6 pb-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {contactMethods.map((method, i) => (
            <motion.div
              key={method.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
            >
              {method.href ? (
                <a
                  href={method.href}
                  target={method.href.startsWith('http') ? '_blank' : undefined}
                  rel={method.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="block card-premium p-5 text-center hover:border-[#F5C518]/40 transition-all duration-300 h-full"
                >
                  <method.icon className="w-6 h-6 text-[#F5C518] mx-auto" />
                  <p className="text-[11px] text-[#666] uppercase tracking-wider mt-3 font-body">{method.label}</p>
                  <p className="text-sm text-white font-medium mt-1 font-body">{method.value}</p>
                </a>
              ) : (
                <div className="card-premium p-5 text-center h-full">
                  <method.icon className="w-6 h-6 text-[#F5C518] mx-auto" />
                  <p className="text-[11px] text-[#666] uppercase tracking-wider mt-3 font-body">{method.label}</p>
                  <p className="text-sm text-white font-medium mt-1 font-body">{method.value}</p>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </section>

      {/* Main Content */}
      <section className="bg-[#111] py-16 lg:py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
            {/* Left — Info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="lg:col-span-2 flex flex-col justify-between"
            >
              <div>
                <h2 className="font-display text-2xl lg:text-3xl text-white font-bold tracking-tight-custom">
                  Fastest way to reach us
                </h2>
                <p className="text-[#888] text-sm mt-3 font-body leading-relaxed">
                  WhatsApp is our primary channel. Send us a message and we'll get back to you within 2 hours with a free consultation plan.
                </p>

                {/* WhatsApp CTA */}
                <motion.a
                  href={WA_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 flex items-center justify-center gap-3 w-full bg-[#25D366] text-white font-bold py-4 rounded-lg"
                  whileHover={{ scale: 1.02, boxShadow: '0 0 30px rgba(37,211,102,0.3)' }}
                  whileTap={{ scale: 0.98 }}
                >
                  <WhatsAppIcon className="w-5 h-5 fill-white" />
                  Chat on WhatsApp
                </motion.a>
              </div>

              {/* Socials */}
              <div className="mt-10">
                <p className="text-[11px] text-[#666] uppercase tracking-wider font-body mb-3">Follow Us</p>
                <div className="flex gap-3">
                  <motion.a
                    href="https://www.facebook.com/share/1dQK3iaiUK/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-[#1A1A1A] border border-[#2A2A2A] flex items-center justify-center group"
                    whileHover={{ scale: 1.1, borderColor: '#F5C518', backgroundColor: '#F5C518' }}
                  >
                    <FacebookIcon className="w-4 h-4 text-[#888] group-hover:text-[#000] transition-colors" />
                  </motion.a>
                  <motion.a
                    href="https://www.instagram.com/monkfit.in?igsh=Y29tMzJvaDdxNjYw"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-[#1A1A1A] border border-[#2A2A2A] flex items-center justify-center group"
                    whileHover={{ scale: 1.1, borderColor: '#F5C518', backgroundColor: '#F5C518' }}
                  >
                    <InstagramIcon className="w-4 h-4 text-[#888] group-hover:text-[#000] transition-colors" />
                  </motion.a>
                </div>
              </div>
            </motion.div>

            {/* Right — Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="lg:col-span-3"
            >
              <div className="card-premium p-6 lg:p-8">
                {submitted ? (
                  <div className="text-center py-12">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 200 }}
                      className="text-5xl mb-4"
                    >
                      💪
                    </motion.div>
                    <h3 className="font-display text-xl text-white font-bold">Enquiry Sent!</h3>
                    <p className="text-[#888] font-body mt-3">
                      We'll WhatsApp you within 2 hours.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="mt-6 text-[#F5C518] text-sm font-body font-semibold hover:underline underline-offset-4"
                    >
                      Send Another Enquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                      <div>
                        <label className="block font-body text-[11px] text-[#666] uppercase tracking-wider mb-2">Name</label>
                        <input type="text" name="name" required placeholder="Your name" className="form-input" />
                      </div>
                      <div>
                        <label className="block font-body text-[11px] text-[#666] uppercase tracking-wider mb-2">Phone</label>
                        <input type="tel" name="phone" required placeholder="Phone number" className="form-input" />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                      <div>
                        <label className="block font-body text-[11px] text-[#666] uppercase tracking-wider mb-2">Email</label>
                        <input type="email" name="email" placeholder="Email (optional)" className="form-input" />
                      </div>
                      <div>
                        <label className="block font-body text-[11px] text-[#666] uppercase tracking-wider mb-2">Programme</label>
                        <select name="programme" required className="form-input">
                          <option value="">Select programme</option>
                          <option>Fat Loss</option>
                          <option>Muscle Building</option>
                          <option>Body Recomposition</option>
                          <option>Nutrition Coaching</option>
                          <option>Online Training</option>
                          <option>Not Sure Yet</option>
                        </select>
                      </div>
                    </div>

                    <div className="mb-5">
                      <label className="block font-body text-[11px] text-[#666] uppercase tracking-wider mb-2">Message</label>
                      <textarea
                        name="message"
                        rows="3"
                        placeholder="Tell us about your goals..."
                        className="form-input"
                      />
                    </div>

                    <motion.button
                      type="submit"
                      disabled={submitting}
                      className="w-full bg-[#F5C518] text-[#000] font-bold py-4 rounded-lg disabled:opacity-50 flex items-center justify-center gap-2"
                      whileHover={{ boxShadow: '0 0 30px rgba(245,197,24,0.35)' }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {submitting ? (
                        <>
                          <div className="w-5 h-5 border-2 border-[#000]/30 border-t-[#000] rounded-full animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send size={16} />
                          Send Enquiry
                        </>
                      )}
                    </motion.button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
