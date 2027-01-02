import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import resume from '../assets/Resume.pdf';

const brandLogo = `${import.meta.env.BASE_URL}sahilcodelab-brand.ico`;

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Projects', to: '/projects' },
  { label: 'About', to: '/about' },
  { label: 'Certificates', to: '/certifications' },
  { label: 'Contact', to: '/contact' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 border-b ${
        scrolled
          ? 'bg-[var(--bg-canvas)]/95 border-[var(--hairline)]'
          : 'bg-[var(--bg-canvas)] border-transparent'
      }`}
    >
      <div className="container-tight h-16 flex items-center justify-between gap-4">
        {/* Brand */}
        <Link
          to="/"
          className="inline-flex items-center gap-2.5 min-h-[44px] shrink-0"
        >
          <img
            src={brandLogo}
            alt="SahilCodeLab Logo"
            className="w-7 h-7 object-contain rounded-md border border-[var(--hairline)] bg-white p-0.5"
          />
          <span className="text-sm font-semibold tracking-tight text-[var(--ink-primary)] whitespace-nowrap">
            SahilCodeLab
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-1"
        >
          {navItems.map((item) => {
            const active = pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`px-3.5 py-2 rounded-full text-xs font-medium min-h-[36px] inline-flex items-center transition-colors ${
                  active
                    ? 'bg-[var(--bg-band)] text-[var(--ink-primary)]'
                    : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--bg-band)]/60'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <a
            href={resume}
            download="Sahil_Raza_Resume.pdf"
            className="ml-2 px-4 py-2 rounded-full border border-[var(--hairline-strong)] bg-[var(--bg-surface)] text-xs font-medium text-[var(--ink-primary)] hover:bg-[var(--bg-band)] transition-colors"
          >
            Resume
          </a>
        </nav>

        {/* Mobile Toggle (44x44px touch target) */}
        <button
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          className="md:hidden w-11 h-11 rounded-full border border-[var(--hairline)] bg-[var(--bg-surface)] flex items-center justify-center text-[var(--ink-primary)] cursor-pointer"
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[var(--hairline)] bg-[var(--bg-canvas)] px-4 py-3"
        >
          <div className="flex flex-col gap-1">
            {navItems.map((item) => {
              const active = pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMenuOpen(false)}
                  className={`min-h-[44px] px-4 rounded-xl flex items-center text-sm font-medium transition-colors ${
                    active
                      ? 'bg-[var(--bg-band)] text-[var(--ink-primary)]'
                      : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-band)]/60'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <a
              href={resume}
              download="Sahil_Raza_Resume.pdf"
              onClick={() => setMenuOpen(false)}
              className="min-h-[44px] px-4 rounded-xl flex items-center text-sm font-medium text-[var(--accent)]"
            >
              Download Resume
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
