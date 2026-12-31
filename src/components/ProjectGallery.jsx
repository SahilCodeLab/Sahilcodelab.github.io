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
  { title: 'Resume Craft', link: 'https://sahilcodelab.github.io/resume-craft/' },
  { title: 'Budget Planner', link: 'https://sahilcodelab.github.io/Budget-Planner/' },
  { title: 'CurrencyX', link: 'https://sahilcodelab.github.io/CurrencyX/' },
  { title: 'AI Meal Planner', link: 'https://sahilcodelab.github.io/AI-Meal-Planner-/' },
  { title: 'Mailora', link: 'https://sahilcodelab.github.io/Mailora/' },
  { title: 'Digital Tool Kit', link: 'https://sahilcodelab.github.io/digital-tool-kit/' },
  { title: 'CultuChat AI', link: 'https://sahilcodelab.github.io/CultuChat-AI/' },
  { title: 'RazaWorks', link: 'https://sahilcodelab.github.io/RazaWorks/' },
  { title: 'Bill Boutique', link: 'https://sahilcodelab.github.io/bill-boutique/' },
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
    <section id="projects" className="py-16 md:py-24 bg-white text-on-surface">
      <div className="container-tight px-4 md:px-6">
        {/* Heading */}
        <div className="mb-8 md:mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-primary block mb-1.5">
              Selected Work
            </span>
            <h2 className="text-3xl md:text-5xl font-black tracking-tight text-on-surface">
              Projects
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-gray-500 max-w-sm">
            Pick an app below to preview its screens, stack, and live link.
          </p>
        </div>

        {/* Clean Single-Row Project Selector Tabs */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2 mb-6">
          {coreApps.map((app, idx) => {
            const active = idx === selectedIndex;
            return (
              <button
                key={app.id}
                onClick={() => handleSelectProject(idx)}
                className={`relative shrink-0 px-4 py-2.5 rounded-full text-xs font-bold transition-all cursor-pointer flex items-center gap-2 border ${
                  active
                    ? 'bg-[#0E1116] text-white border-[#0E1116] shadow-md'
                    : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400'
                }`}
              >
                <span className={`font-mono text-[10px] ${active ? 'text-white/50' : 'text-gray-400'}`}>
                  {app.num}
                </span>
                <span>{app.title}</span>
              </button>
            );
          })}
        </div>

        {/* Single Spotlight Showcase Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-3xl bg-[#0E1116] text-white border border-white/10 overflow-hidden shadow-[0_24px_70px_-28px_rgba(15,23,42,0.5)] grid grid-cols-1 lg:grid-cols-12"
          >
            {/* Left: Details */}
            <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3 mb-6">
                  <div className="flex items-center gap-3">
                    {project.logo && (
                      <img
                        src={project.logo}
                        alt={`${project.title} icon`}
                        className="w-10 h-10 rounded-xl bg-white p-1.5 object-contain shrink-0"
                      />
                    )}
                    <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/50">
                      {project.category}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-semibold text-white/80">
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        project.isComingSoon ? 'bg-amber-400' : 'bg-emerald-400'
                      }`}
                    />
                    {project.status}
                  </span>
                </div>

                <h3 className="text-3xl sm:text-4xl font-black tracking-tight text-white mb-4">
                  {project.title}
                </h3>

                <p className="text-sm sm:text-base text-white/65 leading-relaxed mb-7">
                  {project.desc}
                </p>

                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-xs font-medium text-white/75"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-5 border-t border-white/10">
                {project.liveLink ? (
                  <a
                    href={project.liveLink}
                    target={project.liveLink.startsWith('http') ? '_blank' : undefined}
                    rel={project.liveLink.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#0E1116] text-xs font-bold hover:bg-gray-200 transition-colors"
                  >
                    {project.cta}
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                ) : project.isComingSoon ? (
                  <span className="text-xs font-semibold text-white/40">Coming soon</span>
                ) : (
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#0E1116] text-xs font-bold hover:bg-gray-200 transition-colors"
                  >
                    {project.cta}
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}

                {project.policyLink && (
                  <a
                    href={project.policyLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-white/75 hover:text-white transition-colors"
                  >
                    Privacy
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>

            {/* Right: Interactive Multi-Screenshot Viewer */}
            <div className="lg:col-span-7 bg-[#161B22] border-t lg:border-t-0 lg:border-l border-white/10 p-5 sm:p-8 flex flex-col justify-between min-h-[320px] sm:min-h-[380px]">
              {shots.length > 0 ? (
                <>
                  <div className="relative flex-1 flex items-center justify-center rounded-2xl overflow-hidden bg-[#0B0E13] border border-white/5 min-h-[260px] max-h-[340px]">
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={shots[imgIndex]}
                        src={shots[imgIndex]}
                        alt={`${project.title} screenshot ${imgIndex + 1}`}
                        initial={{ opacity: 0, scale: 0.97 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.97 }}
                        transition={{ duration: 0.22 }}
                        className="max-h-[320px] w-auto object-contain rounded-lg"
                      />
                    </AnimatePresence>

                    {shots.length > 1 && (
                      <>
                        <button
                          onClick={prevImg}
                          aria-label="Previous screenshot"
                          className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 border border-white/15 flex items-center justify-center text-white hover:bg-black transition-colors cursor-pointer"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button
                          onClick={nextImg}
                          aria-label="Next screenshot"
                          className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 border border-white/15 flex items-center justify-center text-white hover:bg-black transition-colors cursor-pointer"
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
                            i === imgIndex ? 'w-6 bg-white' : 'w-1.5 bg-white/25 hover:bg-white/50'
                          }`}
                        />
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center text-center text-white/45 gap-3 py-12">
                  <div className="w-12 h-12 rounded-2xl border border-dashed border-white/20 bg-white/5 flex items-center justify-center">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white/80">In Development</div>
                    <div className="text-xs text-white/40 mt-1">Preview screenshots coming soon</div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Compact Utility Pills */}
        <div className="mt-10 pt-6 border-t border-gray-100">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 block mb-3">
            Utility Tools ({microProjects.length})
          </span>
          <div className="flex flex-wrap gap-2">
            {microProjects.map((proj) => (
              <a
                key={proj.title}
                href={proj.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-gray-200 bg-white text-xs font-semibold text-gray-700 hover:border-[#0E1116] hover:bg-[#0E1116] hover:text-white transition-all"
              >
                <span>{proj.title}</span>
                <ArrowUpRight className="w-3 h-3 text-gray-400 group-hover:text-white transition-colors" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectGallery;
