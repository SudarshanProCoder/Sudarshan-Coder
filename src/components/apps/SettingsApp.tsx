import { useDesktopStore } from '../../store/useDesktopStore';
import { Palette, Image as ImageIcon, Volume2, Sun, Wifi, Battery } from 'lucide-react';

const wallpapers = [
  { id: '/wallpaper.jpg', label: 'Mars Red (Default)', thumb: '/wallpaper.jpg' },
  { id: 'grad-blue', label: 'Aurora Blue', css: 'bg-gradient-to-br from-[#0c0c18] via-[#0f0f1a] to-[#0a0a12]' },
  { id: 'grad-sunset', label: 'Sunset Glow', css: 'bg-gradient-to-br from-[#12071f] via-[#240d1a] to-[#07050f]' },
];

const accents = [
  { id: 'blue', color: 'bg-[#007AFF]' },
  { id: 'green', color: 'bg-[#30D158]' },
  { id: 'orange', color: 'bg-[#FF9500]' },
  { id: 'pink', color: 'bg-[#FF2D55]' },
  { id: 'purple', color: 'bg-[#BF5AF2]' },
  { id: 'teal', color: 'bg-[#64D2FF]' },
];

export const SettingsApp = () => {
  const {
    wallpaper, setWallpaper,
    accentColor, setAccentColor,
    brightness, setBrightness,
    volume, setVolume,
    wifiName, setWifiName,
    batteryLevel, isBatteryCharging, setBatteryStatus
  } = useDesktopStore();

  return (
    <div className="h-full flex text-white bg-[#1c1c1e] select-text">
      {/* Settings Navigation */}
      <div className="w-[180px] bg-[#252528] border-r border-white/5 flex flex-col p-3 gap-1 text-[12px] font-medium shrink-0">
        <span className="text-[10px] text-white/30 font-bold uppercase tracking-wider px-2 py-1.5">Settings</span>
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 text-white">
          <Palette size={14} className="text-[#007AFF]" />
          <span>Appearance</span>
        </div>
      </div>

      {/* Main settings panel */}
      <div className="flex-1 overflow-auto p-5 flex flex-col gap-6">
        {/* Wallpapers */}
        <div>
          <h3 className="text-[12px] font-bold text-white/40 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
            <ImageIcon size={13} />
            <span>Desktop Wallpaper</span>
          </h3>
          <div className="grid grid-cols-3 gap-3">
            {wallpapers.map(wp => (
              <button
                key={wp.id}
                onClick={() => setWallpaper(wp.id)}
                className={`group flex flex-col items-center gap-1.5 p-1.5 rounded-lg border transition-all cursor-pointer ${
                  wallpaper === wp.id ? 'border-[#007AFF] bg-white/5' : 'border-white/5 hover:border-white/20'
                }`}
              >
                {wp.id === '/wallpaper.jpg' ? (
                  <div className="w-full h-16 rounded-md bg-cover bg-center bg-[#2c2c2e] border border-white/10" style={{ backgroundImage: "url('/wallpaper.jpg')" }} />
                ) : (
                  <div className={`w-full h-16 rounded-md border border-white/10 ${wp.css}`} />
                )}
                <span className="text-[10px] font-semibold text-white/70 group-hover:text-white truncate w-full text-center">
                  {wp.label}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Accent Colors */}
        <div>
          <h3 className="text-[12px] font-bold text-white/40 uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <Palette size={13} />
            <span>System Accent Color</span>
          </h3>
          <div className="flex gap-2 py-1.5">
            {accents.map(ac => (
              <button
                key={ac.id}
                onClick={() => setAccentColor(ac.id)}
                className={`w-7 h-7 rounded-full flex items-center justify-center cursor-pointer transition-transform hover:scale-110 active:scale-95 ${ac.color} ${
                  accentColor === ac.id ? 'ring-2 ring-white ring-offset-2 ring-offset-[#1c1c1e]' : ''
                }`}
              />
            ))}
          </div>
        </div>

        {/* System Controls */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Brightness */}
          <div className="liquid-glass-subtle p-3.5 rounded-xl flex flex-col gap-2">
            <div className="flex items-center justify-between text-[11px] font-bold text-white/70">
              <span className="flex items-center gap-1.5"><Sun size={13} />Display Brightness</span>
              <span>{brightness}%</span>
            </div>
            <input
              type="range" min="20" max="100"
              value={brightness} onChange={e => setBrightness(Number(e.target.value))}
              className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#007AFF]"
            />
          </div>

          {/* Volume */}
          <div className="liquid-glass-subtle p-3.5 rounded-xl flex flex-col gap-2">
            <div className="flex items-center justify-between text-[11px] font-bold text-white/70">
              <span className="flex items-center gap-1.5"><Volume2 size={13} />System Volume</span>
              <span>{volume}%</span>
            </div>
            <input
              type="range" min="0" max="100"
              value={volume} onChange={e => setVolume(Number(e.target.value))}
              className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#007AFF]"
            />
          </div>
        </div>

        {/* Network & Battery */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="liquid-glass-subtle p-3.5 rounded-xl flex items-center justify-between">
            <div className="flex flex-col gap-0.5">
              <span className="text-[10px] text-white/40 font-bold uppercase">Wi-Fi Connection</span>
              <input
                type="text" value={wifiName} onChange={e => setWifiName(e.target.value)}
                className="bg-transparent border-none outline-none text-[12px] font-semibold text-white/80 p-0 focus:text-white"
              />
            </div>
            <Wifi size={18} className="text-[#30D158]" />
          </div>

          <div className="liquid-glass-subtle p-3.5 rounded-xl flex items-center justify-between">
            <div className="flex flex-col gap-1">
              <span className="text-[10px] text-white/40 font-bold uppercase">Battery Status</span>
              <div className="flex items-center gap-2">
                <span className="text-[12px] font-bold">{batteryLevel}%</span>
                <span className="text-[9px] bg-white/10 px-1.5 py-0.5 rounded-full text-white/60 font-semibold">
                  {isBatteryCharging ? 'Charging' : 'Discharging'}
                </span>
              </div>
            </div>
            <button
              onClick={() => setBatteryStatus(batteryLevel, !isBatteryCharging)}
              className="cursor-pointer hover:bg-white/5 p-1 rounded transition-colors"
            >
              <Battery size={18} className={isBatteryCharging ? 'text-[#30D158]' : 'text-white/60'} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
