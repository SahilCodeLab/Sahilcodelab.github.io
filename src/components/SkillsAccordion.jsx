import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const BrandIcons = {
  react: (
    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="none">
      <circle cx="12" cy="12" r="2.2" fill="#61DAFB" />
      <g stroke="#61DAFB" strokeWidth="1.4">
        <ellipse cx="12" cy="12" rx="10" ry="4.2" />
        <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
      </g>
    </svg>
  ),
  typescript: (
    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0">
      <rect x="2" y="2" width="20" height="20" rx="3.5" fill="#3178C6" />
      <path
        d="M13.2 11.4H10.6V18H8.9V11.4H6.3V10H13.2V11.4ZM18.4 15.8C18.4 17.3 17.2 18.2 15.4 18.2C14.3 18.2 13.4 17.9 12.8 17.4L13.5 16.1C14 16.5 14.7 16.8 15.4 16.8C16.2 16.8 16.7 16.5 16.7 16C16.7 15.4 16.1 15.2 15 14.8C13.6 14.3 12.9 13.7 12.9 12.3C12.9 10.9 14.1 9.9 15.8 9.9C16.7 9.9 17.5 10.1 18.1 10.5L17.5 11.8C17 11.5 16.4 11.3 15.8 11.3C15 11.3 14.6 11.6 14.6 12.1C14.6 12.6 15.1 12.8 16.2 13.2C17.6 13.7 18.4 14.3 18.4 15.8Z"
        fill="#FFFFFF"
      />
    </svg>
  ),
  tailwind: (
    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0">
      <path
        fill="#06B6D4"
        d="M12 6C9.33 6 7.67 7.33 7 10C8 8.67 9.17 8.17 10.5 8.5C11.26 8.69 11.81 9.24 12.41 9.85C13.39 10.84 14.52 12 17 12C19.67 12 21.33 10.67 22 8C21 9.33 19.83 9.83 18.5 9.5C17.74 9.31 17.19 8.76 16.59 8.15C15.61 7.16 14.48 6 12 6ZM7 12C4.33 12 2.67 13.33 2 16C3 14.67 4.17 14.17 5.5 14.5C6.26 14.69 6.81 15.24 7.41 15.85C8.39 16.84 9.52 18 12 18C14.67 18 16.33 16.67 17 14C16 15.33 14.83 15.83 13.5 15.5C12.74 15.31 12.19 14.76 11.59 14.15C10.61 13.16 9.48 12 7 12Z"
      />
    </svg>
  ),
  nodejs: (
    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0">
      <path
        fill="#5FA04E"
        d="M12 2L3.5 6.9V17.1L12 22L20.5 17.1V6.9L12 2ZM15.4 15.3C14.7 16 13.6 16.4 12.2 16.4C10.6 16.4 9.5 15.8 9 14.8L10.4 14C10.8 14.6 11.4 14.9 12.2 14.9C13.1 14.9 13.7 14.5 13.7 13.8V9.2H15.4V13.8C15.4 14.4 15.5 14.9 15.4 15.3Z"
      />
    </svg>
  ),
  flutter: (
    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0">
      <path fill="#54C5F8" d="M14.3 2L4.5 11.8L7.5 14.8L20.3 2H14.3Z" />
      <path fill="#54C5F8" d="M14.2 11.1L9 16.3L12 19.3L20.2 11.1H14.2Z" />
      <path fill="#01579B" d="M12 19.3L14.3 21.6H20.3L15 16.3L12 19.3Z" />
      <path fill="#29B6F6" d="M9 16.3L12 13.3L15 16.3L12 19.3L9 16.3Z" />
    </svg>
  ),
  kotlin: (
    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0">
      <defs>
        <linearGradient id="kotlinGrad" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#0095D5" />
          <stop offset="50%" stopColor="#7F52FF" />
          <stop offset="100%" stopColor="#F88909" />
        </linearGradient>
      </defs>
      <path fill="url(#kotlinGrad)" d="M3 3H21L12 12L21 21H3V3Z" />
    </svg>
  ),
  android: (
    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0">
      <path
        fill="#3DDC84"
        d="M17.52 9.43L19.16 6.59C19.26 6.41 19.2 6.18 19.02 6.08C18.84 5.98 18.61 6.04 18.51 6.22L16.85 9.1C15.42 8.45 13.77 8.08 12 8.08C10.23 8.08 8.58 8.45 7.15 9.1L5.49 6.22C5.39 6.04 5.16 5.98 4.98 6.08C4.8 6.18 4.74 6.41 4.84 6.59L6.48 9.43C3.82 10.88 2.06 13.56 2 16.7H22C21.94 13.56 20.18 10.88 17.52 9.43ZM7.5 13.9C6.95 13.9 6.5 13.45 6.5 12.9C6.5 12.35 6.95 11.9 7.5 11.9C8.05 11.9 8.5 12.35 8.5 12.9C8.5 13.45 8.05 13.9 7.5 13.9ZM16.5 13.9C15.95 13.9 15.5 13.45 15.5 12.9C15.5 12.35 15.95 11.9 16.5 11.9C17.05 11.9 17.5 12.35 17.5 12.9C17.5 13.45 17.05 13.9 16.5 13.9Z"
      />
    </svg>
  ),
  sqlite: (
    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0">
      <ellipse cx="12" cy="6" rx="8" ry="3.2" fill="#44A8E0" />
      <path
        fill="#0F80CC"
        d="M4 6V11.5C4 13.27 7.58 14.7 12 14.7C16.42 14.7 20 13.27 20 11.5V6C20 7.77 16.42 9.2 12 9.2C7.58 9.2 4 7.77 4 6Z"
      />
      <path
        fill="#003B57"
        d="M4 11.8V17.5C4 19.27 7.58 20.7 12 20.7C16.42 20.7 20 19.27 20 17.5V11.8C20 13.57 16.42 15 12 15C7.58 15 4 13.57 4 11.8Z"
      />
    </svg>
  ),
  firebase: (
    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0">
      <path fill="#FFA000" d="M5.2 17.6L7.7 3.4C7.8 2.8 8.6 2.6 8.9 3.1L11.7 8.4L5.2 17.6Z" />
      <path fill="#F57C00" d="M5.2 17.6L11.7 8.4L14.5 13.6L5.2 17.6Z" />
      <path fill="#FFCA28" d="M18.8 17.6L16.7 6.8C16.6 6.2 15.9 6 15.5 6.4L5.2 17.6L11.6 21.2C11.9 21.4 12.3 21.4 12.6 21.2L18.8 17.6Z" />
    </svg>
  ),
  python: (
    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0">
      <path
        fill="#3776AB"
        d="M11.9 2C7.8 2 8.1 3.8 8.1 3.8V5.7H12.1V6.3H6.5C6.5 6.3 3.8 6 3.8 10.1C3.8 14.2 6.1 14 6.1 14H7.5V12.1C7.5 12.1 7.4 9.8 9.8 9.8H13.7C13.7 9.8 15.9 9.8 15.9 7.7V4.1C15.9 4.1 16.2 2 11.9 2ZM9.7 3.2C10.1 3.2 10.4 3.5 10.4 3.9C10.4 4.3 10.1 4.6 9.7 4.6C9.3 4.6 9 4.3 9 3.9C9 3.5 9.3 3.2 9.7 3.2Z"
      />
      <path
        fill="#FFD43B"
        d="M12.1 22C16.2 22 15.9 20.2 15.9 20.2V18.3H11.9V17.7H17.5C17.5 17.7 20.2 18 20.2 13.9C20.2 9.8 17.9 10 17.9 10H16.5V11.9C16.5 11.9 16.6 14.2 14.2 14.2H10.3C10.3 14.2 8.1 14.2 8.1 16.3V19.9C8.1 19.9 7.8 22 12.1 22ZM14.3 20.8C13.9 20.8 13.6 20.5 13.6 20.1C13.6 19.7 13.9 19.4 14.3 19.4C14.7 19.4 15 19.7 15 20.1C15 20.5 14.7 20.8 14.3 20.8Z"
      />
    </svg>
  ),
  figma: (
    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0">
      <path fill="#F24E1E" d="M8.5 2H12V9H8.5C6.57 9 5 7.43 5 5.5C5 3.57 6.57 2 8.5 2Z" />
      <path fill="#FF7262" d="M12 2H15.5C17.43 2 19 3.57 19 5.5C19 7.43 17.43 9 15.5 9H12V2Z" />
      <path fill="#A259FF" d="M8.5 9H12V16H8.5C6.57 16 5 14.43 5 12.5C5 10.57 6.57 9 8.5 9Z" />
      <path fill="#1ABCFE" d="M15.5 9C17.43 9 19 10.57 19 12.5C19 14.43 17.43 16 15.5 16C13.57 16 12 14.43 12 12.5C12 10.57 13.57 9 15.5 9Z" />
      <path fill="#0ACF83" d="M8.5 16H12V19.5C12 21.43 10.43 23 8.5 23C6.57 23 5 21.43 5 19.5C5 17.57 6.57 16 8.5 16Z" />
    </svg>
  ),
  git: (
    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0">
      <path
        fill="#F05032"
        d="M21.4 11.1L12.9 2.6C12.4 2.1 11.6 2.1 11.1 2.6L9.3 4.4L11.5 6.6C12 6.4 12.6 6.5 13 6.9C13.4 7.3 13.5 7.9 13.3 8.4L15.4 10.5C15.9 10.3 16.5 10.4 16.9 10.8C17.5 11.4 17.5 12.3 16.9 12.9C16.3 13.5 15.4 13.5 14.8 12.9C14.4 12.5 14.3 11.8 14.5 11.3L12.5 9.3V14.5C12.7 14.6 12.8 14.7 13 14.8C13.6 15.4 13.6 16.3 13 16.9C12.4 17.5 11.5 17.5 10.9 16.9C10.3 16.3 10.3 15.4 10.9 14.8C11.1 14.6 11.3 14.5 11.5 14.4V9.1C11.3 9 11.1 8.9 10.9 8.7C10.5 8.3 10.4 7.6 10.6 7.1L8.4 5L2.6 10.8C2.1 11.3 2.1 12.1 2.6 12.6L11.1 21.1C11.6 21.6 12.4 21.6 12.9 21.1L21.4 12.6C21.9 12.1 21.9 11.6 21.4 11.1Z"
      />
    </svg>
  ),
};

const skillCategories = [
  {
    title: 'WEB & FRONTEND',
    skills: [
      { name: 'React & Vite', level: 90, icon: 'react' },
      { name: 'TypeScript', level: 85, icon: 'typescript' },
      { name: 'Tailwind CSS', level: 92, icon: 'tailwind' },
      { name: 'Node.js', level: 80, icon: 'nodejs' },
    ],
  },
  {
    title: 'MOBILE & OFFLINE-FIRST',
    skills: [
      { name: 'Flutter & Dart', level: 86, icon: 'flutter' },
      { name: 'Kotlin', level: 82, icon: 'kotlin' },
      { name: 'Android Studio', level: 85, icon: 'android' },
      { name: 'SQLite / Local DB', level: 88, icon: 'sqlite' },
    ],
  },
  {
    title: 'BACKEND, AI & DESIGN',
    skills: [
      { name: 'Firebase', level: 84, icon: 'firebase' },
      { name: 'Python', level: 78, icon: 'python' },
      { name: 'Figma', level: 86, icon: 'figma' },
      { name: 'Git & GitHub', level: 90, icon: 'git' },
    ],
  },
];

const SkillRow = ({ skill, index, inView }) => {
  const [displayPercent, setDisplayPercent] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let frame;
    const duration = 1100;
    const delay = index * 90;
    const startTime = performance.now() + delay;

    const tick = (now) => {
      if (now < startTime) {
        frame = requestAnimationFrame(tick);
        return;
      }
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayPercent(Math.round(eased * skill.level));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, skill.level, index]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.45, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group py-2.5"
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <motion.span
            whileHover={{ scale: 1.2, rotate: -6 }}
            transition={{ type: 'spring', stiffness: 420, damping: 18 }}
            className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-[#F6F8F2] border border-[#141A0F]/8 group-hover:border-[#A8D672] group-hover:scale-110 transition-all duration-200"
          >
            {BrandIcons[skill.icon]}
          </motion.span>
          <span className="text-sm font-semibold text-[#141A0F] group-hover:text-black transition-colors truncate">
            {skill.name}
          </span>
        </div>

        <span className="text-xs font-semibold tabular-nums text-[#141A0F]/60 group-hover:text-[#141A0F] transition-colors">
          {displayPercent}%
        </span>
      </div>

      <div className="w-full h-1.5 rounded-full bg-[#141A0F]/8 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
          transition={{ duration: 1.1, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="h-full rounded-full bg-[#A8D672] group-hover:brightness-95 transition-all"
        />
      </div>
    </motion.div>
  );
};

const SkillsAccordion = () => {
  const cardRef = useRef(null);
  const inView = useInView(cardRef, { once: true, amount: 0.25 });

  return (
    <section id="skills" className="py-16 sm:py-24 bg-[var(--bg-canvas)] text-[#141A0F]">
      <div className="container-tight mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-8 sm:mb-10"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#141A0F]/55 mb-2">
            Technical Stack
          </p>
          <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight text-[#141A0F]">
            Skills
          </h2>
        </motion.div>

        <motion.div
          ref={cardRef}
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-[24px] sm:rounded-[28px] bg-white border border-[#141A0F]/10 p-6 sm:p-10 md:p-12"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10">
            {skillCategories.map((category, colIdx) => (
              <div key={category.title}>
                <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#141A0F]/50 pb-3 mb-3 border-b border-[#141A0F]/10">
                  {category.title}
                </div>
                <div className="space-y-2">
                  {category.skills.map((skill, rowIdx) => (
                    <SkillRow
                      key={skill.name}
                      skill={skill}
                      index={colIdx * 4 + rowIdx}
                      inView={inView}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsAccordion;