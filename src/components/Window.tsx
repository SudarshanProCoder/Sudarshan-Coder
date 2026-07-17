import { useState, useEffect, useCallback } from 'react';
import { Rnd } from 'react-rnd';
import { X, Minus, Square } from 'lucide-react';
import { useDesktopStore } from '../store/useDesktopStore';
import type { WindowState } from '../store/useDesktopStore';

import { AboutApp } from './apps/AboutApp';
import { ProjectsApp } from './apps/ProjectsApp';
import { ResumeApp } from './apps/ResumeApp';
import { ContactApp } from './apps/ContactApp';
import { TerminalApp } from './apps/TerminalApp';
import { SettingsApp } from './apps/SettingsApp';
import { MinesweeperApp } from './apps/MinesweeperApp';
import { CalculatorApp } from './apps/CalculatorApp';
import { MusicApp } from './apps/MusicApp';

const getAppContent = (id: string) => {
  switch (id) {
    case 'about': return <AboutApp />;
    case 'projects': return <ProjectsApp />;
    case 'resume': return <ResumeApp />;
    case 'contact': return <ContactApp />;
    case 'terminal': return <TerminalApp />;
    case 'settings': return <SettingsApp />;
    case 'minesweeper': return <MinesweeperApp />;
    case 'calculator': return <CalculatorApp />;
    case 'music': return <MusicApp />;
    default: return <div className="p-6 text-white/60">Unknown application</div>;
  }
};

const Window = ({ ws }: { ws: WindowState }) => {
  const focusWindow = useDesktopStore(s => s.focusWindow);
  const closeWindow = useDesktopStore(s => s.closeWindow);
  const toggleMinimize = useDesktopStore(s => s.toggleMinimize);
  const toggleMaximize = useDesktopStore(s => s.toggleMaximize);
  const updateWindowPosition = useDesktopStore(s => s.updateWindowPosition);
  const updateWindowSize = useDesktopStore(s => s.updateWindowSize);
  const activeWindowId = useDesktopStore(s => s.activeWindowId);
  const isActivitiesOpen = useDesktopStore(s => s.isActivitiesOpen);
  const windows = useDesktopStore(s => s.windows);

  const [vp, setVp] = useState({ w: window.innerWidth, h: window.innerHeight });
  const isFocused = activeWindowId === ws.id && !isActivitiesOpen;

  useEffect(() => {
    const onResize = () => setVp({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const handleDragStop = useCallback((_: any, d: { x: number; y: number }) => {
    if (!ws.isMaximized && !isActivitiesOpen) {
      updateWindowPosition(ws.id, d.x, d.y);
    }
  }, [ws.id, ws.isMaximized, isActivitiesOpen, updateWindowPosition]);

  const handleResizeStop = useCallback((_: any, __: any, ref: HTMLElement, ___: any, pos: { x: number; y: number }) => {
    if (!ws.isMaximized && !isActivitiesOpen) {
      updateWindowSize(ws.id, ref.offsetWidth, ref.offsetHeight, pos.x, pos.y);
    }
  }, [ws.id, ws.isMaximized, isActivitiesOpen, updateWindowSize]);

  if (!ws.isOpen || (ws.isMinimized && !isActivitiesOpen)) return null;

  // Activities grid layout calculation
  const openWins = Object.values(windows).filter(w => w.isOpen).sort((a, b) => a.id.localeCompare(b.id));
  const idx = openWins.findIndex(w => w.id === ws.id);
  const total = openWins.length;
  const cols = Math.ceil(Math.sqrt(total));
  const rows = Math.ceil(total / cols);
  const pad = 40;
  const areaW = vp.w - pad * 2;
  const areaH = vp.h - 32 - 100 - pad * 2;
  const cellW = (areaW - pad * (cols - 1)) / cols;
  const cellH = (areaH - pad * (rows - 1)) / rows;
  const col = idx % cols;
  const row = Math.floor(idx / cols);
  const gridX = pad + col * (cellW + pad);
  const gridY = 32 + pad + 30 + row * (cellH + pad);
  const sx = cellW / ws.width;
  const sy = cellH / ws.height;
  const actScale = Math.min(sx, sy, 0.55);

  const posX = isActivitiesOpen ? gridX + (cellW - ws.width * actScale) / 2 : ws.isMaximized ? 0 : ws.x;
  const posY = isActivitiesOpen ? gridY + (cellH - ws.height * actScale) / 2 : ws.isMaximized ? 32 : ws.y;
  const sizeW = ws.isMaximized && !isActivitiesOpen ? vp.w : ws.width;
  const sizeH = ws.isMaximized && !isActivitiesOpen ? vp.h - 32 : ws.height;

  const isDraggable = !ws.isMaximized && !isActivitiesOpen;

  return (
    <Rnd
      size={{ width: sizeW, height: sizeH }}
      position={{ x: posX, y: posY }}
      onDragStop={handleDragStop}
      onResizeStop={handleResizeStop}
      dragHandleClassName="window-drag-handle"
      minWidth={300}
      minHeight={200}
      disableDragging={!isDraggable}
      enableResizing={isDraggable}
      style={{
        zIndex: isActivitiesOpen ? 100 + ws.zIndex : ws.zIndex,
      }}
      onMouseDown={() => {
        if (!isActivitiesOpen) focusWindow(ws.id);
      }}
    >
      <div
        onClick={() => {
          if (isActivitiesOpen) {
            useDesktopStore.getState().setActivitiesOpen(false);
            focusWindow(ws.id);
          }
        }}
        className={`w-full h-full rounded-[14px] overflow-hidden flex flex-col window-container ${isFocused ? 'focused' : 'unfocused'} ${
          isActivitiesOpen ? 'cursor-pointer ring-1 ring-white/10 hover:ring-[#007AFF]/50' : ''
        }`}
        style={
          isActivitiesOpen
            ? {
                transformOrigin: 'top left',
                transform: `scale(${actScale})`,
                transition: 'transform 0.4s cubic-bezier(0.25,0.8,0.25,1)',
              }
            : undefined
        }
      >
        {/* Title bar — DRAG HANDLE */}
        <div
          className={`window-drag-handle h-10 flex items-center justify-between px-3.5 select-none window-titlebar border-b border-white/5 shrink-0 ${
            isFocused ? 'text-white' : 'text-white/40'
          }`}
          style={{ cursor: isDraggable ? 'grab' : 'default' }}
          onDoubleClick={() => {
            if (!isActivitiesOpen) toggleMaximize(ws.id);
          }}
        >
          {/* macOS traffic lights */}
          {!isActivitiesOpen && (
            <div className="flex items-center gap-2 mr-3">
              <button
                onMouseDown={e => e.stopPropagation()}
                onClick={e => { e.stopPropagation(); closeWindow(ws.id); }}
                className="w-3 h-3 rounded-full bg-[#FF5F57] hover:brightness-90 active:brightness-75 cursor-pointer transition-all flex items-center justify-center group"
              >
                <X size={7} className="text-[#4a0002] opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
              <button
                onMouseDown={e => e.stopPropagation()}
                onClick={e => { e.stopPropagation(); toggleMinimize(ws.id); }}
                className="w-3 h-3 rounded-full bg-[#FEBC2E] hover:brightness-90 active:brightness-75 cursor-pointer transition-all flex items-center justify-center group"
              >
                <Minus size={7} className="text-[#5a3d00] opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
              <button
                onMouseDown={e => e.stopPropagation()}
                onClick={e => { e.stopPropagation(); toggleMaximize(ws.id); }}
                className="w-3 h-3 rounded-full bg-[#28C840] hover:brightness-90 active:brightness-75 cursor-pointer transition-all flex items-center justify-center group"
              >
                <Square size={6} className="text-[#0a3a12] opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            </div>
          )}
          <span className="flex-1 text-center text-[12px] font-semibold tracking-wide truncate">{ws.title}</span>
          {!isActivitiesOpen && <div className="w-[60px]" />}
        </div>

        {/* Content — min-h-0 is critical for flex child overflow scroll */}
        <div className="flex-1 min-h-0 overflow-auto bg-[#1c1c1e]/95 relative">
          {isActivitiesOpen && <div className="absolute inset-0 z-50" />}
          {getAppContent(ws.id)}
        </div>
      </div>
    </Rnd>
  );
};

export const WindowManager = () => {
  const windows = useDesktopStore(s => s.windows);
  return (
    <div
      className="absolute inset-0 top-8 z-10"
      style={{ pointerEvents: 'none' }}
    >
      {Object.values(windows).map(w => (
        <div key={w.id} style={{ pointerEvents: w.isOpen ? 'auto' : 'none' }}>
          <Window ws={w} />
        </div>
      ))}
    </div>
  );
};
