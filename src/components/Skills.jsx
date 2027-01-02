import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  SiFlutter, SiDart, SiKotlin, SiNodedotjs, SiPython,
  SiJavascript, SiBootstrap,
  SiTailwindcss, SiVite, SiReact, SiFirebase,
  SiNextdotjs, SiFigma, SiVercel, SiMongodb, SiGithub
} from 'react-icons/si';

const SLIDES = [
  {
    id: 'web',
    label: '01 · Web Front',
    title: 'Web Front',
    subtitle: 'React, Vite, Tailwind & clean UI architecture.',
    items: [
      { name: 'React', icon: <SiReact />, color: 'text-[#61DAFB]' },
      { name: 'Next.js', icon: <SiNextdotjs />, color: 'text-[#141A0F]' },
      { name: 'Vite', icon: <SiVite />, color: 'text-[#646CFF]' },
      { name: 'Tailwind', icon: <SiTailwindcss />, color: 'text-[#06B6D4]' },
      { name: 'JavaScript', icon: <SiJavascript />, color: 'text-[#D4B106]' },
      { name: 'Bootstrap', icon: <SiBootstrap />, color: 'text-[#7952B3]' },
      { name: 'Figma', icon: <SiFigma />, color: 'text-[#F24E1E]' },
    ],
  },
  {
    id: 'mobile',
    label: '02 · Mobile Offline-First',
    title: 'Mobile Offline-First',
    subtitle: 'Flutter, Dart & Kotlin builds with local storage.',
    items: [
      { name: 'Flutter', icon: <SiFlutter />, color: 'text-[#02569B]' },
      { name: 'Dart', icon: <SiDart />, color: 'text-[#0175C2]' },
      { name: 'Kotlin', icon: <SiKotlin />, color: 'text-[#7F52FF]' },
      { name: 'Firebase', icon: <SiFirebase />, color: 'text-[#E09F00]' },
      { name: 'GitHub', icon: <SiGithub />, color: 'text-[#181717]' },
    ],
  },
  {
    id: 'backend-ai',
    label: '03 · Backend & AI',
    title: 'Backend & AI',
    subtitle: 'APIs, databases, automation & LLM pipelines.',
    items: [
      { name: 'Python', icon: <SiPython />, color: 'text-[#3776AB]' },
      { name: 'Node.js', icon: <SiNodedotjs />, color: 'text-[#339933]' },
      { name: 'MongoDB', icon: <SiMongodb />, color: 'text-[#47A248]' },
      { name: 'Vercel', icon: <SiVercel />, color: 'text-[#141A0F]' },
      { name: 'GitHub', icon: <SiGithub />, color: 'text-[#181717]' },
    ],
  },
];

const Skills = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragStartX, setDragStartX] = useState(null);

  const current = SLIDES[activeIndex];
  const marqueeItems = [...current.items, ...current.items];

  const goPrev = () => setActiveIndex((prev) => (prev === 0 ? SLIDES.length - 1 : prev - 1));
  const goNext = () => setActiveIndex((prev) => (prev === SLIDES.length - 1 ? 0 : prev + 1));

  const handlePointerDown = (e) => setDragStartX(e.clientX);
  const handlePointerUp = (e) => {
    if (dragStartX === null) return;
    const diff = e.clientX - dragStartX;
    if (diff < -45) goNext();
    if (diff > 45) goPrev();
    setDragStartX(null);
  };

  return (
    <section id="skills" className="py-16 md:py-24 bg-surface text-on-surface border-b border-[var(--hairline)] overflow-hidden">
      <div className="container-tight mx-auto px-4 sm:px-6 text-left">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-3 mb-3">
              <div className="w-8 h-[2px] bg-primary" />
              <span className="text-primary font-black tracking-[0.2em] text-[10px] uppercase">
                The Engine Room
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tighter leading-[0.98]">
              Stack <span className="text-on-surface/30 italic">Slides.</span>
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous stack slide"
              className="w-10 h-10 rounded-xl border border-[var(--hairline)] bg-[var(--bg-surface)] flex items-center justify-center hover:border-primary transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next stack slide"
              className="w-10 h-10 rounded-xl bg-[#141A0F] text-[#A8D672] flex items-center justify-center hover:opacity-90 transition-opacity"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 3 Slide Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-5 no-scrollbar">
          {SLIDES.map((slide, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`px-3.5 py-2 rounded-full text-xs font-bold whitespace-nowrap border transition-colors ${
                  active
                    ? 'bg-[#141A0F] text-[#A8D672] border-[#141A0F]'
                    : 'bg-[var(--bg-surface)] text-on-surface/70 border-[var(--hairline)] hover:text-on-surface'
                }`}
              >
                {slide.label}
              </button>
            );
          })}
        </div>

        {/* Swipeable 3-Slide Card */}
        <motion.div
          key={current.id}
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.28 }}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          className="rounded-[24px] bg-[#141A0F] text-[#F6F8F2] border border-[#A8D672]/25 p-5 sm:p-7 select-none touch-pan-y cursor-grab active:cursor-grabbing"
        >
          <div className="flex items-center justify-between gap-4 mb-5">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.22em] text-[#A8D672] mb-1">
                Swipe Left / Right · {activeIndex + 1} / {SLIDES.length}
              </p>
              <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                {current.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#F6F8F2]/70 mt-1">
                {current.subtitle}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {current.items.map((tech) => (
              <div
                key={tech.name}
                className="flex items-center gap-3 px-3.5 py-3 rounded-2xl bg-white/5 border border-white/10"
              >
                <span className={`text-xl sm:text-2xl ${tech.color} shrink-0`}>
                  {tech.icon}
                </span>
                <span className="text-xs sm:text-sm font-bold text-white truncate">
                  {tech.name}
                </span>
              </div>
            ))}
          </div>

          {/* Compact Marquee for Current Slide */}
          <div className="relative overflow-hidden mt-5 pt-4 border-t border-white/10">
            <motion.div
              className="flex whitespace-nowrap gap-3 items-center w-max"
              animate={{ x: ['0%', '-50%'] }}
              transition={{ ease: 'linear', duration: 18, repeat: Infinity }}
            >
              {marqueeItems.map((tech, idx) => (
                <span
                  key={`${tech.name}-${idx}`}
                  className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 text-[11px] font-semibold text-[#F6F8F2]/80"
                >
                  <span className={tech.color}>{tech.icon}</span>
                  {tech.name}
                </span>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;