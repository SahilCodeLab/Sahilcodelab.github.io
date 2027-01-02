import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { ArrowUp, Mail, Globe, Smartphone, Briefcase, ArrowUpRight, AlertCircle } from 'lucide-react';
import { FaLinkedin, FaGithub, FaInstagram } from 'react-icons/fa';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectGallery from './components/ProjectGallery';
import Certifications from './components/Certifications';
import Services from './components/Services';
import SkillsAccordion from './components/SkillsAccordion';
import QualificationTabs from './components/QualificationTabs';
import Testimonials from './components/Testimonials';
import VideoBand from './components/VideoBand';
import ProjectCtaBanner from './components/ProjectCtaBanner';
import Loader from './components/Loader';
import CustomCursor from './components/CustomCursor';
import BuyMeACoffee from './components/BuyMeACoffee';
import './index.css';

import googleQr from './assets/google_qr.png';
import previewVideo from './assets/video.mp4';

const brandLogo = '/sahilcodelab-brand.ico';

const StatsCounter = ({ value, label, suffix = '', icon: Icon }) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const end = parseInt(value, 10);
    if (!end || end <= 0) return;
    let start = 0;
    const totalMilliseconds = 2000;
    const incrementTime = Math.max(20, totalMilliseconds / end);
    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start >= end) clearInterval(timer);
    }, incrementTime);
    return () => clearInterval(timer);
  }, [value]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="flex flex-col items-start text-left group"
    >
      {Icon && (
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-3 group-hover:bg-primary group-hover:text-surface transition-all duration-300">
          <Icon className="w-5 h-5" />
        </div>
      )}
      <div className="text-3xl sm:text-4xl md:text-5xl font-black text-on-surface mb-1 tabular-figures">
        {count}
        {suffix}
      </div>
      <div className="text-[10px] font-black uppercase tracking-[0.25em] text-primary">{label}</div>
    </motion.div>
  );
};

const BackToTop = () => {
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const toggleVisibility = () => setIsVisible(window.scrollY > 500);
    window.addEventListener('scroll', toggleVisibility, { passive: true });
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll to top"
          className="fixed bottom-6 right-6 z-[99] w-12 h-12 bg-[#141A0F] text-[#A8D672] border border-[#A8D672]/25 rounded-2xl shadow-xl flex items-center justify-center hover:bg-[#A8D672] hover:text-[#141A0F] transition-all group"
        >
          <ArrowUp className="w-5 h-5 group-hover:-translate-y-0.5 transition-transform" />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

function App() {
  const [loading, setLoading] = useState(true);
  const [instagramError, setInstagramError] = useState(false);
  const [errorTimeoutId, setErrorTimeoutId] = useState(null);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  const handleInstagramClick = (e) => {
    e.preventDefault();
    setInstagramError(true);
    if (errorTimeoutId) clearTimeout(errorTimeoutId);
    const id = setTimeout(() => setInstagramError(false), 4000);
    setErrorTimeoutId(id);
  };

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="bg-surface selection:bg-primary/20 selection:text-primary font-sans relative overflow-x-hidden text-on-surface">
      <CustomCursor />
      <AnimatePresence>{loading && <Loader />}</AnimatePresence>
      <BackToTop />

      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-[#A8D672] z-[9999] origin-left"
        style={{ scaleX }}
      />

      <Navbar />

      <main className="w-full">
        <Hero />

        {/* About SahilCodeLab Section */}
        <section id="about" className="py-16 md:py-24 bg-gray-50/50 border-b border-[var(--hairline)]">
          <div className="container-tight mx-auto px-4 sm:px-6">
            <div className="max-w-3xl text-left">
              <div className="inline-flex items-center gap-3 mb-4">
                <div className="w-8 h-[2px] bg-primary" />
                <span className="text-primary font-black tracking-[0.2em] text-[10px] uppercase">
                  The Expert
                </span>
              </div>

              <div className="space-y-4 text-on-surface/75 text-sm sm:text-base md:text-lg leading-relaxed mb-8 font-medium">
                <p>
                  With <span className="text-on-surface font-black">4+ years in Web</span> and{' '}
                  <span className="text-on-surface font-black">1+ year in Android</span> engineering, I approach
                  software logically—architecting workflows and drawing logic before writing a single line of code.
                </p>
                <p>
                  I don&apos;t just copy UIs; I build entirely unique products. Apps like{' '}
                  <span className="text-primary font-bold">PocketID, Wrapify</span>, and{' '}
                  <span className="text-primary font-bold">MasterDex</span> are original concepts filling untouched
                  market gaps.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-4 sm:gap-8 pt-6 border-t border-[var(--hairline)]">
                <StatsCounter value="4" label="Web Exp" suffix="Y+" icon={Globe} />
                <StatsCounter value="1" label="App Exp" suffix="Y+" icon={Smartphone} />
                <StatsCounter value="20" label="Projects" suffix="+" icon={Briefcase} />
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-2.5 text-xs">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#141A0F] text-[#F6F8F2] border border-[#A8D672]/25 font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#A8D672]" />
                  MSME · Udyam Registered
                </span>
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--bg-surface)] text-[var(--ink-primary)] border border-[var(--hairline)] font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#141A0F]" />
                  D-U-N-S Verified
                </span>
              </div>
            </div>
          </div>
        </section>

        <SkillsAccordion />
        <QualificationTabs />
        <Services />
        <ProjectGallery />
        <Certifications />
        <VideoBand videoSrc={previewVideo} />
        <Testimonials />
        <ProjectCtaBanner />

        <section id="contact" className="py-14 md:py-20 bg-[var(--bg-canvas)] text-on-surface border-t border-[var(--hairline)]">
          <div className="container-tight mx-auto px-4 sm:px-6">
            <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <div className="rounded-[24px] md:rounded-[32px] bg-[#141A0F] text-[#F6F8F2] border border-[#A8D672]/25 overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                  <div className="lg:col-span-7 h-[280px] sm:h-[360px] lg:h-[440px] relative border-b lg:border-b-0 lg:border-r border-[#A8D672]/20">
                    <iframe
                      title="SahilCodeLab — Barrackpore & Kolkata, West Bengal"
                      src="https://maps.google.com/maps?q=Barrackpore,+Kolkata,+West+Bengal&t=&z=12&ie=UTF8&iwloc=B&output=embed"
                      className="absolute inset-0 w-full h-full border-0"
                      allowFullScreen
                      loading="lazy"
                    />
                  </div>

                  <div className="lg:col-span-5 p-6 sm:p-10 lg:p-12 flex flex-col justify-center text-left min-w-0">
                    <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#A8D672]/15 text-[#A8D672] font-bold text-[10px] uppercase tracking-[0.2em] mb-5 w-fit">
                      <Globe size={13} />
                      <span>Kolkata · West Bengal</span>
                    </div>

                    <h3 className="text-3xl sm:text-4xl lg:text-[42px] font-black tracking-tight leading-[1.05] text-white mb-4">
                      Global <span className="text-[#A8D672] italic">Headquarters.</span>
                    </h3>

                    <p className="text-[#F6F8F2]/75 text-sm sm:text-base font-medium leading-relaxed mb-7">
                      Based in Barrackpore and Kolkata, West Bengal—building React web apps, Flutter mobile apps, and
                      offline-first software for clients worldwide.
                    </p>

                    <a
                      href="https://www.google.com/maps/place/SahilCodeLab/@22.467086,61.4513135,4.46z/data=!4m14!1m7!3m6!1s0x21620bfdf86287bd:0xa6015bcc8e41aaea!2sSahilCodeLab!8m2!3d21.0680074!4d82.7525294!16s%2Fg%2F11zb5yz9m4!3m5!1s0x21620bfdf86287bd:0xa6015bcc8e41aaea!8m2!3d21.0680074!4d82.7525294!16s%2Fg%2F11zb5yz9m4?entry=ttu"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2.5 w-fit px-5 py-3 rounded-xl bg-[#A8D672] text-[#141A0F] font-bold text-xs uppercase tracking-widest transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]"
                    >
                      <span>Open in Google Maps</span>
                      <ArrowUpRight size={16} />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <footer className="py-16 md:py-20 bg-surface border-t border-[var(--hairline)] text-left">
        <div className="container-tight mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 mb-12">
            <div className="md:col-span-5">
              <div className="flex items-center gap-3.5 mb-5">
                <img src={brandLogo} alt="SahilCodeLab Logo" className="w-12 h-12 object-contain rounded-xl" />
                <div className="text-xl md:text-2xl font-black tracking-tighter uppercase text-on-surface">
                  Sahil<span className="text-primary">CodeLab</span>
                </div>
              </div>
              <p className="text-on-surface/55 text-xs sm:text-sm leading-relaxed font-medium mb-6 max-w-sm">
                Precision engineered in India for a global developer community.
              </p>

              <div className="flex items-center gap-3">
                <a
                  href="https://www.linkedin.com/in/sahil-razaofficial"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-2xl bg-white/5 flex items-center justify-center text-on-surface/60 hover:bg-primary hover:text-surface transition-all duration-300"
                >
                  <FaLinkedin size={19} />
                </a>
                <a
                  href="https://github.com/SahilCodeLab"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-2xl bg-white/5 flex items-center justify-center text-on-surface/60 hover:bg-on-surface hover:text-surface transition-all duration-300"
                >
                  <FaGithub size={19} />
                </a>
                <a
                  href="#instagram"
                  onClick={handleInstagramClick}
                  className="w-11 h-11 rounded-2xl bg-white/5 flex items-center justify-center text-on-surface/60 hover:bg-gradient-to-br hover:from-[#f09433] hover:via-[#e6683c] hover:to-[#dc2743] hover:text-white transition-all duration-300"
                  title="Instagram"
                >
                  <FaInstagram size={19} />
                </a>
                <a
                  href="mailto:contact.sahilraza@gmail.com"
                  className="w-11 h-11 rounded-2xl bg-white/5 flex items-center justify-center text-on-surface/60 hover:bg-primary hover:text-surface transition-all duration-300"
                >
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </div>

            <div className="md:col-span-3">
              <div className="text-[10px] font-black uppercase tracking-[0.3em] text-on-surface/40 mb-4">Quick Links</div>
              <div className="flex flex-col gap-2.5">
                {[
                  { label: 'Projects', to: '/projects' },
                  { label: 'About', to: '/about' },
                  { label: 'Certifications', to: '/certifications' },
                  { label: 'Contact', to: '/contact' },
                ].map((link) => (
                  <Link
                    key={link.label}
                    to={link.to}
                    className="text-sm font-bold text-on-surface/65 hover:text-primary transition-colors w-fit"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="md:col-span-4">
              <div className="text-[10px] font-black uppercase tracking-[0.3em] text-on-surface/40 mb-4">Contact</div>
              <a
                href="mailto:contact.sahilraza@gmail.com"
                className="text-sm font-bold text-on-surface/65 hover:text-primary transition-colors block mb-2.5 w-fit"
              >
                contact.sahilraza@gmail.com
              </a>
              <a
                href="https://www.linkedin.com/in/sahil-razaofficial"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-bold text-on-surface/65 hover:text-primary transition-colors block mb-6 w-fit"
              >
                LinkedIn Profile
              </a>
              <div className="text-[10px] font-black uppercase tracking-[0.3em] text-on-surface/40 mb-3">
                Support My Work
              </div>
              <div className="w-fit">
                <BuyMeACoffee />
              </div>
            </div>
          </div>

          <motion.div
            whileHover={{ scale: 1.005 }}
            className="mb-10 w-full rounded-[24px] bg-[#141A0F] text-[#F6F8F2] border border-[#A8D672]/25 overflow-hidden group"
          >
            <a
              href="https://share.google/T7XulMOxTsOuHCC5M"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col lg:flex-row items-center justify-between gap-6 p-6 sm:p-8 md:px-10"
            >
              <div className="w-full lg:w-[44%] text-left min-w-0">
                <div className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.25em] text-[#A8D672] mb-2">
                  <span className="w-2 h-2 rounded-full bg-[#A8D672] animate-pulse" />
                  Verified Presence
                </div>
                <h3 className="text-xl sm:text-3xl font-black tracking-tight text-white">Verified on Google</h3>
                <p className="mt-2 text-xs sm:text-sm md:text-base text-[#F6F8F2]/75 leading-relaxed max-w-xl">
                  Scan or tap to open the official SahilCodeLab Google Business Profile, reviews, and location details.
                </p>
                <span className="mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#A8D672]">
                  Open Google Profile
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>

              <div className="w-full lg:w-[56%] aspect-video rounded-2xl overflow-hidden bg-white shrink-0">
                <img
                  src={googleQr}
                  alt="Verified on Google QR Code Banner"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
            </a>
          </motion.div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-8 border-t border-[var(--hairline)]">
            <div className="text-[10px] font-black uppercase tracking-[0.25em] text-on-surface/50">
              © 2027 SAHIL RAZA // SOFTWARE ENGINEER
            </div>
            <div className="text-[10px] font-black uppercase tracking-[0.25em] text-on-surface/50">
              SahilCodeLab // India
            </div>
          </div>
        </div>
      </footer>

      <AnimatePresence>
        {instagramError && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 left-6 right-6 sm:left-auto sm:right-24 z-[999] flex items-center gap-4 bg-red-600/95 text-white px-5 py-4 rounded-2xl shadow-2xl backdrop-blur-md border border-white/10 max-w-sm"
          >
            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center shrink-0">
              <AlertCircle className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1 text-left">
              <h4 className="text-xs font-black uppercase tracking-wider mb-0.5">Connection Error</h4>
              <p className="text-[11px] text-white/90 font-medium leading-relaxed">
                Instagram servers are currently down or experiencing connection issues. Please try again later.
              </p>
            </div>
            <button
              onClick={() => setInstagramError(false)}
              className="text-white/80 hover:text-white text-[10px] font-bold px-2 py-1 uppercase tracking-wider transition-colors"
            >
              Close
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const getOriginBase = () => {
  const origin = typeof window !== 'undefined' ? window.location.origin : 'https://sahilcodelab.vercel.app';
  const base = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');
  return `${origin}${base}`;
};

const ROUTE_SEO = {
  '/': {
    title: 'Sahil Raza — SahilCodeLab | Software Freelancer & App Developer',
    description:
      'Sahil Raza is the founder of SahilCodeLab, a software freelancer based in Barrackpore and Kolkata, West Bengal building React web apps, Flutter mobile apps, offline-first utilities, and POS systems.',
    crumb: 'Home',
  },
  '/projects': {
    title: 'Projects by SahilCodeLab — VEYRO POS, Aura Notes, Wrapify & NextStop',
    description:
      'Explore software projects by Sahil Raza at SahilCodeLab: VEYRO POS, PocketID, Aura Notes, Wrapify, Master Dex, and NextStop (In Development).',
    crumb: 'Projects',
  },
  '/about': {
    title: 'About Sahil Raza — Founder of SahilCodeLab | Kolkata, West Bengal',
    description:
      'Learn about Sahil Raza, founder of SahilCodeLab in Barrackpore and Kolkata, West Bengal — MSME (Udyam) registered and D-U-N-S verified, focused on offline-first architecture and clean UI.',
    crumb: 'About',
  },
  '/certifications': {
    title: 'Certifications & Credentials — Sahil Raza | SahilCodeLab',
    description: 'Verified certifications in AI, React, TypeScript, SQL, and cloud engineering earned by Sahil Raza.',
    crumb: 'Certifications',
  },
  '/contact': {
    title: 'Hire Sahil Raza — Freelance Web, App & UI/UX Developer',
    description:
      'Contact Sahil Raza at SahilCodeLab for freelance React web apps, Flutter mobile apps, offline-first utilities, and UI/UX engineering.',
    crumb: 'Contact',
  },
};

const setMeta = (selector, attr, value) => {
  const el = document.querySelector(selector);
  if (el) el.setAttribute(attr, value);
};

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const seo = ROUTE_SEO[pathname] || ROUTE_SEO['/'];
    const canonicalUrl = `${getOriginBase()}${pathname === '/' ? '/' : pathname}`;

    document.title = seo.title;
    setMeta('meta[name="description"]', 'content', seo.description);
    setMeta('meta[property="og:title"]', 'content', seo.title);
    setMeta('meta[property="og:description"]', 'content', seo.description);
    setMeta('meta[property="og:url"]', 'content', canonicalUrl);
    setMeta('meta[name="twitter:title"]', 'content', seo.title);
    setMeta('meta[name="twitter:description"]', 'content', seo.description);
    setMeta('meta[name="twitter:url"]', 'content', canonicalUrl);
    setMeta('link[rel="canonical"]', 'href', canonicalUrl);

    const crumbId = 'dynamic-breadcrumb-ld';
    let crumbScript = document.getElementById(crumbId);
    if (pathname !== '/') {
      const ld = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'SahilCodeLab', item: `${getOriginBase()}/` },
          { '@type': 'ListItem', position: 2, name: seo.crumb, item: canonicalUrl },
        ],
      };
      if (!crumbScript) {
        crumbScript = document.createElement('script');
        crumbScript.id = crumbId;
        crumbScript.type = 'application/ld+json';
        document.head.appendChild(crumbScript);
      }
      crumbScript.textContent = JSON.stringify(ld);
    } else if (crumbScript) {
      crumbScript.remove();
    }

    const sectionId = pathname === '/' ? null : pathname.slice(1);
    if (sectionId) {
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 150);
    }
  }, [pathname]);
  return null;
};

const ProjectsRoute = () => (
  <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--ink-primary)] overflow-x-hidden">
    <Navbar />
    <main className="pt-28 sm:pt-32">
      <section className="pb-12 border-b border-[var(--hairline)]">
        <div className="container-tight mx-auto px-4 sm:px-6 text-left">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--ink-tertiary)] mb-3">
              SahilCodeLab · Archive
            </p>
            <h1
              className="text-[var(--ink-primary)] leading-[1.06] mb-4"
              style={{ fontSize: 'var(--text-display)' }}
            >
              Projects
            </h1>
            <p className="text-[var(--ink-secondary)] text-sm sm:text-base leading-relaxed">
              Selected Android apps, offline-first utilities, and web software crafted with clean architecture and local
              reliability.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-6 sm:gap-10 pt-6 border-t border-[var(--hairline)] max-w-2xl text-left">
            <div>
              <div className="text-xl sm:text-2xl font-semibold tabular-figures text-[var(--ink-primary)]">6</div>
              <div className="text-xs text-[var(--ink-tertiary)]">Core Apps</div>
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-semibold tabular-figures text-[var(--ink-primary)]">9</div>
              <div className="text-xs text-[var(--ink-tertiary)]">Utility Tools</div>
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-semibold tabular-figures text-[var(--ink-primary)]">Offline</div>
              <div className="text-xs text-[var(--ink-tertiary)]">First Focus</div>
            </div>
          </div>
        </div>
      </section>

      <div className="container-tight mx-auto px-4 sm:px-6">
        <ProjectGallery />
      </div>
    </main>

    <footer className="border-t border-[var(--hairline)] bg-[var(--bg-canvas)] py-8">
      <div className="container-tight mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[var(--ink-tertiary)]">
        <span>© 2027 Sahil Raza · SahilCodeLab</span>
        <nav aria-label="Footer navigation" className="flex flex-wrap gap-5">
          <Link to="/" className="hover:text-[var(--accent)] transition-colors">Home</Link>
          <Link to="/about" className="hover:text-[var(--accent)] transition-colors">About</Link>
          <Link to="/certifications" className="hover:text-[var(--accent)] transition-colors">Certifications</Link>
          <Link to="/contact" className="hover:text-[var(--accent)] transition-colors">Contact</Link>
        </nav>
      </div>
    </footer>
  </div>
);

export default function AppWithRouter() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ScrollToTop />
      <Routes>
        <Route path="/projects" element={<ProjectsRoute />} />
        <Route path="*" element={<App />} />
      </Routes>
    </BrowserRouter>
  );
}