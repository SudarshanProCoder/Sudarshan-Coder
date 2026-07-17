import { useState, useRef, useEffect, useCallback } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, Repeat, Shuffle, ListMusic, Music2, Plus } from 'lucide-react';

interface Track {
  id: string;
  name: string;
  artist: string;
  file: File;
  url: string;
  duration: number;
}

const formatTime = (s: number) => {
  if (!isFinite(s) || isNaN(s)) return '0:00';
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${sec.toString().padStart(2, '0')}`;
};

// Visualizer bars component
const AudioVisualizer = ({ isPlaying, analyser }: { isPlaying: boolean; analyser: AnalyserNode | null }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !analyser) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      const bufferLength = analyser.frequencyBinCount;
      const dataArray = new Uint8Array(bufferLength);
      analyser.getByteFrequencyData(dataArray);

      ctx.clearRect(0, 0, w, h);

      const barCount = 48;
      const barWidth = (w / barCount) - 1.5;
      const step = Math.floor(bufferLength / barCount);

      for (let i = 0; i < barCount; i++) {
        const val = dataArray[i * step];
        const barH = (val / 255) * h * 0.9;

        const gradient = ctx.createLinearGradient(0, h - barH, 0, h);
        gradient.addColorStop(0, 'rgba(252, 60, 68, 0.9)');
        gradient.addColorStop(0.5, 'rgba(251, 92, 116, 0.7)');
        gradient.addColorStop(1, 'rgba(252, 60, 68, 0.3)');

        ctx.fillStyle = gradient;
        ctx.beginPath();
        const x = i * (barWidth + 1.5);
        const radius = barWidth / 2;
        ctx.roundRect(x, h - barH, barWidth, barH, [radius, radius, 0, 0]);
        ctx.fill();
      }
      animRef.current = requestAnimationFrame(draw);
    };

    if (isPlaying) {
      draw();
    } else {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    }

    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isPlaying, analyser]);

  return (
    <canvas
      ref={canvasRef}
      width={400}
      height={80}
      className="w-full h-20 opacity-80"
    />
  );
};

export const MusicApp = () => {
  const [tracks, setTracks] = useState<Track[]>([]);
  const [currentIdx, setCurrentIdx] = useState<number>(-1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.75);
  const [isMuted, setIsMuted] = useState(false);
  const [isRepeat, setIsRepeat] = useState(false);
  const [isShuffle, setIsShuffle] = useState(false);
  const [showPlaylist, setShowPlaylist] = useState(true);
  const [analyser, setAnalyser] = useState<AnalyserNode | null>(null);
  const [isDraggingProgress, setIsDraggingProgress] = useState(false);

  const audioRef = useRef<HTMLAudioElement>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const sourceRef = useRef<MediaElementAudioSourceNode | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const currentTrack = currentIdx >= 0 ? tracks[currentIdx] : null;

  // Setup audio context & analyser
  const setupAnalyser = useCallback(() => {
    if (!audioRef.current || audioCtxRef.current) return;
    const ctx = new AudioContext();
    const src = ctx.createMediaElementSource(audioRef.current);
    const analyserNode = ctx.createAnalyser();
    analyserNode.fftSize = 256;
    src.connect(analyserNode);
    analyserNode.connect(ctx.destination);
    audioCtxRef.current = ctx;
    sourceRef.current = src;
    setAnalyser(analyserNode);
  }, []);

  // Handle file addition
  const handleFilesAdded = (files: FileList) => {
    const audioFiles = Array.from(files).filter(f => f.type.startsWith('audio/'));
    const newTracks: Track[] = audioFiles.map((file, i) => {
      const nameParts = file.name.replace(/\.[^/.]+$/, '').split(' - ');
      return {
        id: `${Date.now()}-${i}-${file.name}`,
        name: nameParts.length > 1 ? nameParts[1].trim() : nameParts[0].trim(),
        artist: nameParts.length > 1 ? nameParts[0].trim() : 'Unknown Artist',
        file,
        url: URL.createObjectURL(file),
        duration: 0,
      };
    });

    setTracks(prev => {
      const updated = [...prev, ...newTracks];
      if (prev.length === 0 && newTracks.length > 0) {
        setCurrentIdx(0);
      }
      return updated;
    });
  };

  // Play track
  const playTrack = useCallback((idx: number) => {
    if (idx < 0 || idx >= tracks.length || !audioRef.current) return;
    setCurrentIdx(idx);
    audioRef.current.src = tracks[idx].url;
    audioRef.current.load();
    setupAnalyser();
    if (audioCtxRef.current?.state === 'suspended') {
      audioCtxRef.current.resume();
    }
    audioRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
  }, [tracks, setupAnalyser]);

  // Toggle play/pause
  const togglePlay = () => {
    if (!audioRef.current || currentIdx < 0) return;
    setupAnalyser();
    if (audioCtxRef.current?.state === 'suspended') {
      audioCtxRef.current.resume();
    }
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

  // Next / Previous
  const next = useCallback(() => {
    if (tracks.length === 0) return;
    if (isShuffle) {
      const idx = Math.floor(Math.random() * tracks.length);
      playTrack(idx);
    } else {
      playTrack((currentIdx + 1) % tracks.length);
    }
  }, [currentIdx, tracks.length, isShuffle, playTrack]);

  const prev = () => {
    if (tracks.length === 0) return;
    if (audioRef.current && audioRef.current.currentTime > 3) {
      audioRef.current.currentTime = 0;
      return;
    }
    playTrack((currentIdx - 1 + tracks.length) % tracks.length);
  };

  // Audio event listeners
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onTimeUpdate = () => {
      if (!isDraggingProgress) setCurrentTime(audio.currentTime);
    };
    const onLoadedMetadata = () => {
      setDuration(audio.duration);
      // Update track duration in the list
      setTracks(prev => prev.map((t, i) =>
        i === currentIdx ? { ...t, duration: audio.duration } : t
      ));
    };
    const onEnded = () => {
      if (isRepeat) {
        audio.currentTime = 0;
        audio.play();
      } else {
        next();
      }
    };

    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('loadedmetadata', onLoadedMetadata);
    audio.addEventListener('ended', onEnded);

    return () => {
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('loadedmetadata', onLoadedMetadata);
      audio.removeEventListener('ended', onEnded);
    };
  }, [currentIdx, isRepeat, next, isDraggingProgress]);

  // Volume sync
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  // Progress bar seeking
  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!progressBarRef.current || !audioRef.current || duration <= 0) return;
    const rect = progressBarRef.current.getBoundingClientRect();
    const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    audioRef.current.currentTime = pct * duration;
    setCurrentTime(pct * duration);
  };

  const handleProgressDrag = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDraggingProgress || !progressBarRef.current || duration <= 0) return;
    const rect = progressBarRef.current.getBoundingClientRect();
    const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    setCurrentTime(pct * duration);
  };

  const handleProgressUp = () => {
    if (isDraggingProgress && audioRef.current) {
      audioRef.current.currentTime = currentTime;
    }
    setIsDraggingProgress(false);
  };

  // Remove track
  const removeTrack = (idx: number) => {
    setTracks(prev => {
      const updated = prev.filter((_, i) => i !== idx);
      if (idx === currentIdx) {
        if (audioRef.current) { audioRef.current.pause(); audioRef.current.src = ''; }
        setIsPlaying(false);
        setCurrentIdx(updated.length > 0 ? Math.min(idx, updated.length - 1) : -1);
      } else if (idx < currentIdx) {
        setCurrentIdx(c => c - 1);
      }
      return updated;
    });
  };

  // Drag and Drop handler
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files.length > 0) {
      handleFilesAdded(e.dataTransfer.files);
    }
  };

  const progressPct = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div
      className="h-full flex flex-col bg-[#0a0a0f] text-white select-none overflow-hidden"
      onDrop={handleDrop}
      onDragOver={e => e.preventDefault()}
    >
      <audio ref={audioRef} preload="auto" />
      <input
        ref={fileInputRef}
        type="file"
        accept="audio/*"
        multiple
        className="hidden"
        onChange={e => e.target.files && handleFilesAdded(e.target.files)}
      />

      <div className="flex-1 min-h-0 flex">
        {/* Sidebar / Playlist */}
        {showPlaylist && (
          <div className="w-[240px] shrink-0 border-r border-white/5 flex flex-col bg-black/20">
            {/* Sidebar header */}
            <div className="flex items-center justify-between px-3 py-2.5 border-b border-white/5">
              <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-white/40">Library</span>
              <button
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center gap-1 px-2 py-0.5 text-[9px] font-semibold rounded-md bg-[#FC3C44]/15 text-[#FC3C44] hover:bg-[#FC3C44]/25 transition-colors cursor-pointer border border-[#FC3C44]/20"
              >
                <Plus size={10} />Add
              </button>
            </div>

            {/* Track list */}
            <div className="flex-1 min-h-0 overflow-auto p-1.5">
              {tracks.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-3 text-center px-4">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#FC3C44]/20 to-[#FC3C44]/5 flex items-center justify-center border border-[#FC3C44]/15">
                    <Music2 size={22} className="text-[#FC3C44]/60" />
                  </div>
                  <div>
                    <p className="text-[11px] text-white/50 font-medium">No tracks yet</p>
                    <p className="text-[9px] text-white/30 mt-0.5">Drop audio files or click Add</p>
                  </div>
                </div>
              ) : (
                tracks.map((track, idx) => (
                  <button
                    key={track.id}
                    onClick={() => playTrack(idx)}
                    className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-left transition-all cursor-pointer group ${
                      currentIdx === idx
                        ? 'bg-[#FC3C44]/15 border border-[#FC3C44]/20'
                        : 'hover:bg-white/5 border border-transparent'
                    }`}
                  >
                    {/* Track number or playing indicator */}
                    <div className="w-5 h-5 flex items-center justify-center shrink-0">
                      {currentIdx === idx && isPlaying ? (
                        <div className="flex items-end gap-[2px] h-3.5">
                          <div className="w-[2px] bg-[#FC3C44] rounded-full animate-music-bar-1" />
                          <div className="w-[2px] bg-[#FC3C44] rounded-full animate-music-bar-2" />
                          <div className="w-[2px] bg-[#FC3C44] rounded-full animate-music-bar-3" />
                        </div>
                      ) : (
                        <span className="text-[10px] text-white/30 font-mono">{idx + 1}</span>
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <p className={`text-[11px] font-semibold truncate ${
                        currentIdx === idx ? 'text-[#FC3C44]' : 'text-white/80'
                      }`}>
                        {track.name}
                      </p>
                      <p className="text-[9px] text-white/40 truncate">{track.artist}</p>
                    </div>

                    {track.duration > 0 && (
                      <span className="text-[9px] text-white/25 font-mono shrink-0">
                        {formatTime(track.duration)}
                      </span>
                    )}

                    {/* Remove button on hover */}
                    <button
                      onClick={(e) => { e.stopPropagation(); removeTrack(idx); }}
                      className="opacity-0 group-hover:opacity-100 text-white/30 hover:text-[#FF453A] transition-all cursor-pointer text-[10px] shrink-0"
                      title="Remove"
                    >
                      ✕
                    </button>
                  </button>
                ))
              )}
            </div>
          </div>
        )}

        {/* Main content area */}
        <div className="flex-1 min-w-0 flex flex-col items-center justify-center relative overflow-hidden">
          {/* Background gradient orbs */}
          {currentTrack && (
            <>
              <div className="absolute w-[500px] h-[500px] rounded-full bg-[#FC3C44]/10 blur-[100px] -top-[200px] -left-[100px] animate-float-slow pointer-events-none" />
              <div className="absolute w-[400px] h-[400px] rounded-full bg-[#AF52DE]/8 blur-[120px] -bottom-[150px] -right-[100px] animate-float-medium pointer-events-none" />
            </>
          )}

          {currentTrack ? (
            <div className="relative z-10 flex flex-col items-center gap-5 px-8 w-full max-w-[400px]">
              {/* Album Art */}
              <div className="relative group">
                <div className={`w-48 h-48 rounded-3xl bg-gradient-to-br from-[#1c1c2e] to-[#0f0f18] border border-white/10 flex items-center justify-center overflow-hidden shadow-2xl ${
                  isPlaying ? 'shadow-[0_0_60px_rgba(252,60,68,0.15)]' : ''
                }`}>
                  <div className={`flex flex-col items-center gap-3 ${isPlaying ? 'animate-pulse-slow' : ''}`}>
                    <Music2 size={52} className="text-[#FC3C44]/50" />
                  </div>
                </div>

                {/* Spinning ring around album art when playing */}
                {isPlaying && (
                  <div className="absolute -inset-1 rounded-3xl border border-[#FC3C44]/20 animate-spin-slow pointer-events-none" style={{ animationDuration: '8s' }} />
                )}
              </div>

              {/* Track Info */}
              <div className="text-center w-full">
                <h2 className="text-[16px] font-bold text-white truncate">{currentTrack.name}</h2>
                <p className="text-[12px] text-[#FC3C44]/80 font-medium mt-0.5 truncate">{currentTrack.artist}</p>
              </div>

              {/* Visualizer */}
              <AudioVisualizer isPlaying={isPlaying} analyser={analyser} />

              {/* Progress Bar */}
              <div className="w-full flex flex-col gap-1">
                <div
                  ref={progressBarRef}
                  className="w-full h-1.5 bg-white/10 rounded-full cursor-pointer relative group/progress"
                  onClick={handleProgressClick}
                  onMouseDown={() => setIsDraggingProgress(true)}
                  onMouseMove={handleProgressDrag}
                  onMouseUp={handleProgressUp}
                  onMouseLeave={handleProgressUp}
                >
                  <div
                    className="h-full bg-gradient-to-r from-[#FC3C44] to-[#FB5C74] rounded-full relative transition-[width] duration-100"
                    style={{ width: `${progressPct}%` }}
                  >
                    {/* Scrubber handle */}
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-lg opacity-0 group-hover/progress:opacity-100 transition-opacity" />
                  </div>
                </div>
                <div className="flex justify-between text-[9px] text-white/35 font-mono">
                  <span>{formatTime(currentTime)}</span>
                  <span>{formatTime(duration)}</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-4 text-center px-6">
              <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-[#FC3C44]/15 to-[#FC3C44]/5 flex items-center justify-center border border-[#FC3C44]/15 shadow-lg">
                <Music2 size={40} className="text-[#FC3C44]/40" />
              </div>
              <div>
                <h3 className="text-[15px] font-bold text-white/80">Apple Music</h3>
                <p className="text-[11px] text-white/40 mt-1 leading-relaxed max-w-[280px]">
                  Drag and drop your audio files here or use the <span className="text-[#FC3C44]">Add</span> button to get started.
                </p>
              </div>
              <button
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#FC3C44] text-white text-[11px] font-bold cursor-pointer hover:brightness-110 transition-all shadow-lg shadow-[#FC3C44]/20"
              >
                <Plus size={13} />
                Add Music
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Transport Controls */}
      <div className="shrink-0 border-t border-white/8 bg-black/40 backdrop-blur-xl px-4 py-2.5 flex items-center gap-4">
        {/* Now Playing Info (left) */}
        <div className="flex items-center gap-3 w-[180px] shrink-0">
          {currentTrack ? (
            <>
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#1c1c2e] to-[#0f0f18] border border-white/10 flex items-center justify-center shrink-0">
                <Music2 size={14} className="text-[#FC3C44]/60" />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-semibold text-white truncate">{currentTrack.name}</p>
                <p className="text-[8px] text-white/40 truncate">{currentTrack.artist}</p>
              </div>
            </>
          ) : (
            <span className="text-[10px] text-white/30">No track selected</span>
          )}
        </div>

        {/* Center Controls */}
        <div className="flex-1 flex items-center justify-center gap-3">
          <button
            onClick={() => setIsShuffle(!isShuffle)}
            className={`p-1.5 rounded-lg transition-all cursor-pointer ${
              isShuffle ? 'text-[#FC3C44] bg-[#FC3C44]/10' : 'text-white/40 hover:text-white/70'
            }`}
          >
            <Shuffle size={13} />
          </button>

          <button onClick={prev} className="text-white/60 hover:text-white transition-colors cursor-pointer p-1">
            <SkipBack size={16} fill="currentColor" />
          </button>

          <button
            onClick={togglePlay}
            disabled={currentIdx < 0}
            className={`w-9 h-9 rounded-full flex items-center justify-center transition-all cursor-pointer ${
              currentIdx >= 0
                ? 'bg-white text-black hover:scale-105 shadow-lg'
                : 'bg-white/10 text-white/30 cursor-not-allowed'
            }`}
          >
            {isPlaying ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" className="ml-0.5" />}
          </button>

          <button onClick={next} className="text-white/60 hover:text-white transition-colors cursor-pointer p-1">
            <SkipForward size={16} fill="currentColor" />
          </button>

          <button
            onClick={() => setIsRepeat(!isRepeat)}
            className={`p-1.5 rounded-lg transition-all cursor-pointer ${
              isRepeat ? 'text-[#FC3C44] bg-[#FC3C44]/10' : 'text-white/40 hover:text-white/70'
            }`}
          >
            <Repeat size={13} />
          </button>
        </div>

        {/* Right Controls — Volume + Playlist Toggle */}
        <div className="flex items-center gap-2 w-[160px] justify-end shrink-0">
          <button
            onClick={() => setShowPlaylist(!showPlaylist)}
            className={`p-1.5 rounded-lg transition-all cursor-pointer ${
              showPlaylist ? 'text-[#FC3C44] bg-[#FC3C44]/10' : 'text-white/40 hover:text-white/70'
            }`}
          >
            <ListMusic size={13} />
          </button>

          <button
            onClick={() => setIsMuted(!isMuted)}
            className="text-white/40 hover:text-white/70 transition-colors cursor-pointer p-1"
          >
            {isMuted || volume === 0 ? <VolumeX size={13} /> : <Volume2 size={13} />}
          </button>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={isMuted ? 0 : volume}
            onChange={e => { setVolume(Number(e.target.value)); setIsMuted(false); }}
            className="w-16 h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#FC3C44]"
          />
        </div>
      </div>
    </div>
  );
};
