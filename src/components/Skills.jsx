import { useState, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  SiFlutter, SiDart, SiKotlin, SiNodedotjs, SiPython,
  SiJavascript, SiBootstrap, SiTailwindcss, SiVite,
  SiReact, SiFirebase, SiNextdotjs, SiFigma, SiVercel,
  SiMongodb, SiGithub
} from 'react-icons/si';

const SLIDES = [
  {
    id: 'web',
    label: 'Web Front',
    items: [
      { name: 'React', icon: <SiReact /> },
      { name: 'Next.js', icon: <SiNextdotjs /> },
      { name: 'Vite', icon: <SiVite /> },
      { name: 'Tailwind', icon: <SiTailwindcss /> },
      { name: 'JavaScript', icon: <SiJavascript /> },
      { name: 'Bootstrap', icon: <SiBootstrap /> },
      { name: 'Figma', icon: <SiFigma /> },
    ],
  },
  {
    id: 'mobile',
    label: 'Mobile Offline-First',
    items: [
      { name: 'Flutter', icon: <SiFlutter /> },
      { name: 'Dart', icon: <SiDart /> },
      { name: 'Kotlin', icon: <SiKotlin /> },
      { name: 'Firebase', icon: <SiFirebase /> },
      { name: 'GitHub', icon: <SiGithub /> },
    ],
  },
  {
    id: 'backend-ai',
    label: 'Backend & AI',
    items: [
      { name: 'Python', icon: <SiPython /> },
      { name: 'Node.js', icon: <SiNodedotjs /> },
      { name: 'MongoDB', icon: <SiMongodb /> },
      { name: 'Vercel', icon: <SiVercel /> },
      { name: 'GitHub', icon: <SiGithub /> },
    ],
  },
];

const Skills = () => {
  const [active, setActive] = useState(0);
  const startX = useRef(null);

  const prev = () => setActive((i) => (i === 0 ? SLIDES.length - 1 : i - 1));
  const next = () => setActive((i) => (i === SLIDES.length - 1 ? 0 : i + 1));

  return (
    <section
      id="skills"
      className="py-16 md:py-24 bg-[#141A0F] text-[#F6F8F2] border-y border-[#A8D672]/20"
      onTouchStart={(e) => {
        startX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (startX.current === null) return;
        const diff = e.changedTouches[0].clientX - startX.current;
        if (diff < -45) next();
        if (diff > 45) prev();
        startX.current = null;
      }}
    >
      <div className="container-tight mx-auto px-4 sm:px-6 text-left">
        <div className="flex items-center justify-between gap-4 mb-8">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#A8D672] mb-2">
              Stack · 0{active + 1} / 0{SLIDES.length}
            </p>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
              {SLIDES[active].label}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous"
              className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-white hover:border-[#A8D672]"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next"
              className="w-10 h-10 rounded-full bg-[#A8D672] text-[#141A0F] flex items-center justify-center"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex items-center gap-6 border-b border-white/10 overflow-x-auto pb-3 mb-8">
          {SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setActive(idx)}
              className={`text-xs sm:text-sm font-bold whitespace-nowrap pb-1 border-b-2 ${
                idx === active
                  ? 'border-[#A8D672] text-[#A8D672]'
                  : 'border-transparent text-white/50 hover:text-white'
              }`}
            >
              {slide.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-x-8 gap-y-5">
          {SLIDES[active].items.map((tech) => (
            <div key={tech.name} className="inline-flex items-center gap-3">
              <span className="text-xl text-[#A8D672]">{tech.icon}</span>
              <span className="text-sm sm:text-base font-semibold text-white">{tech.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;