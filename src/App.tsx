import { useEffect } from 'react';
import { DesktopShell } from './components/DesktopShell';
import { BootScreen } from './components/BootScreen';
import { LockScreen } from './components/LockScreen';
import { useDesktopStore } from './store/useDesktopStore';

function App() {
  const systemState = useDesktopStore(s => s.systemState);

  // Automatically request fullscreen on first user interaction anywhere (as soon as the site is turned on)
  useEffect(() => {
    const handleFirstInteraction = () => {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen?.().catch(() => {});
      }
      // Clean up event listeners after the first interaction
      window.removeEventListener('click', handleFirstInteraction);
      window.removeEventListener('keydown', handleFirstInteraction);
    };

    window.addEventListener('click', handleFirstInteraction);
    window.addEventListener('keydown', handleFirstInteraction);

    return () => {
      window.removeEventListener('click', handleFirstInteraction);
      window.removeEventListener('keydown', handleFirstInteraction);
    };
  }, []);

  switch (systemState) {
    case 'booting':
      return <BootScreen />;
    case 'locked':
      return <LockScreen />;
    case 'desktop':
      return <DesktopShell />;
    default:
      return <BootScreen />;
  }
}

export default App;
