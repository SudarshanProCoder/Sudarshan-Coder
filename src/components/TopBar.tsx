import { useState, useEffect, useRef } from 'react';
import { useDesktopStore } from '../store/useDesktopStore';
import { Wifi, Volume2, Battery, ChevronDown, Sun, Settings, Power } from 'lucide-react';

export const TopBar = () => {
  const toggleActivities = useDesktopStore(s => s.toggleActivities);
  const isActivitiesOpen = useDesktopStore(s => s.isActivitiesOpen);
  const setSearchOpen = useDesktopStore(s => s.setSearchOpen);
  const openWindow = useDesktopStore(s => s.openWindow);
  
  // Connect system settings
  const {
    brightness, setBrightness,
    volume, setVolume,
    wifiName,
    batteryLevel, isBatteryCharging, setBatteryStatus
  } = useDesktopStore();

  const [time, setTime] = useState('');
  const [trayOpen, setTrayOpen] = useState(false);
  const trayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tick = () => {
      const d = new Date();
      const wk = d.toLocaleDateString('en-US', { weekday: 'short' });
      const day = d.getDate();
      const mon = d.toLocaleDateString('en-US', { month: 'short' });
      const t = d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
      setTime(`${wk} ${day} ${mon}  ${t}`);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  // Sync battery state from browser API if available
  useEffect(() => {
    if ('getBattery' in navigator) {
      (navigator as any).getBattery().then((batt: any) => {
        const update = () => {
          setBatteryStatus(Math.round(batt.level * 100), batt.charging);
        };
        update();
        batt.addEventListener('levelchange', update);
        batt.addEventListener('chargingchange', update);
        return () => {
          batt.removeEventListener('levelchange', update);
          batt.removeEventListener('chargingchange', update);
        };
      });
    }
  }, [setBatteryStatus]);

  // Click outside listener for quick tray
  useEffect(() => {
    const clickOutside = (e: MouseEvent) => {
      if (trayOpen && trayRef.current && !trayRef.current.contains(e.target as Node)) {
        setTrayOpen(false);
      }
    };
    document.addEventListener('mousedown', clickOutside);
    return () => document.removeEventListener('mousedown', clickOutside);
  }, [trayOpen]);

  return (
    <div className="topbar-glass h-8 w-full border-b border-white/5 flex items-center justify-between px-5 text-[12.5px] font-medium text-white/85 select-none z-[9999] relative">
      {/* Left */}
      <div className="flex items-center gap-4">
        <button
          onClick={toggleActivities}
          className={`px-3 py-0.5 rounded-md transition-all duration-200 cursor-pointer text-[12px] font-semibold ${
            isActivitiesOpen ? 'bg-white/15 text-white' : 'hover:bg-white/8 active:bg-white/12'
          }`}
        >
          Activities
        </button>
        <button
          onClick={() => setSearchOpen(true)}
          className="text-white/40 hover:text-white transition-colors cursor-pointer text-[11.5px] font-medium flex items-center gap-1.5 bg-white/5 border border-white/5 hover:border-white/10 px-2 py-0.5 rounded"
        >
          <span>Search</span>
          <span className="text-[9px] bg-white/10 px-1 rounded text-white/60 font-bold border border-white/5 font-mono">Ctrl+Space</span>
        </button>
      </div>

      {/* Center */}
      <div className="absolute left-1/2 -translate-x-1/2 pointer-events-none font-semibold tracking-wide text-[12.5px]">
        {time}
      </div>

      {/* Right */}
      <div className="relative" ref={trayRef}>
        <div
          onClick={() => setTrayOpen(!trayOpen)}
          className={`flex items-center gap-2.5 px-3 py-0.5 rounded-md cursor-pointer transition-all ${
            trayOpen ? 'bg-white/15 text-white' : 'hover:bg-white/8 active:bg-white/12'
          }`}
        >
          <Wifi size={13} className="opacity-80" />
          <Volume2 size={13} className="opacity-80" />
          <div className="flex items-center gap-1">
            <Battery size={13} className={isBatteryCharging ? 'text-[#30D158]' : 'opacity-80'} />
            <span className="text-[10px] opacity-75">{batteryLevel}%</span>
          </div>
          <ChevronDown size={10} className="opacity-50" />
        </div>

        {/* Quick Settings System Dropdown Tray */}
        {trayOpen && (
          <div className="absolute right-0 mt-2 w-[270px] rounded-2xl border border-white/15 liquid-glass-dark p-4 shadow-2xl z-[10000] flex flex-col gap-4 text-white">
            {/* Battery & Wifi Status line */}
            <div className="flex items-center justify-between border-b border-white/5 pb-2">
              <div className="flex items-center gap-2">
                <Wifi size={14} className="text-[#30D158]" />
                <span className="text-[11.5px] font-bold truncate max-w-[130px]">{wifiName}</span>
              </div>
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-white/70">
                <Battery size={14} className={isBatteryCharging ? 'text-[#30D158]' : 'text-white/60'} />
                <span>{batteryLevel}%</span>
                {isBatteryCharging && <span className="text-[8px] bg-[#30D158]/20 text-[#30D158] px-1 rounded">Charging</span>}
              </div>
            </div>

            {/* Brightness Slider */}
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between text-[11px] font-semibold text-white/65">
                <span className="flex items-center gap-1"><Sun size={12} />Brightness</span>
                <span>{brightness}%</span>
              </div>
              <input
                type="range" min="20" max="100"
                value={brightness} onChange={e => setBrightness(Number(e.target.value))}
                className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#007AFF]"
              />
            </div>

            {/* Volume Slider */}
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between text-[11px] font-semibold text-white/65">
                <span className="flex items-center gap-1"><Volume2 size={12} />Volume</span>
                <span>{volume}%</span>
              </div>
              <input
                type="range" min="0" max="100"
                value={volume} onChange={e => setVolume(Number(e.target.value))}
                className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#007AFF]"
              />
            </div>

            {/* Actions Grid */}
            <div className="grid grid-cols-2 gap-2 mt-1">
              <button
                onClick={() => {
                  openWindow('settings');
                  setTrayOpen(false);
                }}
                className="flex items-center justify-center gap-1.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-[11px] font-bold border border-white/5 transition-all cursor-pointer"
              >
                <Settings size={12} />
                <span>Settings</span>
              </button>
              <button
                onClick={() => {
                  alert('Shutting down SudarshanOS... (Simulation)');
                  setTrayOpen(false);
                }}
                className="flex items-center justify-center gap-1.5 py-2 rounded-xl bg-[#FF453A]/10 hover:bg-[#FF453A]/20 text-[#FF453A] text-[11px] font-bold border border-[#FF453A]/15 transition-all cursor-pointer"
              >
                <Power size={12} />
                <span>Power Off</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
