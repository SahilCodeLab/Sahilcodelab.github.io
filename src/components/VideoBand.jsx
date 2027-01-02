import { useState, useRef, useEffect } from 'react';
import { Play, Pause } from 'lucide-react';
import { motion } from 'framer-motion';

const VideoBand = ({
  posterSrc = null,
  videoSrc = null,
  eyebrow = 'Studio Motion',
  title = 'Form follows logic.',
  description = 'Every SahilCodeLab interface is shaped around precision, clean geometry, and effortless interaction—crafted to feel natural on every screen.',
}) => {
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !videoSrc) return;

    video.muted = true;
    const playPromise = video.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false));
    }
  }, [videoSrc]);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (playing) {
      videoRef.current.pause();
      setPlaying(false);
    } else {
      videoRef.current.muted = true;
      videoRef.current.play().catch(() => {});
      setPlaying(true);
    }
  };

  return (
    <section
      aria-label="Product walkthrough video"
      className="py-16 md:py-24 bg-[var(--bg-band)] border-y border-[var(--hairline)]"
    >
      <div className="container-tight">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Editorial Copy */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 text-left"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--ink-tertiary)] mb-3">
              {eyebrow}
            </p>
            <h2
              className="text-[var(--ink-primary)] leading-[1.08] mb-4"
              style={{ fontSize: 'var(--text-h2)' }}
            >
              {title}
            </h2>
            <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed">
              {description}
            </p>
          </motion.div>

          {/* Right Locked 16:9 Video Frame */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="daylight-surface p-2">
              <div className="relative aspect-video w-full rounded-[12px] overflow-hidden bg-[var(--bg-canvas)] border border-[var(--hairline)] flex items-center justify-center">
                {videoSrc ? (
                  <>
                    <video
                      ref={videoRef}
                      src={videoSrc}
                      poster={posterSrc || undefined}
                      autoPlay
                      playsInline
                      muted
                      loop
                      onPlay={() => setPlaying(true)}
                      onPause={() => setPlaying(false)}
                      className="w-full h-full object-cover"
                    />
                    <button
                      onClick={togglePlay}
                      aria-label={playing ? 'Pause preview video' : 'Play preview video'}
                      className="absolute bottom-4 right-4 w-11 h-11 rounded-full bg-[var(--bg-surface)]/95 border border-[var(--hairline)] flex items-center justify-center text-[var(--ink-primary)] hover:bg-[var(--bg-band)] transition-colors cursor-pointer"
                    >
                      {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
                    </button>
                  </>
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-center px-6">
                    {posterSrc && (
                      <img
                        src={posterSrc}
                        alt="Video poster preview"
                        className="absolute inset-0 w-full h-full object-cover opacity-30"
                      />
                    )}
                    <div className="relative z-10 w-12 h-12 rounded-full bg-[var(--bg-surface)] border border-[var(--hairline-strong)] flex items-center justify-center text-[var(--accent)] mb-3">
                      <Play className="w-5 h-5 ml-0.5" />
                    </div>
                    <p className="relative z-10 text-sm font-medium text-[var(--ink-primary)]">
                      16:9 Video Placeholder
                    </p>
                    <p className="relative z-10 text-xs text-[var(--ink-tertiary)] mt-1">
                      Pass <code className="font-mono">videoSrc</code> and <code className="font-mono">posterSrc</code> to enable playback
                    </p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default VideoBand;