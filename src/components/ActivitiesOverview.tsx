import { useEffect, useState } from 'react';
import { useDesktopStore } from '../store/useDesktopStore';
import { Search } from 'lucide-react';
import { motion } from 'framer-motion';

export const ActivitiesOverview = () => {
  const isOpen = useDesktopStore(s => s.isActivitiesOpen);
  const setOpen = useDesktopStore(s => s.setActivitiesOpen);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Meta' || (e.altKey && e.key.toLowerCase() === 'a')) {
        e.preventDefault();
        useDesktopStore.getState().toggleActivities();
      }
      if (e.key === 'Escape' && useDesktopStore.getState().isActivitiesOpen) setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [setOpen]);

  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      onClick={() => setOpen(false)}
      className="absolute inset-0 top-8 bg-black/50 backdrop-blur-2xl z-20 flex flex-col items-center select-none"
    >
      {/* Search */}
      <div onClick={e => e.stopPropagation()} className="w-[380px] mt-8 relative z-30">
        <div className="liquid-glass flex items-center rounded-full px-4 py-2 text-white focus-within:ring-2 focus-within:ring-[#007AFF] transition-all">
          <Search size={15} className="text-white/35 mr-2.5" />
          <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="bg-transparent border-none outline-none w-full text-[12px] placeholder-white/35 text-white font-medium"
            autoFocus
          />
        </div>
      </div>

      {/* Hint */}
      <div className="absolute bottom-24 text-white/25 text-[11px] pointer-events-none font-medium">
        Click a window to focus · Press Escape to exit
      </div>
    </motion.div>
  );
};
