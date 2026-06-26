import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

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

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'About', to: '/about' },
  { label: 'Results', to: '/results' },
  { label: 'Contact', to: '/contact' },
];

const socials = [
  { icon: FacebookIcon, label: 'Facebook', href: 'https://www.facebook.com/share/1dQK3iaiUK/' },
  { icon: InstagramIcon, label: 'Instagram', href: 'https://www.instagram.com/monkfit.in?igsh=Y29tMzJvaDdxNjYw' },
  { icon: WhatsAppIcon, label: 'WhatsApp', href: 'https://wa.me/919505818494' },
];

export default function Footer() {
  return (
    <footer className="relative bg-[#080808] overflow-hidden">
      {/* Top glow accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px bg-gradient-to-r from-transparent via-[#F5C518]/40 to-transparent" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[200px] h-[80px] bg-[#F5C518]/5 blur-3xl rounded-full" />

      {/* CTA Strip */}
      <div className="relative border-b border-[#1A1A1A]">
        <div className="max-w-6xl mx-auto px-6 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-display text-2xl lg:text-3xl text-white font-bold tracking-tight-custom">
              Ready to transform?
            </h3>
            <p className="text-[#888] font-body text-sm mt-1">
              Start your journey with a free consultation today.
            </p>
          </div>
          <motion.a
            href="https://wa.me/919505818494?text=Hi%20MonkFit%2C%20I%20want%20to%20start%20my%20transformation."
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#F5C518] text-[#000] font-bold px-8 py-3.5 rounded-full shrink-0"
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(245,197,24,0.35)' }}
            whileTap={{ scale: 0.95 }}
          >
            Get Started Free
          </motion.a>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-6xl mx-auto px-6 pt-14 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-16">
          {/* Brand Col */}
          <div className="md:col-span-4">
            <h3 className="font-display text-2xl text-white font-bold tracking-tight-custom">
              MONK<span className="text-[#F5C518]">FIT</span>
            </h3>
            <p className="font-body text-sm text-[#888] mt-4 leading-relaxed max-w-[280px]">
              Evidence-based fitness coaching that delivers lasting transformations. Online & Offline, worldwide.
            </p>

            {/* Social Icons */}
            <div className="flex gap-3 mt-6">
              {socials.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-10 h-10 rounded-full bg-[#1A1A1A] border border-[#2A2A2A] flex items-center justify-center group"
                  whileHover={{ scale: 1.1, borderColor: '#F5C518', backgroundColor: '#F5C518' }}
                  transition={{ duration: 0.2 }}
                >
                  <social.icon className="w-4 h-4 text-[#888] group-hover:text-[#000] transition-colors duration-200" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links Col */}
          <div className="md:col-span-3">
            <h4 className="font-display text-sm text-white font-semibold uppercase tracking-[0.1em] mb-5">
              Navigate
            </h4>
            <div className="space-y-3">
              {quickLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="block font-body text-sm text-[#888] hover:text-[#F5C518] hover:translate-x-1 transition-all duration-200"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Services Col */}
          <div className="md:col-span-3">
            <h4 className="font-display text-sm text-white font-semibold uppercase tracking-[0.1em] mb-5">
              Services
            </h4>
            <div className="space-y-3">
              {['Fat Loss', 'Muscle Building', 'Body Recomposition', 'Nutrition Coaching', 'Online Training'].map((s) => (
                <Link
                  key={s}
                  to="/services"
                  className="block font-body text-sm text-[#888] hover:text-[#F5C518] hover:translate-x-1 transition-all duration-200"
                >
                  {s}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact Col */}
          <div className="md:col-span-2">
            <h4 className="font-display text-sm text-white font-semibold uppercase tracking-[0.1em] mb-5">
              Contact
            </h4>
            <div className="space-y-3 font-body text-sm text-[#888]">
              <a href="tel:+919505818494" className="block hover:text-[#F5C518] transition-colors duration-200">
                +91 9505818494
              </a>
              <a href="mailto:monkfit.trainings@gmail.com" className="block hover:text-[#F5C518] transition-colors duration-200 break-all">
                monkfit.trainings@gmail.com
              </a>
              <p className="text-[#555] text-xs mt-4">
                Mon–Sat: 6am–9pm<br />
                Sun: 6am–10am
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 pt-6 border-t border-[#1A1A1A] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#555] font-body">
            © 2025 MonkFit. All rights reserved.
          </p>
          <div className="flex gap-6">
            <span className="text-xs text-[#555] font-body">Turn Fat Into Fit.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
