import { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, Disc } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const TRACKS = [
  {
    id: 1,
    title: "SYNTHETIC_HEARTBEAT",
    artist: "ARCHIVE_NEURAL_01",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    color: "#00ffff"
  },
  {
    id: 2,
    title: "VOID_RESONANCE",
    artist: "ARCHIVE_NEURAL_02",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    color: "#ff00ff"
  },
  {
    id: 3,
    title: "GLITCH_INHERITANCE",
    artist: "ARCHIVE_NEURAL_03",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    color: "#00ff00"
  }
];

export function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  
  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.log("Audio play blocked", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
  };

  return (
    <div className="w-screen h-28 frosted-glass-light border-t border-white/10 z-10 flex items-center px-10 gap-10">
      <audio 
        ref={audioRef} 
        src={currentTrack.url} 
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleNext}
      />
      
      {/* Album Art Section */}
      <div className="flex items-center gap-4 w-64">
        <div className="w-16 h-16 bg-slate-800 rounded-lg overflow-hidden border border-white/5 relative">
          <motion.div 
            animate={{ rotate: isPlaying ? 360 : 0 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            className="w-full h-full bg-gradient-to-br from-brand-secondary to-brand-primary opacity-40 flex items-center justify-center"
          >
            <Disc className="w-8 h-8 text-white/20" />
          </motion.div>
          {isPlaying && (
            <motion.div 
              animate={{ opacity: [0.2, 0.5, 0.2] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute inset-0 bg-white/10"
            />
          )}
        </div>
        <div className="overflow-hidden">
          <p className="font-bold text-sm truncate glitch-text">{currentTrack.title}</p>
          <p className="text-xs text-slate-400 font-mono italic">{currentTrack.artist}</p>
        </div>
      </div>

      {/* Controls & Progress */}
      <div className="flex-1 flex flex-col gap-3">
        <div className="flex justify-center items-center gap-8">
          <button onClick={handlePrev} className="text-slate-400 hover:text-white transition-colors">
            <SkipBack className="w-5 h-5 fill-current" />
          </button>
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-12 h-12 bg-white text-slate-950 rounded-full flex items-center justify-center hover:scale-110 active:scale-90 transition-all shadow-xl"
          >
            {isPlaying ? <Pause fill="currentColor" className="w-6 h-6" /> : <Play fill="currentColor" className="w-6 h-6 ml-1" />}
          </button>
          <button onClick={handleNext} className="text-slate-400 hover:text-white transition-colors">
            <SkipForward className="w-5 h-5 fill-current" />
          </button>
        </div>

        <div className="flex items-center gap-3 w-full">
          <span className="text-[10px] font-mono text-slate-500 w-10 text-right">
            {audioRef.current ? Math.floor(audioRef.current.currentTime / 60).toString().padStart(2, '0') + ':' + Math.floor(audioRef.current.currentTime % 60).toString().padStart(2, '0') : '00:00'}
          </span>
          <div className="flex-1 h-1 bg-slate-800 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-brand-primary shadow-[0_0_8px_rgba(217,70,239,0.8)]"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="text-[10px] font-mono text-slate-500 w-10">
            {audioRef.current && !isNaN(audioRef.current.duration) ? Math.floor(audioRef.current.duration / 60).toString().padStart(2, '0') + ':' + Math.floor(audioRef.current.duration % 60).toString().padStart(2, '0') : '00:00'}
          </span>
        </div>
      </div>

      {/* Playlist Preview / Volume */}
      <div className="w-64 flex flex-col gap-2">
        <div className="flex justify-between items-end mb-1">
          <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">Up Next</p>
          <p className="text-[10px] text-brand-secondary font-bold uppercase">{TRACKS.length - 1} Tracks</p>
        </div>
        <div className="space-y-1">
          {TRACKS.filter((_, i) => i !== currentTrackIndex).slice(0, 1).map(track => (
            <div key={track.id} className="flex justify-between items-center bg-white/5 p-1.5 px-3 rounded text-[11px] border border-white/5">
              <span className="truncate opacity-60 italic">{track.title}</span>
              <span className="text-slate-600 font-mono">03:45</span>
            </div>
          ))}
          <div className="flex justify-between items-center px-3 text-[10px] opacity-20">
            <span className="italic">Neural_Buffer_Overflow...</span>
          </div>
        </div>
      </div>
    </div>
  );
}
