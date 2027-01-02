import { motion } from 'framer-motion';
import { ArrowUpRight, Download } from 'lucide-react';
import { FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import profilePic from '../assets/profile_pic.jpg';
import resume from '../assets/Resume.pdf';

const socials = [
  { icon: FaLinkedin, href: 'https://in.linkedin.com/in/sahil-razaofficial', label: 'LinkedIn' },
  { icon: FaGithub, href: 'https://github.com/SahilCodeLab', label: 'GitHub' },
  { icon: FaInstagram, href: 'https://www.instagram.com/SahilCodeLab/', label: 'Instagram' },
];

const Hero = () => {
  return (
    <section
      id="hero"
      className="pt-28 pb-16 sm:pt-36 sm:pb-24 border-b border-[var(--hairline)] bg-[var(--bg-canvas)]"
    >
      <div className="container-tight">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Social Column + Intro, Role, Bio & CTA */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 flex flex-col sm:flex-row gap-6 sm:gap-8 items-start text-left"
          >
            {/* Vertical Social Rail on Tablet/Desktop, Horizontal on Mobile */}
            <div className="flex sm:flex-col items-center gap-3 pt-1">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-10 h-10 rounded-full border border-[var(--hairline)] bg-[var(--bg-surface)] flex items-center justify-center text-[var(--ink-secondary)] hover:text-[var(--accent)] hover:border-[var(--hairline-strong)] transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>

            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--ink-tertiary)] mb-3">
                Software Freelancer · SahilCodeLab
              </p>

              <h1
                className="text-[var(--ink-primary)] leading-[1.04] mb-3"
                style={{ fontSize: 'var(--text-display)' }}
              >
                Hi, I&apos;m Sahil Raza
              </h1>

              <p className="text-base sm:text-lg font-medium text-[var(--accent)] mb-4">
                Full-Stack Web &amp; Mobile App Developer
              </p>

              <p
                className="text-[var(--ink-secondary)] leading-relaxed mb-8"
                style={{ fontSize: 'var(--text-body)' }}
              >
                Building offline-first Android utilities, React web applications, and
                retail POS systems focused on speed, local storage, and clean UI.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <Link to="/contact" className="editorial-btn-primary">
                  <span>Contact Me</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <a
                  href={resume}
                  download="Sahil_Raza_Resume.pdf"
                  className="editorial-btn-ghost"
                >
                  <Download className="w-4 h-4" />
                  <span>Download CV</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right: Clean Shaped Portrait Frame (No raw blob.svg) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex justify-start lg:justify-end"
          >
            <div className="relative w-full max-w-[320px] sm:max-w-[360px] aspect-[4/5]">
              {/* Soft Accent Backing Shape */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[var(--accent)]/15 translate-x-3 translate-y-3"
                style={{ borderRadius: '44% 56% 52% 48% / 42% 38% 62% 58%' }}
              />
              {/* Portrait Cutout Shape */}
              <div
                className="relative w-full h-full overflow-hidden border border-[var(--hairline-strong)] bg-[var(--bg-surface)] shadow-[var(--shadow-daylight-hover)]"
                style={{ borderRadius: '44% 56% 52% 48% / 42% 38% 62% 58%' }}
              >
                <img
                  src={profilePic}
                  alt="Sahil Raza — Founder of SahilCodeLab"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
