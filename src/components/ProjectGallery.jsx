import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Clock, ChevronLeft, ChevronRight } from 'lucide-react';

// Import Logos
import pocketIdLogo from '../assets/pocketid_logo.png';
import masterDexLogo from '../assets/masterdex_logo.png';
import warpifyLogo from '../assets/warpify_logo.png';
import auraNotesLogo from '../assets/aura_notes_logo.webp';

// Import Multiple Real Screenshots
import masterDex1 from '../assets/masterdex_homepage_1.jpg';
import masterDex2 from '../assets/masterdex_2nd.jpg';
import masterDex3 from '../assets/masterdex_3rd.jpg';
import masterDex4 from '../assets/masterdex_4th.jpg';

import pocketId1 from '../assets/pocket_id_1_ss.jpg';
import pocketId3 from '../assets/pocket_id_3rd_ss.jpg';
import pocketId4 from '../assets/pocket_id_4rd_ss.jpg';
import pocketId5 from '../assets/pocket_id_5rd_ss.jpg';

import wrapify1 from '../assets/warpify_screenshot_Slice_1.jpg';
import wrapify2 from '../assets/slice_2.jpg';
import wrapify4 from '../assets/slice_4.jpg';

const coreApps = [
  {
    num: '01',
    id: 'veyro-pos',
    title: 'VEYRO POS',
    category: 'Retail Software',
    status: 'Live Demo',
    desc: '100% offline-first retail billing, barcode scanning, stock control, UPI QR checkout, and thermal receipt printing with zero monthly fees.',
    logo: `${import.meta.env.BASE_URL}veyro-pos/assets/file_00000000234c821197c0163a9c1f639c.png`,
    screenshots: [
      `${import.meta.env.BASE_URL}veyro-pos/assets/cover.png`,
      `${import.meta.env.BASE_URL}veyro-pos/assets/1_20261221_171522_0000.png`,
      `${import.meta.env.BASE_URL}veyro-pos/assets/2_20261221_171522_0001.png`,
      `${import.meta.env.BASE_URL}veyro-pos/assets/3_20261221_171522_0002.png`,
    ],
    tech: ['React', 'TypeScript', 'Offline POS'],
    liveLink: `${import.meta.env.BASE_URL}veyro-pos/index.html`,
    cta: 'Open Live Demo',
  },
  {
    num: '02',
    id: 'pocketid',
    title: 'PocketID',
    category: 'Security Solution',
    status: 'Live',
    desc: 'Offline encrypted document vault with biometric authentication and organized ID card management.',
    logo: pocketIdLogo,
    screenshots: [pocketId1, pocketId3, pocketId4, pocketId5],
    tech: ['Kotlin', 'Firebase', 'Security'],
    liveLink: 'https://global.app.mi.com/details?lo=IN&la=en_US&id=com.sahilcodelab.pocketid',
    policyLink: 'https://sahilcodelab.github.io/PocketID/',
    cta: 'Get on GetApps',
  },
  {
    num: '03',
    id: 'wrapify',
    title: 'Wrapify',
    category: 'Analytics',
    status: 'Live',
    desc: 'Offline WhatsApp chat analytics and visual summary cards focused on speed and local privacy.',
    logo: warpifyLogo,
    screenshots: [wrapify1, wrapify2, wrapify4],
    tech: ['Analytics', 'Offline', 'UI'],
    liveLink: 'https://com-sahilcodelab-wrapify.en.uptodown.com/android',
    cta: 'Explore App',
  },
  {
    num: '04',
    id: 'masterdex',
    title: 'Master Dex',
    category: 'Mobile App',
    status: 'Demo',
    desc: 'Fast Pokémon encyclopedia featuring a custom low-latency audio engine and clean card transitions.',
    logo: masterDexLogo,
    screenshots: [masterDex1, masterDex2, masterDex3, masterDex4],
    tech: ['React Native', 'Audio Engine', 'UI'],
    cta: 'Request Demo',
  },
  {
    num: '05',
    id: 'auranotes',
    title: 'Aura Notes',
    category: 'Productivity',
    status: 'Live',
    desc: 'Minimalist note-taking app focused on fast local storage, clean typography, and organized workflows.',
    logo: auraNotesLogo,
    screenshots: [auraNotesLogo],
    tech: ['React', 'Node.js', 'AI'],
    liveLink: 'https://www.palmplaystore.com/detail/com.razatech.auranotes?country=IN',
    cta: 'Explore App',
  },
  {
    num: '06',
    id: 'nextstop',
    title: 'NextStop',
    category: 'Transit App',
    status: 'In Development',
    desc: 'Local transit and commute companion designed for fast offline route lookups and clean stop schedules.',
    logo: null,
    screenshots: [],
    tech: ['Flutter', 'Offline-First'],
    isComingSoon: true,
  },
];

const microProjects = [
  { title: 'Resume Craft', category: 'Utility', link: 'https://sahilcodelab.github.io/resume-craft/' },
  { title: 'Budget Planner', category: 'Finance', link: 'https://sahilcodelab.github.io/Budget-Planner/' },
  { title: 'CurrencyX', category: 'Utility', link: 'https://sahilcodelab.github.io/CurrencyX/' },
  { title: 'AI Meal Planner', category: 'AI Tool', link: 'https://sahilcodelab.github.io/AI-Meal-Planner-/' },
  { title: 'Mailora', category: 'Communication', link: 'https://sahilcodelab.github.io/Mailora/' },
  { title: 'Digital Tool Kit', category: 'Suite', link: 'https://sahilcodelab.github.io/digital-tool-kit/' },
  { title: 'CultuChat AI', category: 'AI Chat', link: 'https://sahilcodelab.github.io/CultuChat-AI/' },
  { title: 'RazaWorks', category: 'Portfolio', link: 'https://sahilcodelab.github.io/RazaWorks/' },
  { title: 'Bill Boutique', category: 'Finance', link: 'https://sahilcodelab.github.io/bill-boutique/' },
];

const ProjectGallery = () => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [imgIndex, setImgIndex] = useState(0);

  const project = coreApps[selectedIndex];
  const shots = project.screenshots;

  const handleSelectProject = (idx) => {
    setSelectedIndex(idx);
    setImgIndex(0);
  };

  const prevImg = () => setImgIndex((i) => (i === 0 ? shots.length - 1 : i - 1));
  const nextImg = () => setImgIndex((i) => (i === shots.length - 1 ? 0 : i + 1));

  return (
    <section
      id="projects"
      className="py-16 md:py-24 bg-[var(--bg-canvas)] border-b border-[var(--hairline)]"
    >
      <div className="container-tight">
        {/* Left-Aligned Editorial Header */}
        <div className="mb-8 max-w-2xl text-left">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--ink-tertiary)] mb-2">
            Selected Work
          </p>
          <h2
            className="text-[var(--ink-primary)] leading-tight mb-3"
            style={{ fontSize: 'var(--text-h2)' }}
          >
            Projects
          </h2>
          <p className="text-[var(--ink-secondary)] text-sm sm:text-base">
            Select an application below to inspect its screens, stack, and live link.
          </p>
        </div>

        {/* Project Selector Tabs (44px min touch target) */}
        <div
          role="tablist"
          aria-label="Project list"
          className="flex gap-2 overflow-x-auto no-scrollbar pb-2 mb-6"
        >
          {coreApps.map((app, idx) => {
            const active = idx === selectedIndex;
            return (
              <button
                key={app.id}
                role="tab"
                aria-selected={active}
                onClick={() => handleSelectProject(idx)}
                className={`shrink-0 min-h-[44px] px-4 rounded-full text-xs font-medium inline-flex items-center gap-2 border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[var(--ink-primary)] text-[var(--bg-surface)] border-[var(--ink-primary)]'
                    : 'bg-[var(--bg-surface)] text-[var(--ink-secondary)] border-[var(--hairline)] hover:border-[var(--hairline-strong)]'
                }`}
              >
                <span className="tabular-figures opacity-60">{app.num}</span>
                <span>{app.title}</span>
              </button>
            );
          })}
        </div>

        {/* Concentric Daylight Spotlight Card (Outer 20px = Inner 12px + 8px padding) */}
        <AnimatePresence mode="wait">
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="daylight-surface p-2 grid grid-cols-1 lg:grid-cols-12 gap-2"
          >
            {/* Left Info Panel */}
            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between text-left">
              <div>
                <div className="flex items-center justify-between gap-3 mb-6">
                  <div className="flex items-center gap-2.5">
                    {project.logo && (
                      <img
                        src={project.logo}
                        alt={`${project.title} icon`}
                        className="w-8 h-8 rounded-lg object-contain border border-[var(--hairline)] bg-white p-1 shrink-0"
                      />
                    )}
                    <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--ink-tertiary)]">
                      {project.category}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[var(--bg-band)] text-[10px] font-medium text-[var(--ink-secondary)]">
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        project.isComingSoon ? 'bg-[var(--ink-tertiary)]' : 'bg-[var(--accent)]'
                      }`}
                    />
                    {project.status}
                  </span>
                </div>

                <h3
                  className="font-semibold tracking-tight text-[var(--ink-primary)] mb-3"
                  style={{ fontSize: 'var(--text-h3)' }}
                >
                  {project.title}
                </h3>

                <p className="text-sm text-[var(--ink-secondary)] leading-relaxed mb-6">
                  {project.desc}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-8">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-md bg-[var(--bg-band)] text-[var(--ink-secondary)] text-[11px] font-medium"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[var(--hairline)]">
                {project.liveLink ? (
                  <a
                    href={project.liveLink}
                    target={project.liveLink.startsWith('http') ? '_blank' : undefined}
                    rel={project.liveLink.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="editorial-btn-primary !text-xs !px-5"
                  >
                    <span>{project.cta}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                ) : project.isComingSoon ? (
                  <span className="text-xs font-medium text-[var(--ink-tertiary)]">
                    Preview coming soon
                  </span>
                ) : (
                  <a href="#contact" className="editorial-btn-primary !text-xs !px-5">
                    <span>{project.cta}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}

                {project.policyLink && (
                  <a
                    href={project.policyLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-btn-ghost !text-xs !px-4"
                  >
                    <span>Privacy</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>

            {/* Right Framed Media Viewport */}
            <div className="lg:col-span-7 rounded-[12px] bg-[var(--bg-band)] border border-[var(--hairline)] p-4 sm:p-6 flex flex-col justify-between min-h-[280px] sm:min-h-[360px]">
              {shots.length > 0 ? (
                <>
                  <div className="relative flex-1 flex items-center justify-center rounded-lg overflow-hidden bg-[var(--bg-surface)] border border-[var(--hairline)] aspect-[16/10] max-h-[320px] w-full mx-auto">
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={shots[imgIndex]}
                        src={shots[imgIndex]}
                        alt={`${project.title} screenshot ${imgIndex + 1}`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="w-full h-full object-contain p-2"
                      />
                    </AnimatePresence>

                    {shots.length > 1 && (
                      <>
                        <button
                          onClick={prevImg}
                          aria-label="Previous screenshot"
                          className="absolute left-2 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[var(--bg-surface)]/95 border border-[var(--hairline)] flex items-center justify-center text-[var(--ink-primary)] hover:bg-[var(--bg-band)] transition-colors cursor-pointer"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button
                          onClick={nextImg}
                          aria-label="Next screenshot"
                          className="absolute right-2 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[var(--bg-surface)]/95 border border-[var(--hairline)] flex items-center justify-center text-[var(--ink-primary)] hover:bg-[var(--bg-band)] transition-colors cursor-pointer"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </>
                    )}
                  </div>

                  {shots.length > 1 && (
                    <div className="flex items-center justify-center gap-2 mt-4">
                      {shots.map((_, i) => (
                        <button
                          key={i}
                          onClick={() => setImgIndex(i)}
                          aria-label={`View screenshot ${i + 1}`}
                          className={`h-1.5 rounded-full transition-all cursor-pointer ${
                            i === imgIndex
                              ? 'w-6 bg-[var(--ink-primary)]'
                              : 'w-1.5 bg-[var(--hairline-strong)] hover:bg-[var(--ink-secondary)]'
                          }`}
                        />
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center text-center gap-2 py-10">
                  <div className="w-11 h-11 rounded-xl border border-dashed border-[var(--hairline-strong)] bg-[var(--bg-surface)] flex items-center justify-center text-[var(--ink-tertiary)]">
                    <Clock className="w-5 h-5" />
                  </div>
                  <p className="text-sm font-medium text-[var(--ink-primary)]">In Development</p>
                  <p className="text-xs text-[var(--ink-tertiary)]">
                    Screenshots will be added once the first build is ready.
                  </p>
                </div>
              )}
            </div>
          </motion.article>
        </AnimatePresence>

        {/* Hairline List Rows for Utility Tools */}
        <div className="mt-14 pt-8 border-t border-[var(--hairline)]">
          <div className="flex items-baseline justify-between mb-4">
            <h3 className="text-sm font-semibold text-[var(--ink-primary)]">
              Utility Tools
            </h3>
            <span className="text-xs text-[var(--ink-tertiary)] tabular-figures">
              {microProjects.length} tools
            </span>
          </div>

          <div className="divide-y divide-[var(--hairline)] border-t border-b border-[var(--hairline)]">
            {microProjects.map((proj) => (
              <a
                key={proj.title}
                href={proj.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group min-h-[48px] py-2.5 flex items-center justify-between gap-4 hover:bg-[var(--bg-band)]/60 px-2 -mx-2 rounded-lg transition-colors"
              >
                <span className="text-sm font-medium text-[var(--ink-primary)]">
                  {proj.title}
                </span>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-[var(--ink-tertiary)] hidden sm:inline">
                    {proj.category}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[var(--ink-tertiary)] group-hover:text-[var(--ink-primary)] transition-colors" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectGallery;
