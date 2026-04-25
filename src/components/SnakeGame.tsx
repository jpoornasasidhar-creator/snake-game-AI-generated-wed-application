import { useSnake } from '../hooks/useSnake';
import { motion } from 'motion/react';
import { Play, RotateCcw, Pause } from 'lucide-react';

export function SnakeGame() {
  const { snake, food, isGameOver, score, isPaused, setIsPaused, resetGame, GRID_SIZE } = useSnake();

  return (
    <div className="flex flex-col items-center gap-6 p-8 frosted-glass rounded-2xl relative overflow-hidden w-full max-w-xl">
      <div className="scanline"></div>
      
      <div className="flex justify-between w-full items-center mb-2 px-4">
        <div className="text-center">
          <p className="text-[10px] text-brand-secondary uppercase font-bold tracking-widest mb-1 opacity-60">Score</p>
          <p className="text-2xl font-mono leading-none font-bold glitch-text">
            {score.toString().padStart(5, '0')}
          </p>
        </div>
        <div className="text-right">
          <p className="text-[10px] text-white/40 uppercase font-bold tracking-widest mb-1">State</p>
          <div className="flex gap-2 items-center">
            <div className={`w-2 h-2 rounded-full ${isGameOver ? 'bg-red-500' : 'bg-green-500 animate-pulse'}`}></div>
            <span className="text-[10px] font-mono text-white/60 uppercase tracking-widest">
              {isGameOver ? 'Terminated' : isPaused ? 'Halted' : 'Active'}
            </span>
          </div>
        </div>
      </div>

      <div 
        className="relative grid bg-slate-900/80 rounded-xl border border-white/5 overflow-hidden shadow-inner"
        style={{
          gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
          width: 'min(70vw, 400px)',
          aspectRatio: '1/1'
        }}
      >
        {/* Grid Background Overlay */}
        <div className="absolute inset-0 grid grid-cols-20 grid-rows-20 opacity-5 pointer-events-none">
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => (
            <div key={i} className="border-r border-b border-white"></div>
          ))}
        </div>

        {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
          const x = i % GRID_SIZE;
          const y = Math.floor(i / GRID_SIZE);
          const isSnake = snake.some((s) => s.x === x && s.y === y);
          const isHead = snake[0].x === x && snake[0].y === y;
          const isFood = food.x === x && food.y === y;

          return (
            <div
              key={i}
              className={`
                w-full h-full p-[1px]
                ${isSnake ? (isHead ? 'z-10' : 'z-0') : ''}
              `}
            >
              {isSnake && (
                <div className={`w-full h-full rounded-sm ${isHead ? 'bg-brand-primary shadow-[0_0_10px_rgba(217,70,239,0.8)]' : 'bg-brand-primary/60'}`} />
              )}
              {isFood && (
                <div className="w-full h-full bg-brand-secondary rounded-full animate-pulse shadow-[0_0_15px_rgba(34,211,238,0.8)]" />
              )}
            </div>
          );
        })}

        {isGameOver && (
          <div className="absolute inset-0 bg-slate-900/90 flex flex-col items-center justify-center z-20 backdrop-blur-md px-10 text-center">
            <h2 className="text-4xl font-black text-brand-primary mb-2 tracking-tighter uppercase italic glitch-text">Fatal_Error</h2>
            <p className="text-white/40 text-xs mb-8 uppercase tracking-[0.2em]">Memory Segment Corrupted</p>
            <button 
              onClick={resetGame}
              className="w-full py-4 bg-brand-primary text-white font-bold uppercase tracking-[0.3em] rounded-lg shadow-[0_0_20px_rgba(217,70,239,0.4)] hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 group"
            >
              <RotateCcw className="w-5 h-5 group-hover:rotate-180 transition-transform duration-500" />
              Reinitialize
            </button>
          </div>
        )}

        {isPaused && !isGameOver && (
          <div className="absolute inset-0 bg-slate-900/40 flex flex-col items-center justify-center z-10 backdrop-blur-[2px]">
            <button 
              onClick={() => setIsPaused(false)}
              className="w-20 h-20 rounded-full bg-brand-secondary text-slate-950 flex items-center justify-center shadow-[0_0_30px_rgba(34,211,238,0.6)] hover:scale-110 active:scale-95 transition-all"
            >
              <Play fill="currentColor" className="w-10 h-10 ml-1" />
            </button>
            <p className="mt-6 text-brand-secondary text-[10px] uppercase font-bold tracking-[0.4em] animate-pulse">Waiting for Sync</p>
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4 w-full">
        <button 
          onClick={resetGame}
          className="flex items-center justify-center gap-2 py-3 rounded-lg border border-white/10 text-white/60 text-[10px] uppercase font-bold tracking-widest hover:bg-white/5 hover:text-white transition-all"
        >
          <RotateCcw className="w-4 h-4" /> Reset
        </button>
        <button 
          onClick={() => setIsPaused(!isPaused)}
          className="flex items-center justify-center gap-2 py-3 rounded-lg border border-white/10 text-white/60 text-[10px] uppercase font-bold tracking-widest hover:bg-white/5 hover:text-white transition-all"
        >
          {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />} {isPaused ? 'Resume' : 'Halt'}
        </button>
      </div>

      <div className="text-[10px] text-white/20 uppercase tracking-tighter text-center italic">
        Neural Vector Input Detected // Sequence Monitoring Active
      </div>
    </div>
  );
}
