import { useEffect, useRef, useState } from 'react';
import { Send, X } from 'lucide-react';
import ContactForm from './ContactForm';

const bannerAssets = import.meta.glob(
  '../assets/{contact-banner,conntact-banner}.{jpg,jpeg,png,webp}',
  { eager: true, import: 'default' }
);

const contactBanner = Object.values(bannerAssets)[0] ?? null;

const ProjectCtaBanner = () => {
  const [open, setOpen] = useState(false);
  const drawerRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => {
      const target = drawerRef.current?.querySelector('input, textarea, select');
      if (target instanceof HTMLElement) {
        target.focus({ preventScroll: true });
      }
    }, 180);
    return () => window.clearTimeout(timer);
  }, [open]);

  const toggleDrawer = () => setOpen((prev) => !prev);

  return (
    <section
      aria-label="Available for freelance"
      className="py-6 sm:py-9 md:py-12 bg-[var(--bg-canvas)]"
    >
      <div className="container-tight mx-auto px-4">
        {/* Full Width, Sleek Low Height */}
        <div className="mx-auto w-full rounded-[20px] sm:rounded-[24px] bg-[#A8D672] text-[#141A0F] border border-[#141A0F]/15 overflow-hidden shadow-none">
          <div
            role="button"
            tabIndex={0}
            aria-expanded={open}
            aria-controls="project-cta-drawer"
            aria-label="Toggle contact form"
            onClick={toggleDrawer}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleDrawer();
              }
            }}
            className="group relative w-full h-[180px] sm:h-[220px] md:h-[260px] grid grid-cols-[54%_46%] sm:grid-cols-[52%_48%] items-stretch cursor-pointer select-none overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141A0F]"
          >
            {/* Left Column: Vertically Centered */}
            <div className="relative z-20 flex flex-col items-start justify-center self-center my-auto pl-4 pr-1 sm:pl-10 sm:pr-4 md:pl-14 py-4 text-left min-w-0">
              <h2 className="text-[#141A0F] font-semibold tracking-tight leading-[1.12] text-[clamp(14px,3.8vw,36px)] sm:text-2xl md:text-3xl lg:text-4xl whitespace-nowrap">
                You have a new project
              </h2>

              <p className="mt-1 sm:mt-2 text-[10px] sm:text-xs md:text-sm text-[#141A0F]/80 leading-snug max-w-[38ch]">
                Contact me now and get a 30% discount on your new project.
              </p>

              <span className="mt-2.5 sm:mt-4 inline-flex items-center justify-center gap-1.5 sm:gap-2 min-h-[36px] sm:min-h-[42px] w-fit px-4 sm:px-6 py-1.5 sm:py-2.5 rounded-lg sm:rounded-xl bg-[#141A0F] text-[#F6F8F2] text-xs sm:text-sm font-semibold shadow-none transition-transform duration-200 ease-out group-hover:scale-[1.02] group-active:scale-[0.98]">
                <span>{open ? 'Close' : 'Contact Me'}</span>
                {open ? (
                  <X className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#F6F8F2] transition-transform duration-200" />
                ) : (
                  <Send className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#A8D672] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                )}
              </span>
            </div>

            {/* Right Column: Bigger Portrait Without Hand/Head Cut */}
            <div className="relative h-full w-full flex items-end justify-end pr-1 sm:pr-6 md:pr-10 pointer-events-none select-none min-w-0 overflow-hidden">
              {contactBanner && (
                <img
                  src={contactBanner}
                  alt="SahilCodeLab Freelance Contact Banner"
                  style={{ objectPosition: '52% 8%' }}
                  className="relative z-10 h-[112%] sm:h-[115%] w-auto max-w-none object-contain object-bottom origin-bottom shadow-none filter-none transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-7 sm:h-9 z-20 bg-gradient-to-t from-[#A8D672] to-transparent"
              />
            </div>
          </div>

          {/* Expandable Real ContactForm Drawer */}
          <div
            id="project-cta-drawer"
            ref={drawerRef}
            className="grid transition-[grid-template-rows,opacity] motion-reduce:transition-none"
            style={{
              gridTemplateRows: open ? '1fr' : '0fr',
              opacity: open ? 1 : 0,
              transitionDuration: '320ms',
              transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            <div className="overflow-hidden">
              <div
                className="px-4 sm:px-8 md:px-10 py-6 sm:py-8 bg-[var(--bg-canvas)] text-[var(--ink-primary)] border-t border-[var(--hairline)] shadow-none transition-transform motion-reduce:transition-none"
                style={{
                  transform: open ? 'translateY(0)' : 'translateY(-8px)',
                  transitionDuration: '320ms',
                  transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              >
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectCtaBanner;