import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, Dumbbell } from 'lucide-react';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'About', to: '/about' },
  { label: 'Results', to: '/results' },
  { label: 'Contact', to: '/contact' },
];

const WHATSAPP_URL =
  'https://wa.me/919505818494?text=Hi%20MonkFit%2C%20I%20want%20to%20know%20more%20about%20your%20coaching%20programmes.';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `font-body text-sm transition-colors duration-200 ${
      isActive ? 'text-accent' : 'text-muted hover:text-primary'
    }`;

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 w-full z-50 bg-bg/90 backdrop-blur-md border-b border-border-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 z-50 relative group" onClick={() => setMobileOpen(false)}>
            <div className="bg-accent text-[#000] p-1 rounded group-hover:scale-105 transition-transform">
              <Dumbbell size={20} strokeWidth={2.5} className="transform -rotate-45" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-xl sm:text-2xl leading-none tracking-tight text-[#F5F5F5] group-hover:text-white transition-colors">
                MONK<span className="text-accent">FIT</span>
              </span>
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <NavLink key={link.to} to={link.to} className={linkClass} end={link.to === '/'}>
                {link.label}
              </NavLink>
            ))}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-accent text-bg font-semibold text-sm px-5 py-2 rounded-lg btn-glow"
            >
              Enquire Now
            </a>
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden text-primary p-2"
            aria-label="Toggle menu"
          >
            <Menu size={24} />
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="fixed inset-0 z-[9999] bg-[#0D0D0D] flex flex-col items-center pt-[100px] pb-10 overflow-y-auto w-full h-full">
          {/* Header Row inside Overlay */}
          <div className="absolute top-0 left-0 right-0 h-16 px-4 flex items-center justify-between border-b border-[#1F1F1F] bg-[#0D0D0D]">
            <Link to="/" className="flex items-center gap-2" onClick={() => setMobileOpen(false)}>
              <div className="bg-accent text-[#000] p-1 rounded">
                <Dumbbell size={20} strokeWidth={2.5} className="transform -rotate-45" />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-xl sm:text-2xl leading-none tracking-tight text-[#F5F5F5]">
                  MONK<span className="text-accent">FIT</span>
                </span>
              </div>
            </Link>
            <button
              onClick={() => setMobileOpen(false)}
              className="text-[#F5F5F5] p-2"
              aria-label="Close menu"
            >
              <X size={28} />
            </button>
          </div>

          {/* Links list */}
          <div className="flex flex-col items-center gap-8 w-full px-6 mt-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `text-2xl font-display font-bold uppercase tracking-[0.1em] transition-colors duration-200 ${
                    isActive ? 'text-[#F5C518]' : 'text-[#888888] hover:text-[#F5F5F5]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="bg-[#F5C518] text-[#000] font-bold text-lg px-8 py-4 rounded-lg mt-8 text-center shadow-[0_4px_20px_rgba(245,197,24,0.3)] w-full max-w-[280px]"
            >
              Enquire Now
            </a>
          </div>
        </div>
      )}
    </>
  );
}
