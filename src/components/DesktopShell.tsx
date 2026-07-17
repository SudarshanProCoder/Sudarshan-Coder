import { TopBar } from './TopBar';
import { Dock } from './Dock';
import { WindowManager } from './Window';
import { ActivitiesOverview } from './ActivitiesOverview';
import { SpotlightSearch } from './SpotlightSearch';
import { useDesktopStore } from '../store/useDesktopStore';

export const DesktopShell = () => {
  const wallpaper = useDesktopStore(s => s.wallpaper);
  const brightness = useDesktopStore(s => s.brightness);

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#0a0a0f]">
      {/* SVG Filters for liquid glass refraction */}
      <svg className="absolute w-0 h-0">
        <defs>
          <filter id="liquid-distortion">
            <feTurbulence type="fractalNoise" baseFrequency="0.015" numOctaves="3" result="noise" seed="2" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="3" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>

      {/* Animated wallpaper background or custom image */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {wallpaper === '/wallpaper.jpg' ? (
          <img
            src="/wallpaper.jpg"
            alt="Wallpaper"
            className="w-full h-full object-cover pointer-events-none select-none transition-all duration-500"
          />
        ) : (
          <>
            <div className="absolute inset-0 bg-gradient-to-br from-[#0c0c18] via-[#0f0f1a] to-[#0a0a12]" />
            {wallpaper === 'grad-blue' ? (
              <>
                <div className="absolute w-[800px] h-[800px] -top-[200px] -left-[200px] rounded-full bg-gradient-to-br from-[#007AFF]/30 via-[#5856D6]/20 to-transparent blur-[100px] animate-float-slow" />
                <div className="absolute w-[700px] h-[700px] -bottom-[150px] -right-[150px] rounded-full bg-gradient-to-tl from-[#34C759]/20 via-[#30D158]/10 to-transparent blur-[120px] animate-float-medium" />
              </>
            ) : (
              <>
                <div className="absolute w-[800px] h-[800px] -top-[200px] -right-[200px] rounded-full bg-gradient-to-br from-[#FF9500]/20 via-[#FF2D55]/15 to-transparent blur-[100px] animate-float-slow" />
                <div className="absolute w-[600px] h-[600px] -bottom-[150px] -left-[150px] rounded-full bg-gradient-to-tl from-[#BF5AF2]/20 via-[#FF2D55]/10 to-transparent blur-[120px] animate-float-medium" />
              </>
            )}
          </>
        )}

        {/* Subtle noise texture overlay */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none select-none" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
        }} />
      </div>

      {/* Screen Brightness Overlay (Dims the entire display) */}
      <div
        className="absolute inset-0 bg-black pointer-events-none z-[100000] transition-opacity duration-200"
        style={{ opacity: (100 - brightness) / 100 }}
      />

      <TopBar />
      <WindowManager />
      <ActivitiesOverview />
      <SpotlightSearch />
      <Dock />
    </div>
  );
};
