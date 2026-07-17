import { useEffect, useState, useRef } from 'react';
import { useDesktopStore } from '../store/useDesktopStore';
import { Search, User, FolderGit2, FileText, Mail, Terminal, Settings, Smile, Calculator, Music } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const apps = [
  { id: 'about', name: 'About Me', desc: 'Sudarshan\'s Profile, skills, and bio', icon: User, color: 'text-[#007AFF]' },
  { id: 'projects', name: 'Projects', desc: 'Interactive grid of portfolio projects', icon: FolderGit2, color: 'text-[#34C759]' },
  { id: 'resume', name: 'Resume', desc: 'Sudarshan Date\'s professional CV', icon: FileText, color: 'text-[#FF9500]' },
  { id: 'contact', name: 'Contact', desc: 'Send an email or message to Sudarshan', icon: Mail, color: 'text-[#FF2D55]' },
  { id: 'terminal', name: 'Terminal', desc: 'Neofetch-style interactive shell', icon: Terminal, color: 'text-[#5856D6]' },
  { id: 'settings', name: 'Settings', desc: 'Customize wallpaper, accent, and systems', icon: Settings, color: 'text-[#8e8e93]' },
  { id: 'minesweeper', name: 'Minesweeper', desc: 'Retro minesweeper puzzle game', icon: Smile, color: 'text-[#FFCC00]' },
  { id: 'calculator', name: 'Calculator', desc: 'Neumorphic standard calculator tool', icon: Calculator, color: 'text-[#5AC8FA]' },
  { id: 'music', name: 'Music', desc: 'Apple Music-style player with local tracks', icon: Music, color: 'text-[#FC3C44]' },
];

export const SpotlightSearch = () => {
  const isOpen = useDesktopStore(s => s.isSearchOpen);
  const setSearchOpen = useDesktopStore(s => s.setSearchOpen);
  const openWindow = useDesktopStore(s => s.openWindow);
  
  const [query, setQuery] = useState('');
  const [index, setIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeys = (e: KeyboardEvent) => {
      // Toggle Ctrl + Space
      if (e.ctrlKey && e.code === 'Space') {
        e.preventDefault();
        setSearchOpen(!useDesktopStore.getState().isSearchOpen);
        setQuery('');
        setIndex(0);
        return;
      }

      if (!useDesktopStore.getState().isSearchOpen) return;

      if (e.key === 'Escape') {
        setSearchOpen(false);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setIndex(i => (i + 1) % filtered.length);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setIndex(i => (i - 1 + filtered.length) % filtered.length);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filtered[index]) {
          openWindow(filtered[index].id);
          setSearchOpen(false);
        }
      }
    };

    window.addEventListener('keydown', handleKeys);
    return () => window.removeEventListener('keydown', handleKeys);
  }, [query, index]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  const filtered = apps.filter(app =>
    app.name.toLowerCase().includes(query.toLowerCase()) ||
    app.desc.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    setIndex(0);
  }, [query]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div
        className="absolute inset-0 bg-black/30 backdrop-blur-md z-[10000] flex items-start justify-center pt-[15vh] select-none"
        onClick={() => setSearchOpen(false)}
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: -20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: -20 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          onClick={e => e.stopPropagation()}
          className="w-[500px] rounded-2xl border border-white/15 liquid-glass-dark overflow-hidden flex flex-col shadow-2xl"
        >
          {/* Input field */}
          <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10">
            <Search size={18} className="text-white/40 shrink-0" />
            <input
              ref={inputRef}
              type="text"
              placeholder="Search apps, files, controls... (e.g. Settings)"
              value={query}
              onChange={e => setQuery(e.target.value)}
              className="bg-transparent border-none outline-none w-full text-[14px] text-white placeholder-white/35 font-medium select-text"
            />
            <span className="text-[9px] bg-white/10 text-white/55 px-1.5 py-0.5 rounded font-mono font-bold select-none border border-white/5 shadow-sm">ESC</span>
          </div>

          {/* Results List */}
          {filtered.length > 0 ? (
            <div className="p-2 max-h-[300px] overflow-auto flex flex-col gap-0.5">
              {filtered.map((app, idx) => {
                const isSelected = idx === index;
                const Icon = app.icon;

                return (
                  <button
                    key={app.id}
                    onClick={() => {
                      openWindow(app.id);
                      setSearchOpen(false);
                    }}
                    onMouseEnter={() => setIndex(idx)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-gradient-to-r from-[#007AFF] to-[#5856D6] text-white shadow-md'
                        : 'hover:bg-white/5 text-white/75 hover:text-white'
                    }`}
                  >
                    <div className={`p-2 rounded-xl shrink-0 ${isSelected ? 'bg-white/15' : 'bg-white/5'} transition-colors`}>
                      <Icon size={18} className={isSelected ? 'text-white' : app.color} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-[12.5px] font-bold tracking-wide truncate">{app.name}</div>
                      <div className={`text-[10px] truncate ${isSelected ? 'text-white/70' : 'text-white/45'}`}>
                        {app.desc}
                      </div>
                    </div>
                    {isSelected && (
                      <span className="text-[10.5px] font-bold bg-white/20 text-white px-2 py-0.5 rounded-md flex items-center justify-center font-mono">
                        ⏎
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="py-8 text-center text-[12px] text-white/40 font-medium">
              No matching applications found
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
