import { Smartphone, Globe, Layout, Layers } from 'lucide-react';

const services = [
  {
    icon: Smartphone,
    title: 'Android & Flutter Apps',
    desc: 'Offline-first mobile utilities, billing apps, and clean local storage architectures.',
  },
  {
    icon: Globe,
    title: 'React Web Applications',
    desc: 'Fast, responsive SPAs and landing pages built with semantic HTML and SEO.',
  },
  {
    icon: Layout,
    title: 'UI/UX Design Systems',
    desc: 'Editorial daylight interfaces, component tokens, and mobile-first layouts.',
  },
  {
    icon: Layers,
    title: 'Retail POS Software',
    desc: 'Barcode scanning, stock control, UPI QR checkout, and thermal receipt printing.',
  },
];

const Services = () => (
  <section
    id="services"
    className="py-14 md:py-20 bg-[var(--bg-canvas)] border-b border-[var(--hairline)]"
  >
    <div className="container-tight">
      <div className="mb-8 text-left">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--ink-tertiary)] mb-2">
          Capabilities
        </p>
        <h2
          className="text-[var(--ink-primary)] leading-tight"
          style={{ fontSize: 'var(--text-h2)' }}
        >
          Services
        </h2>
      </div>

      <div className="divide-y divide-[var(--hairline)] border-t border-b border-[var(--hairline)]">
        {services.map(({ icon: Icon, title, desc }) => (
          <div
            key={title}
            className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-6"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-9 h-9 rounded-lg bg-[var(--bg-band)] border border-[var(--hairline)] flex items-center justify-center text-[var(--ink-primary)] shrink-0">
                <Icon className="w-4 h-4" />
              </div>
              <h3 className="text-sm sm:text-base font-semibold text-[var(--ink-primary)]">
                {title}
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-[var(--ink-secondary)] sm:text-right max-w-md pl-12 sm:pl-0">
              {desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Services;
