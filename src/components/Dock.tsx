import { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform, MotionValue } from 'framer-motion';
import { useDesktopStore } from '../store/useDesktopStore';
import { User, FolderGit2, FileText, Mail, Terminal, Settings, Smile, Calculator, Music } from 'lucide-react';

const dockItems = [
  { id: 'about', name: 'About Me', icon: User, color: 'from-[#007AFF] to-[#5856D6]' },
  { id: 'projects', name: 'Projects', icon: FolderGit2, color: 'from-[#34C759] to-[#30D158]' },
  { id: 'resume', name: 'Resume', icon: FileText, color: 'from-[#FF9500] to-[#FF6B35]' },
  { id: 'contact', name: 'Contact', icon: Mail, color: 'from-[#FF2D55] to-[#FF6B81]' },
  { id: 'terminal', name: 'Terminal', icon: Terminal, color: 'from-[#5856D6] to-[#AF52DE]' },
  { id: 'music', name: 'Music', icon: Music, color: 'from-[#FC3C44] to-[#FB5C74]' },
  { id: 'settings', name: 'Settings', icon: Settings, color: 'from-[#8e8e93] to-[#c7c7cc]' },
  { id: 'minesweeper', name: 'Minesweeper', icon: Smile, color: 'from-[#FFCC00] to-[#FF9500]' },
  { id: 'calculator', name: 'Calculator', icon: Calculator, color: 'from-[#5AC8FA] to-[#007AFF]' },
];

interface DockIconProps {
  name: string;
  icon: any;
  color: string;
  isOpen: boolean;
  isActive: boolean;
  isBouncing: boolean;
  onClick: () => void;
  mouseX: MotionValue<number>;
}

const DockIcon = ({ name, icon: Icon, color, isOpen, isActive, isBouncing, onClick, mouseX }: DockIconProps) => {
  const ref = useRef<HTMLButtonElement>(null);

  const distance = useTransform(mouseX, (val: number) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  // Compact: 32px default, magnifies to 48px on hover
  const sizeTransform = useTransform(distance, [-100, 0, 100], [32, 48, 32]);
  const size = useSpring(sizeTransform, { mass: 0.1, stiffness: 220, damping: 14 });

  return (
    <div className="relative flex flex-col items-center group">
      {/* Tooltip */}
      <div className="absolute -top-7 scale-0 group-hover:scale-100 liquid-glass-subtle text-white text-[9px] px-2 py-0.5 rounded-md whitespace-nowrap transition-all duration-200 origin-bottom pointer-events-none font-medium z-50">
        {name}
      </div>

      {/* Icon button */}
      <motion.button
        ref={ref}
        onClick={onClick}
        style={{ width: size, height: size }}
        animate={isBouncing ? { y: [0, -12, 0, -6, 0, -3, 0] } : { y: 0 }}
        transition={isBouncing ? { duration: 1.0, ease: "easeInOut" } : { duration: 0.2 }}
        className={`rounded-[10px] flex items-center justify-center cursor-pointer bg-gradient-to-br ${color} ${
          isActive ? 'shadow-lg ring-2 ring-white/20' : 'active:scale-95'
        }`}
      >
        <Icon className="w-4 h-4 text-white drop-shadow-md" />
      </motion.button>

      {/* Running indicator dot */}
      {isOpen && (
        <div className={`w-[3px] h-[3px] rounded-full mt-0.5 transition-all duration-300 ${
          isActive ? 'bg-white shadow-[0_0_4px_rgba(255,255,255,0.6)]' : 'bg-white/40'
        }`} />
      )}
    </div>
  );
};

export const Dock = () => {
  const windows = useDesktopStore(s => s.windows);
  const openWindow = useDesktopStore(s => s.openWindow);
  const toggleMinimize = useDesktopStore(s => s.toggleMinimize);
  const focusWindow = useDesktopStore(s => s.focusWindow);
  const activeWindowId = useDesktopStore(s => s.activeWindowId);

  const [bouncingId, setBouncingId] = useState<string | null>(null);
  const [hovered, setHovered] = useState(false);
  const mouseX = useMotionValue(Infinity);

  // Auto-hide when any window is focused
  const hasActiveWindow = activeWindowId
    ? windows[activeWindowId]?.isOpen && !windows[activeWindowId]?.isMinimized
    : false;

  const shouldAutoHide = hasActiveWindow && !hovered;

  const handleClick = (id: string) => {
    const w = windows[id];
    if (!w) return;
    if (!w.isOpen) {
      setBouncingId(id);
      setTimeout(() => {
        openWindow(id);
        setBouncingId(null);
      }, 1000);
      return;
    }
    if (activeWindowId === id && !w.isMinimized) {
      toggleMinimize(id);
      return;
    }
    focusWindow(id);
  };

  return (
    <>
      {/* Full-width invisible hover trigger zone fixed at very bottom — always receives pointer events */}
      <div
        className="fixed bottom-0 left-0 w-full z-[9998]"
        style={{ height: '12px', pointerEvents: 'auto' }}
        onMouseEnter={() => setHovered(true)}
      />

      {/* Dock container */}
      <div
        className="fixed bottom-0 left-1/2 -translate-x-1/2 z-[9999] flex flex-col items-center"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{ pointerEvents: shouldAutoHide ? 'none' : 'auto' }}
      >
        <motion.div
          initial={false}
          animate={{
            y: shouldAutoHide ? 70 : 0,
            opacity: shouldAutoHide ? 0 : 1,
          }}
          transition={{ duration: 0.25, ease: [0.25, 0.8, 0.25, 1] }}
          onMouseMove={(e) => mouseX.set(e.clientX)}
          onMouseLeave={() => mouseX.set(Infinity)}
          className="dock-container rounded-2xl px-2 py-1.5 flex items-end gap-1 mb-1.5"
          style={{ pointerEvents: 'auto' }}
        >
          {dockItems.map((item) => {
            const w = windows[item.id];
            const isOpen = w?.isOpen;
            const isActive = activeWindowId === item.id && isOpen;
            const isBouncing = bouncingId === item.id;

            return (
              <DockIcon
                key={item.id}
                name={item.name}
                icon={item.icon}
                color={item.color}
                isOpen={isOpen}
                isActive={isActive}
                isBouncing={isBouncing}
                onClick={() => handleClick(item.id)}
                mouseX={mouseX}
              />
            );
          })}
        </motion.div>
      </div>
    </>
  );
};
