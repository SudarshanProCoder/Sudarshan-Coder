import { useEffect, useState } from 'react';
import { useDesktopStore } from '../store/useDesktopStore';
import { motion } from 'framer-motion';

export const BootScreen = () => {
  const setSystemState = useDesktopStore(s => s.setSystemState);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let p = 0;
    const interval = setInterval(() => {
      p += Math.random() * 8 + 3;
      if (p >= 100) {
        p = 100;
        clearInterval(interval);
        setTimeout(() => {
          setSystemState('locked');
        }, 350);
      }
      setProgress(Math.min(p, 100));
    }, 100);

    return () => clearInterval(interval);
  }, [setSystemState]);

  return (
    <div className="absolute inset-0 bg-[#000000] flex flex-col items-center justify-center z-[200000] select-none">
      {/* Apple Logo SVG */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="mb-14"
      >
        <img
          src="/apple.png"
          alt="Logo"
          className="w-[60px] h-[60px] object-contain drop-shadow-[0_2px_10px_rgba(255,255,255,0.15)] select-none pointer-events-none"
          draggable={false}
        />
      </motion.div>

      {/* Progress Loading Bar */}
      <div className="w-[140px] h-[3px] bg-white/15 rounded-full overflow-hidden relative">
        <div
          className="h-full bg-white transition-all duration-150 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
};
