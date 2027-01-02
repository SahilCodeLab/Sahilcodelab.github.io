import { useState } from 'react';
import { Briefcase, GraduationCap, ChevronDown, CornerDownRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const data = {
  work: [
    {
      title: 'Founder',
      org: 'SahilCodeLab · Kolkata, West Bengal',
      period: '2026 – Present',
      detail:
        'Leading offline-first Android and React builds (VEYRO POS, PocketID, Aura Notes, Wrapify, NextStop), local storage systems, and custom domain/SEO setup.',
    },
    {
      title: 'App & Web Developer',
      org: 'SahilCodeLab & GitHub Ecosystem',
      period: '2024 – 2026',
      detail:
        'Switched to app development after getting a laptop, shipping multiple mobile/web builds and scaling repositories to 100+ while keeping UI/UX consistent.',
    },
    {
      title: 'Front-End & Early Coding',
      org: 'GitHub & Self-Directed Practice',
      period: '2024 – 2025',
      detail:
        'Started with HTML, C, and Java web layouts alongside early GitHub repositories.',
    },
    {
      title: 'Graphic & Video Builder',
      org: 'Independent & Creative Work',
      period: '2023 – 2024',
      detail:
        'Graphic design, UI/banner layouts, lyrics/music video edits, and launch visuals — still doing graphic design for my own projects and releases.',
    },
    {
      title: 'Electrical & Hardware Troubleshooting',
      org: 'Hands-on / Practical · Kolkata, West Bengal',
      period: '2022 – 2024',
      detail:
        'Home electrical wiring, repairs, current/continuity checks, and practical hardware safety.',
    },
  ],
  education: [
    {
      title: 'Internship — Artificial Intelligence & Web Design',
      org: 'The Institute of Computer Engineers India (Techno India Group)',
      period: '120 Hours',
      detail:
        'Completed a 120-hour internship focused on Artificial Intelligence fundamentals and Web Design workflows.',
    },
    {
      title: 'Photography & Videography Course',
      org: 'Orion',
      period: '15 Days',
      detail:
        'Completed a 15-day practical course covering photography framing, lighting, and videography basics.',
    },
    {
      title: 'Academic Studies',
      org: 'Higher Education',
      period: '2022 –',
      detail: 'Academic track alongside independent software work.',
    },
    {
      title: 'Electrical & Hardware Basics',
      org: 'Self-taught · No formal certificate',
      period: '2022 – 2024',
      detail:
        'Practical home wiring, switchboard repairs, continuity checks, and safe device setup.',
    },
    {
      title: 'Higher Secondary (12th)',
      org: 'Completed',
      period: '2022',
      detail:
        'Passed Class 12 board examinations and moved into technical training, editing, and software.',
    },
    {
      title: 'Secondary (10th)',
      org: 'Completed',
      period: '2020',
      detail: 'Passed Class 10 board examinations with core academic foundations.',
    },
  ],
};

const QualificationRow = ({ item }) => (
  <div className="py-6 text-left">
    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1">
      <h3 className="text-base font-semibold text-[var(--ink-primary)]">
        {item.title}
      </h3>
      <span className="text-xs text-[var(--ink-tertiary)] tabular-figures shrink-0">
        {item.period}
      </span>
    </div>
    <p className="text-xs font-medium text-[var(--accent)] mb-2">
      {item.org}
    </p>
    <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
      {item.detail}
    </p>
  </div>
);

const QualificationTabs = () => {
  const [tab, setTab] = useState('work');
  const [showAll, setShowAll] = useState(false);

  const items = data[tab];
  const primaryItem = items[0];
  const restItems = items.slice(1);

  return (
    <section
      id="qualification"
      className="py-16 md:py-24 bg-[var(--bg-canvas)] border-b border-[var(--hairline)]"
    >
      <div className="container-tight mx-auto px-4">
        <div className="mb-8 text-left">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--ink-tertiary)] mb-2">
            My Journey
          </p>
          <h2
            className="text-[var(--ink-primary)] leading-tight"
            style={{ fontSize: 'var(--text-h2)' }}
          >
            Qualification
          </h2>
        </div>

        {/* Tab Buttons */}
        <div className="inline-flex items-center gap-2 mb-8">
          <button
            type="button"
            onClick={() => {
              setTab('work');
              setShowAll(false);
            }}
            className={`min-h-[44px] px-5 rounded-full text-xs font-medium inline-flex items-center gap-2 border transition-colors cursor-pointer ${
              tab === 'work'
                ? 'bg-[var(--accent)] text-[var(--accent-ink)] border-[var(--accent)]'
                : 'bg-[var(--bg-surface)] text-[var(--ink-secondary)] border-[var(--hairline)] hover:border-[var(--hairline-strong)]'
            }`}
          >
            <Briefcase className="w-4 h-4" />
            <span>Experience</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setTab('education');
              setShowAll(false);
            }}
            className={`min-h-[44px] px-5 rounded-full text-xs font-medium inline-flex items-center gap-2 border transition-colors cursor-pointer ${
              tab === 'education'
                ? 'bg-[var(--accent)] text-[var(--accent-ink)] border-[var(--accent)]'
                : 'bg-[var(--bg-surface)] text-[var(--ink-secondary)] border-[var(--hairline)] hover:border-[var(--hairline-strong)]'
            }`}
          >
            <GraduationCap className="w-4 h-4" />
            <span>Education</span>
          </button>
        </div>

        {/* Hairline Timeline Rows + Clear Larger Dropdown */}
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="border-t border-b border-[var(--hairline)] max-w-3xl"
          >
            <QualificationRow item={primaryItem} />

            <div
              className="grid transition-[grid-template-rows,opacity] duration-300 ease-out"
              style={{
                gridTemplateRows: showAll ? '1fr' : '0fr',
                opacity: showAll ? 1 : 0,
              }}
            >
              <div className="overflow-hidden">
                <div className="divide-y divide-[var(--hairline)] border-t border-[var(--hairline)]">
                  {restItems.map((item) => (
                    <QualificationRow key={item.title} item={item} />
                  ))}
                </div>
              </div>
            </div>

            {restItems.length > 0 && (
              <div className="border-t border-[var(--hairline)] py-4">
                <button
                  type="button"
                  onClick={() => setShowAll((prev) => !prev)}
                  aria-expanded={showAll}
                  className="w-full min-h-[52px] px-4 rounded-2xl bg-[var(--bg-surface)] border border-[var(--hairline)] hover:border-[#141A0F]/35 flex items-center justify-between gap-3 text-sm font-semibold text-[var(--ink-primary)] transition-all cursor-pointer group"
                >
                  <span className="inline-flex items-center gap-2.5 min-w-0">
                    <CornerDownRight className="w-4 h-4 text-[#141A0F] shrink-0" />
                    <span className="truncate">
                      {showAll
                        ? `Hide ${restItems.length} more ${tab === 'work' ? 'experiences' : 'qualifications'}`
                        : `View ${restItems.length} more ${tab === 'work' ? 'experiences' : 'qualifications'}`}
                    </span>
                  </span>

                  <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#141A0F] text-[#A8D672] text-xs font-bold shrink-0">
                    <span>{showAll ? 'Less' : `+${restItems.length}`}</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        showAll ? 'rotate-180' : 'group-hover:translate-y-0.5'
                      }`}
                    />
                  </span>
                </button>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default QualificationTabs;