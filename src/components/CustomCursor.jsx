import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, textarea, select, .interactive';

const CustomCursor = () => {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState('default'); // 'default' | 'interactive' | 'text'
  const [pressed, setPressed] = useState(false);
  const [rippleKey, setRippleKey] = useState(0);

  // Zero-lag GPU motion values for center dot
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Silky spring-physics outer frame
  const springConfig = { damping: 24, stiffness: 340, mass: 0.28 };
  const ringX = useSpring(mouseX, springConfig);
  const ringY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const sync = () => setEnabled(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const onMove = (e) => {
      const target = e.target instanceof Element ? e.target : null;
      const insideBanner = Boolean(
        target?.closest('[aria-label="Available for freelance"]')
      );
      const interactiveEl = target?.closest(INTERACTIVE_SELECTOR);

      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      if (insideBanner) {
        setMode('default');
      } else if (target?.closest('input, textarea, select')) {
        setMode('text');
      } else if (interactiveEl) {
        setMode('interactive');
      } else {
        setMode('default');
      }
    };

    const onDown = () => {
      setPressed(true);
      setRippleKey((k) => k + 1);
    };
    const onUp = () => setPressed(false);
    const onLeave = () => {
      setVisible(false);
      setMode('default');
      setPressed(false);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mousedown', onDown, { passive: true });
    window.addEventListener('mouseup', onUp, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [enabled, mouseX, mouseY]);

  if (!enabled) return null;

  const size = mode === 'interactive' ? 44 : mode === 'text' ? 22 : 28;
  const radius = mode === 'interactive' ? 12 : 999;

  return (
    <div aria-hidden="true" className="fixed inset-0 pointer-events-none z-[9999]">
      {/* Click Ripple Pulse */}
      {rippleKey > 0 && (
        <motion.span
          key={rippleKey}
          style={{
            x: mouseX,
            y: mouseY,
            translateX: '-50%',
            translateY: '-50%',
          }}
          initial={{ width: 10, height: 10, opacity: 0.7 }}
          animate={{ width: 54, height: 54, opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed top-0 left-0 rounded-full border border-[#A8D672]"
        />
      )}

      {/* Morphing Outer Ring -> Precision Rounded Frame on Hover */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: size,
          height: mode === 'text' ? 26 : size,
          borderRadius: radius,
          rotate: mode === 'interactive' ? 45 : 0,
          scale: pressed ? 0.82 : 1,
          opacity: visible ? 1 : 0,
        }}
        transition={{
          type: 'spring',
          stiffness: 380,
          damping: 26,
          opacity: { duration: 0.14 },
        }}
        className={`fixed top-0 left-0 border transition-colors duration-200 ${
          mode === 'interactive'
            ? 'border-[#A8D672] bg-[#A8D672]/12'
            : mode === 'text'
            ? 'border-[#A8D672]/80 bg-transparent'
            : 'border-[#A8D672]/65 bg-transparent'
        }`}
      />

      {/* Zero-Lag Core Dot */}
      <motion.div
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: pressed ? 1.5 : mode === 'interactive' ? 0.75 : 1,
          opacity: visible && mode !== 'text' ? 1 : 0,
        }}
        transition={{ duration: 0.12 }}
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-[#A8D672]"
      />
    </div>
  );
};

export default CustomCursor;