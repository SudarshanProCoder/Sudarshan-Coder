import { create } from 'zustand';

export interface WindowState {
  id: string;
  title: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  x: number;
  y: number;
  width: number;
  height: number;
  icon: string;
}

interface DesktopStore {
  windows: Record<string, WindowState>;
  activeWindowId: string | null;
  isActivitiesOpen: boolean;
  isSearchOpen: boolean;
  maxZIndex: number;

  // System State & Settings
  systemState: 'booting' | 'locked' | 'desktop';
  wallpaper: string;
  accentColor: string;
  brightness: number;
  volume: number;
  wifiName: string;
  batteryLevel: number;
  isBatteryCharging: boolean;

  openWindow: (id: string) => void;
  closeWindow: (id: string) => void;
  toggleMinimize: (id: string) => void;
  toggleMaximize: (id: string) => void;
  focusWindow: (id: string) => void;
  updateWindowPosition: (id: string, x: number, y: number) => void;
  updateWindowSize: (id: string, w: number, h: number, x: number, y: number) => void;
  setActivitiesOpen: (open: boolean) => void;
  toggleActivities: () => void;
  setSearchOpen: (open: boolean) => void;
  setSystemState: (state: 'booting' | 'locked' | 'desktop') => void;

  // Setters for Settings
  setWallpaper: (wp: string) => void;
  setAccentColor: (color: string) => void;
  setBrightness: (b: number) => void;
  setVolume: (v: number) => void;
  setWifiName: (wifi: string) => void;
  setBatteryStatus: (level: number, charging: boolean) => void;
  restartSystem: () => void;
}

const defaultWindows: Record<string, WindowState> = {
  about: { id: 'about', title: 'About Me', isOpen: false, isMinimized: false, isMaximized: false, zIndex: 1, x: 80, y: 50, width: 660, height: 540, icon: 'user' },
  projects: { id: 'projects', title: 'Projects', isOpen: false, isMinimized: false, isMaximized: false, zIndex: 1, x: 120, y: 80, width: 840, height: 580, icon: 'folder' },
  resume: { id: 'resume', title: 'Resume', isOpen: false, isMinimized: false, isMaximized: false, zIndex: 1, x: 160, y: 60, width: 740, height: 560, icon: 'file' },
  contact: { id: 'contact', title: 'Contact', isOpen: false, isMinimized: false, isMaximized: false, zIndex: 1, x: 200, y: 100, width: 560, height: 520, icon: 'mail' },
  terminal: { id: 'terminal', title: 'Terminal', isOpen: false, isMinimized: false, isMaximized: false, zIndex: 1, x: 240, y: 90, width: 760, height: 500, icon: 'terminal' },
  settings: { id: 'settings', title: 'Settings', isOpen: false, isMinimized: false, isMaximized: false, zIndex: 1, x: 280, y: 120, width: 620, height: 480, icon: 'settings' },
  minesweeper: { id: 'minesweeper', title: 'Minesweeper', isOpen: false, isMinimized: false, isMaximized: false, zIndex: 1, x: 320, y: 70, width: 340, height: 440, icon: 'smile' },
  calculator: { id: 'calculator', title: 'Calculator', isOpen: false, isMinimized: false, isMaximized: false, zIndex: 1, x: 360, y: 110, width: 300, height: 420, icon: 'calculator' },
  music: { id: 'music', title: 'Music', isOpen: false, isMinimized: false, isMaximized: false, zIndex: 1, x: 100, y: 60, width: 820, height: 560, icon: 'music' },
};

export const useDesktopStore = create<DesktopStore>((set, get) => ({
  windows: defaultWindows,
  activeWindowId: null,
  isActivitiesOpen: false,
  isSearchOpen: false,
  maxZIndex: 10,

  // System State & Settings default state
  systemState: 'booting',
  wallpaper: '/wallpaper.jpg',
  accentColor: 'blue',
  brightness: 100,
  volume: 75,
  wifiName: 'Sudarshan_5G_HighSpeed',
  batteryLevel: 90,
  isBatteryCharging: true,

  openWindow: (id) => {
    const { windows, maxZIndex } = get();
    const w = windows[id];
    if (!w) return;
    const z = maxZIndex + 1;
    set({
      windows: { ...windows, [id]: { ...w, isOpen: true, isMinimized: false, zIndex: z } },
      activeWindowId: id,
      maxZIndex: z,
      isActivitiesOpen: false,
      isSearchOpen: false,
    });
  },

  closeWindow: (id) => {
    const { windows, activeWindowId } = get();
    const w = windows[id];
    if (!w) return;
    let nextActive = activeWindowId;
    if (activeWindowId === id) {
      const others = Object.values(windows).filter(o => o.isOpen && o.id !== id && !o.isMinimized).sort((a, b) => b.zIndex - a.zIndex);
      nextActive = others.length > 0 ? others[0].id : null;
    }
    set({ windows: { ...windows, [id]: { ...w, isOpen: false, isMinimized: false } }, activeWindowId: nextActive });
  },

  toggleMinimize: (id) => {
    const { windows, activeWindowId } = get();
    const w = windows[id];
    if (!w) return;
    const willMinimize = !w.isMinimized;
    let nextActive = activeWindowId;
    if (willMinimize && activeWindowId === id) {
      const others = Object.values(windows).filter(o => o.isOpen && o.id !== id && !o.isMinimized).sort((a, b) => b.zIndex - a.zIndex);
      nextActive = others.length > 0 ? others[0].id : null;
    } else if (!willMinimize) {
      nextActive = id;
    }
    set({ windows: { ...windows, [id]: { ...w, isMinimized: willMinimize } }, activeWindowId: nextActive });
  },

  toggleMaximize: (id) => {
    const { windows, maxZIndex } = get();
    const w = windows[id];
    if (!w) return;
    const z = maxZIndex + 1;
    set({ windows: { ...windows, [id]: { ...w, isMaximized: !w.isMaximized, zIndex: z } }, activeWindowId: id, maxZIndex: z });
  },

  focusWindow: (id) => {
    const { windows, activeWindowId, maxZIndex } = get();
    const w = windows[id];
    if (!w || !w.isOpen) return;
    if (activeWindowId === id && w.zIndex === maxZIndex) return;
    const z = maxZIndex + 1;
    set({ windows: { ...windows, [id]: { ...w, isMinimized: false, zIndex: z } }, activeWindowId: id, maxZIndex: z });
  },

  updateWindowPosition: (id, x, y) => {
    const { windows } = get();
    const w = windows[id];
    if (!w) return;
    set({ windows: { ...windows, [id]: { ...w, x, y } } });
  },

  updateWindowSize: (id, width, height, x, y) => {
    const { windows } = get();
    const w = windows[id];
    if (!w) return;
    set({ windows: { ...windows, [id]: { ...w, width, height, x, y } } });
  },

  setActivitiesOpen: (open) => set({ isActivitiesOpen: open, isSearchOpen: false }),
  toggleActivities: () => set(s => ({ isActivitiesOpen: !s.isActivitiesOpen, isSearchOpen: false })),
  setSearchOpen: (open) => set({ isSearchOpen: open, isActivitiesOpen: false }),
  setSystemState: (state) => set({ systemState: state }),

  // Setters for Settings
  setWallpaper: (wp) => set({ wallpaper: wp }),
  setAccentColor: (color) => set({ accentColor: color }),
  setBrightness: (b) => set({ brightness: b }),
  setVolume: (v) => set({ volume: v }),
  setWifiName: (wifi) => set({ wifiName: wifi }),
  setBatteryStatus: (level, charging) => set({ batteryLevel: level, isBatteryCharging: charging }),

  restartSystem: () => {
    // Reset all windows
    const resetWins = { ...defaultWindows };
    set({
      systemState: 'booting',
      windows: resetWins,
      activeWindowId: null,
      isActivitiesOpen: false,
      isSearchOpen: false,
    });
  },
}));
