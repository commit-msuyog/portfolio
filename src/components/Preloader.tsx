import { useEffect, useState } from 'react';
import { AnimatePresence, animate, motion } from 'motion/react';

export default function Preloader() {
  const [visible, setVisible] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!visible) return;
    document.body.style.overflow = 'hidden';

    const controls = animate(0, 100, {
      duration: 1.05,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => setCount(Math.round(v)),
      onComplete: () => {
        setTimeout(() => {
          setVisible(false);
          document.body.style.overflow = '';
        }, 120);
      },
    });

    return () => {
      controls.stop();
      document.body.style.overflow = '';
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          aria-hidden="true"
          exit={{ y: '-100%', transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] } }}
          className="fixed inset-0 z-[10000] flex flex-col justify-between bg-[#FFFBF2] p-6 text-[#1A1917] sm:p-10"
          style={{
            backgroundImage: 'radial-gradient(#E5DEC9 1.5px, transparent 1.5px)',
            backgroundSize: '26px 26px',
          }}
        >
          <div className="flex items-center justify-between font-mono text-xs font-bold uppercase tracking-wider">
            <span className="inline-flex items-center gap-2 rounded-full border-2 border-[#1A1917] bg-white px-3.5 py-1.5 shadow-[3px_3px_0px_#1A1917]">
              <span className="h-2.5 w-2.5 rounded-full border border-[#1A1917] bg-[#B8F255]" />
              suyog.verma
            </span>
            <span className="rounded-lg border-2 border-[#1A1917] bg-[#FFE066] px-3 py-1 shadow-[3px_3px_0px_#1A1917]">
              Portfolio '25
            </span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="inline-flex items-center gap-2 self-start rounded-xl border-2 border-[#1A1917] bg-[#D8C7FF] px-4 py-2 font-mono text-xs font-bold uppercase shadow-[3px_3px_0px_#1A1917]">
              <span>Warming up the lab...</span>
            </div>
            <span className="font-display text-[clamp(5.5rem,22vw,16rem)] font-bold leading-[0.82] tabular-nums tracking-tight text-[#1A1917]">
              {String(count).padStart(3, '0')}
            </span>
          </div>

          <div className="w-full overflow-hidden rounded-full border-2 border-[#1A1917] bg-white h-4 shadow-[3px_3px_0px_#1A1917]">
            <div
              className="h-full transition-all duration-75"
              style={{
                width: `${count}%`,
                background: 'linear-gradient(90deg, #FF5C35, #FFE066, #B8F255, #2E5BFF)',
              }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
