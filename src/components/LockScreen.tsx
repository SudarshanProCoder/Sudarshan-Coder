import { useState, useEffect } from 'react';
import { useDesktopStore } from '../store/useDesktopStore';
import { ArrowRight, RotateCw, Power, Moon } from 'lucide-react';
import { motion } from 'framer-motion';

export const LockScreen = () => {
  const setSystemState = useDesktopStore(s => s.setSystemState);
  const restartSystem = useDesktopStore(s => s.restartSystem);
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const [time, setTime] = useState('');
  const [dateStr, setDateStr] = useState('');
  const [sleep, setSleep] = useState(false);
  const [shutdown, setShutdown] = useState(false);

  useEffect(() => {
    const tick = () => {
      const d = new Date();
      setTime(d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true }));
      setDateStr(d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }));
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Allow any password, but validate length just for realism
    if (password.length >= 0) {
      setSystemState('desktop');
    } else {
      setError(true);
      setPassword('');
      setTimeout(() => setError(false), 800);
    }
  };

  if (sleep) {
    return (
      <div
        className="absolute inset-0 bg-black z-[250000] cursor-pointer flex items-center justify-center text-white/20 select-none text-[12px] font-mono"
        onClick={() => setSleep(false)}
      >
        Click anywhere to wake up
      </div>
    );
  }

  if (shutdown) {
    return (
      <div
        className="absolute inset-0 bg-black z-[250000] cursor-pointer flex flex-col gap-2 items-center justify-center text-white/30 select-none text-[12px] font-mono"
        onClick={() => { setShutdown(false); restartSystem(); }}
      >
        <span>System Shut Down.</span>
        <span className="text-[10px] opacity-60">Click anywhere to power on again</span>
      </div>
    );
  }

  return (
    <div className="absolute inset-0 z-[150000] flex flex-col items-center justify-between py-12 px-6 select-none bg-[#0a0a0f] text-white">
      {/* Blurred Wallpaper background */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <img
          src="/wallpaper.jpg"
          alt="Wallpaper"
          className="w-full h-full object-cover blur-2xl scale-110 opacity-75 pointer-events-none select-none"
        />
        <div className="absolute inset-0 bg-black/35" />
      </div>

      {/* Top: Large Live Clock */}
      <div className="text-center mt-4">
        <h1 className="text-6xl font-extrabold tracking-tight drop-shadow-md text-white/90 mb-1.5">{time}</h1>
        <p className="text-[14px] font-semibold text-white/75 drop-shadow-sm tracking-wide">{dateStr}</p>
      </div>

      {/* Center: Circular Profile Card & Login form */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="flex flex-col items-center gap-4 bg-white/5 border border-white/10 backdrop-blur-xl p-8 rounded-3xl w-[320px] shadow-2xl text-center"
      >
        {/* Avatar */}
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#007AFF] via-[#5856D6] to-[#AF52DE] p-[2px] shadow-lg">
          <div className="w-full h-full rounded-full bg-[#1c1c1e] flex items-center justify-center overflow-hidden">
            <img
              src="/profile.jpeg"
              alt="Sudarshan Date"
              className="w-full h-full object-cover rounded-full"
            />
          </div>
        </div>

        <div>
          <h2 className="text-[15px] font-bold text-white tracking-wide">Sudarshan Date</h2>
          <p className="text-[10px] text-white/45 font-medium mt-0.5">sudarshandate21@gmail.com</p>
        </div>

        {/* Login form */}
        <form onSubmit={handleLogin} className="w-full flex flex-col gap-2.5 mt-2 select-text">
          <div className={`relative flex items-center bg-black/30 border rounded-xl px-3.5 py-2 transition-all ${error ? 'border-[#FF453A] animate-shake' : 'border-white/10 focus-within:border-[#007AFF]'
            }`}>
            <input
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="bg-transparent border-none outline-none w-full text-[12.5px] text-white placeholder-white/25 pr-6 font-medium"
              autoFocus
            />
            <button type="submit" className="absolute right-2 p-1 rounded-lg bg-white/10 hover:bg-white/20 transition-colors cursor-pointer text-white">
              <ArrowRight size={13} />
            </button>
          </div>
          <span className="text-[9px] text-white/30 font-medium select-none">
            Press Enter (any password unlocks)
          </span>
        </form>
      </motion.div>

      {/* Bottom: Action buttons */}
      <div className="flex gap-8 text-white/60 text-[11px] font-bold select-none">
        <button
          onClick={() => setSleep(true)}
          className="flex flex-col items-center gap-1.5 cursor-pointer hover:text-white transition-colors"
        >
          <Moon size={16} />
          <span>Sleep</span>
        </button>
        <button
          onClick={restartSystem}
          className="flex flex-col items-center gap-1.5 cursor-pointer hover:text-white transition-colors"
        >
          <RotateCw size={16} />
          <span>Restart</span>
        </button>
        <button
          onClick={() => setShutdown(true)}
          className="flex flex-col items-center gap-1.5 cursor-pointer hover:text-white transition-colors"
        >
          <Power size={16} />
          <span>Shut Down</span>
        </button>
      </div>
    </div>
  );
};
