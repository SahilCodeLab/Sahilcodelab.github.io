import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { ArrowUp, Activity, Mail, Globe, Smartphone, Briefcase, ArrowUpRight, AlertCircle } from 'lucide-react';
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

// Import Assets
import profilePic from './assets/profile_pic.jpg';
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
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="flex flex-col items-center md:items-start group"
    >
      {Icon && (
        <div className="w-10 h-10 md:w-12 md:h-12 bg-primary/10 rounded-xl md:rounded-2xl flex items-center justify-center text-primary mb-4 group-hover:scale-110 group-hover:bg-primary group-hover:text-surface transition-all duration-300 shadow-sm">
          <Icon className="w-5 h-5 md:w-6 md:h-6" />
        </div>
      )}
      <div className="text-4xl md:text-5xl font-black text-on-surface mb-2">{count}{suffix}</div>
      <div className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.3em] text-primary">{label}</div>
    </motion.div>
  );
};

const BackToTop = () => {
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 500);
    };
    window.addEventListener('scroll', toggleVisibility, { passive: true });
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll to top"
          className="fixed bottom-6 right-6 md:bottom-10 md:right-10 z-[99] w-12 h-12 md:w-14 md:h-14 bg-[#141A0F] text-[#A8D672] border border-[#A8D672]/25 rounded-2xl shadow-xl flex items-center justify-center hover:bg-[#A8D672] hover:text-[#141A0F] transition-all group"
        >
          <ArrowUp className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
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

      <main>
        <Hero />

        {/* About Sahil Raza Section */}
        <section id="about" className="py-20 md:py-40 bg-gray-50/50 relative overflow-hidden">
          <div className="container-tight mx-auto px-4">
            <div className="flex flex-col lg:flex-row gap-12 md:gap-24 items-center">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="w-full lg:w-1/2"
              >
                <div className="relative group mx-auto max-w-full md:max-w-[500px] lg:max-w-none">
                  <div className="relative z-10 overflow-hidden rounded-[2.5rem] md:rounded-[4rem] shadow-2xl aspect-square">
                    <img
                      src={profilePic}
                      alt="Sahil Raza"
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000"
                    />
                  </div>
                  <div className="absolute -bottom-10 -right-10 w-40 h-40 md:w-80 md:h-80 bg-primary/10 rounded-full blur-[60px] md:blur-[100px] hidden md:block" />

                  <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="absolute -top-4 -left-4 md:-top-10 md:-left-10 bg-surface p-3 md:p-6 rounded-xl md:rounded-3xl shadow-2xl z-20 flex items-center gap-2 md:gap-4 border border-white/5"
                  >
                    <div className="relative">
                      <Activity className="w-5 h-5 md:w-8 md:h-8 text-primary" />
                      <div className="absolute top-0 right-0 w-2 md:w-3 h-2 md:h-3 bg-green-500 rounded-full border-2 border-surface animate-pulse" />
                    </div>
                    <div>
                      <div className="text-[8px] md:text-[10px] font-black uppercase tracking-widest text-on-surface/30 mb-0.5">
                        Live Status
                      </div>
                      <div className="text-[9px] md:text-xs font-black text-on-surface uppercase">
                        Available for Hire
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="flex-1 text-center lg:text-left w-full"
              >
                <div className="inline-flex items-center gap-3 mb-4 md:mb-6">
                  <div className="w-6 md:w-10 h-[2px] bg-primary" />
                  <span className="text-primary font-black tracking-widest text-[9px] md:text-[10px] uppercase">
                    The Expert
                  </span>
                </div>
                <h2 className="text-3xl md:text-7xl font-black tracking-tighter mb-6 md:mb-10 leading-[0.9]">
                  Sahil Raza <br /> <span className="text-on-surface/20 italic">Software Engineer.</span>
                </h2>
                <div className="space-y-4 md:space-y-6 text-on-surface/40 text-sm md:text-lg leading-relaxed mb-8 md:mb-12 font-medium max-w-2xl mx-auto lg:mx-0 text-left">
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
                <div className="grid grid-cols-3 gap-3 sm:gap-6 pt-8 border-t border-[var(--hairline)]">
                  <StatsCounter value="4" label="Web Exp" suffix="Y+" icon={Globe} />
                  <StatsCounter value="1" label="App Exp" suffix="Y+" icon={Smartphone} />
                  <StatsCounter value="20" label="Projects" suffix="+" icon={Briefcase} />
                </div>
              </motion.div>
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

        <section id="contact" className="py-12 md:py-16 bg-[var(--bg-canvas)] text-on-surface relative overflow-hidden w-full">
          <div className="container-tight mx-auto px-4 relative z-10 w-full">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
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

                  <div className="lg:col-span-5 p-7 sm:p-10 lg:p-12 flex flex-col justify-center min-w-0">
                    <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#A8D672]/15 text-[#A8D672] font-bold text-[10px] uppercase tracking-[0.2em] mb-6 w-fit">
                      <Globe size={13} />
                      <span>Kolkata · West Bengal</span>
                    </div>

                    <h3 className="text-3xl sm:text-4xl lg:text-[42px] font-black tracking-tight leading-[1.05] text-white mb-4">
                      Global <span className="text-[#A8D672] italic">Headquarters.</span>
                    </h3>

                    <p className="text-[#F6F8F2]/75 text-sm sm:text-base font-medium leading-relaxed mb-8">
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

      <footer className="py-20 md:py-24 bg-surface border-t border-white/5">
        <div className="container-tight mx-auto px-4 md:px-6 text-center md:text-left">
          <div className="flex flex-col md:flex-row justify-between items-start gap-12 md:gap-16 mb-12 md:mb-16">
            <div className="max-w-sm mx-auto md:mx-0">
              <div className="flex items-center gap-4 mb-6 md:mb-8 justify-center md:justify-start">
                <img src={brandLogo} alt="SahilCodeLab Logo" className="w-12 h-12 md:w-14 md:h-14 object-contain rounded-xl" />
                <div className="text-xl md:text-2xl font-black tracking-tighter uppercase text-on-surface">
                  Sahil<span className="text-primary">CodeLab</span>
                </div>
              </div>
              <p className="text-on-surface/40 text-xs md:text-sm leading-relaxed font-medium mb-8">
                Precision engineered in India for a global developer community.
              </p>

              <div className="flex items-center gap-4 justify-center md:justify-start">
                <a
                  href="https://www.linkedin.com/in/sahil-razaofficial"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-on-surface/40 hover:bg-primary hover:text-surface transition-all duration-300 group shadow-sm hover:shadow-lg hover:-translate-y-1"
                >
                  <FaLinkedin size={20} />
                </a>
                <a
                  href="https://github.com/SahilCodeLab"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-on-surface/40 hover:bg-on-surface hover:text-surface transition-all duration-300 shadow-sm hover:shadow-lg hover:-translate-y-1"
                >
                  <FaGithub size={20} />
                </a>
                <a
                  href="#instagram"
                  onClick={handleInstagramClick}
                  className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-on-surface/40 hover:bg-gradient-to-br hover:from-[#f09433] hover:via-[#e6683c] hover:to-[#dc2743] hover:text-white transition-all duration-300 shadow-sm hover:shadow-lg hover:-translate-y-1"
                  title="Instagram"
                >
                  <FaInstagram size={20} />
                </a>
                <a
                  href="mailto:contact.sahilraza@gmail.com"
                  className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-on-surface/40 hover:bg-primary hover:text-surface transition-all duration-300 shadow-sm hover:shadow-lg hover:-translate-y-1"
                >
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </div>

            <div className="text-center md:text-left">
              <div className="text-[10px] font-black uppercase tracking-[0.4em] text-on-surface/20 mb-6">Quick Links</div>
              <div className="flex flex-col gap-3">
                {[
                  { label: 'Projects', to: '/projects' },
                  { label: 'About', to: '/about' },
                  { label: 'Certifications', to: '/certifications' },
                  { label: 'Contact', to: '/contact' },
                ].map((link) => (
                  <Link
                    key={link.label}
                    to={link.to}
                    className="text-sm font-bold text-on-surface/40 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="text-center md:text-left mx-auto md:mx-0">
              <div className="text-[10px] font-black uppercase tracking-[0.4em] text-on-surface/20 mb-6">Contact</div>
              <a
                href="mailto:contact.sahilraza@gmail.com"
                className="text-sm font-bold text-on-surface/40 hover:text-primary transition-colors block mb-3"
              >
                contact.sahilraza@gmail.com
              </a>
              <a
                href="https://www.linkedin.com/in/sahil-razaofficial"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-bold text-on-surface/40 hover:text-primary transition-colors block mb-8"
              >
                LinkedIn Profile
              </a>
              <div className="text-[10px] font-black uppercase tracking-[0.4em] text-on-surface/20 mb-4">
                Support My Work
              </div>
              <BuyMeACoffee />
            </div>
          </div>

          {/* Full-Width Banner-Style Verified on Google Card */}
          <motion.div
            whileHover={{ scale: 1.01 }}
            className="mb-12 md:mb-16 w-full rounded-[24px] bg-[#141A0F] text-[#F6F8F2] border border-[#A8D672]/25 overflow-hidden group"
          >
            <a
              href="https://share.google/T7XulMOxTsOuHCC5M"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col lg:flex-row items-center justify-between gap-6 p-6 sm:p-8 md:px-10"
            >
              <div className="w-full lg:w-[44%] text-center lg:text-left min-w-0">
                <div className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.25em] text-[#A8D672] mb-2">
                  <span className="w-2 h-2 rounded-full bg-[#A8D672] animate-pulse" />
                  Verified Presence
                </div>
                <h3 className="text-xl sm:text-3xl font-black tracking-tight text-white">
                  Verified on Google
                </h3>
                <p className="mt-2 text-xs sm:text-sm md:text-base text-[#F6F8F2]/75 leading-relaxed max-w-xl mx-auto lg:mx-0">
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

          <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-10 md:pt-12 border-t border-white/5">
            <div className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.4em] md:tracking-[0.5em] text-on-surface/20">
              © 2027 SAHIL RAZA // SOFTWARE ENGINEER
            </div>
            <div className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.4em] text-on-surface/20">
              SahilCodeLab // India
            </div>
          </div>
        </div>
      </footer>

      <AnimatePresence>
        {instagramError && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-6 left-6 right-6 md:left-auto md:right-24 z-[999] flex items-center gap-4 bg-red-600/90 text-white px-5 py-4 rounded-2xl shadow-2xl backdrop-blur-md border border-white/10 max-w-sm"
          >
            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center shrink-0">
              <AlertCircle className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1">
              <h4 className="text-xs font-black uppercase tracking-wider mb-0.5">Connection Error</h4>
              <p className="text-[11px] text-white/90 font-medium leading-relaxed">
                Instagram servers are currently down or experiencing connection issues. Please try again later.
              </p>
            </div>
            <button
              onClick={() => setInstagramError(false)}
              className="text-white/70 hover:text-white text-[10px] font-bold px-2 py-1 uppercase tracking-wider transition-colors"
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
      'Learn about Sahil Raza, founder of SahilCodeLab in Barrackpore and Kolkata, West Bengal — focused on offline-first architecture, local storage, and clean UI.',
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
        <div className="container-tight mx-auto flex flex-col items-center text-center">
          <div className="max-w-2xl mx-auto mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--ink-tertiary)] mb-3">
              SahilCodeLab · Archive
            </p>
            <h1
              className="text-[var(--ink-primary)] leading-[1.06] mb-4"
              style={{ fontSize: 'var(--text-display)' }}
            >
              Projects
            </h1>
            <p className="text-[var(--ink-secondary)] text-sm sm:text-base leading-relaxed mx-auto">
              Selected Android apps, offline-first utilities, and web software crafted with clean architecture and local
              reliability.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-6 sm:gap-10 pt-6 border-t border-[var(--hairline)] w-full max-w-2xl mx-auto text-center">
            <div className="flex flex-col items-center">
              <div className="text-xl sm:text-2xl font-semibold tabular-figures text-[var(--ink-primary)]">6</div>
              <div className="text-xs text-[var(--ink-tertiary)]">Core Apps</div>
            </div>
            <div className="flex flex-col items-center">
              <div className="text-xl sm:text-2xl font-semibold tabular-figures text-[var(--ink-primary)]">9</div>
              <div className="text-xs text-[var(--ink-tertiary)]">Utility Tools</div>
            </div>
            <div className="flex flex-col items-center">
              <div className="text-xl sm:text-2xl font-semibold tabular-figures text-[var(--ink-primary)]">Offline</div>
              <div className="text-xs text-[var(--ink-tertiary)]">First Focus</div>
            </div>
          </div>
        </div>
      </section>

      <div className="container-tight mx-auto">
        <ProjectGallery />
      </div>
    </main>

    <footer className="border-t border-[var(--hairline)] bg-[var(--bg-canvas)] py-8">
      <div className="container-tight mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--ink-tertiary)] text-center sm:text-left">
        <span>© 2027 Sahil Raza · SahilCodeLab</span>
        <nav aria-label="Footer navigation" className="flex flex-wrap justify-center gap-5">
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