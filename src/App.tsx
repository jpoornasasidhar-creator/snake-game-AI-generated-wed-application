/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { motion } from 'motion/react';
import { Terminal, Activity, Cpu, Radio } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen relative flex flex-col items-center justify-between p-8 overflow-hidden">
      {/* Visual Artifacts */}
      <div className="absolute top-[-200px] left-[-200px] w-[500px] h-[500px] bg-brand-primary/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-100px] right-[-100px] w-[600px] h-[600px] bg-brand-secondary/20 rounded-full blur-[140px]" />
      <div className="scanline" />
      
      {/* Background Static */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.02] z-[100] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

      {/* Main Terminal Frame */}
      <header className="w-full flex justify-between items-center z-10 px-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-brand-primary rounded-lg flex items-center justify-center shadow-[0_0_20px_rgba(217,70,239,0.5)]">
            <Radio className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-black tracking-tighter uppercase italic glitch-text">NEON_VIVISECTION</h1>
            <p className="text-[10px] text-brand-primary font-bold tracking-[0.2em] uppercase">Neural Music Integration</p>
          </div>
        </div>
        
        <div className="flex gap-8">
          <div className="text-center">
            <p className="text-[10px] text-brand-secondary uppercase font-bold tracking-widest mb-1 opacity-60">Status</p>
            <p className="text-xl font-mono leading-none font-bold text-brand-secondary animate-pulse">TERMINAL_ONLINE</p>
          </div>
          <div className="hidden md:block text-center border-l border-white/10 pl-8">
            <p className="text-[10px] text-white/40 uppercase font-bold tracking-widest mb-1">Architecture</p>
            <p className="text-xl font-mono leading-none font-bold text-white/20 italic">V2.0.4</p>
          </div>
        </div>
      </header>

      <main className="flex-1 w-full flex items-center justify-center z-10 p-4">
        <SnakeGame />
      </main>

      <footer className="w-full z-10 flex flex-col items-center">
        <MusicPlayer />
        <div className="flex justify-between items-center w-full px-10 py-4 text-[8px] font-mono text-white/20 uppercase tracking-[0.2em]">
          <span>CPU_THERMAL: NORM // STABLE</span>
          <span>© 2026 DEEP_VOID_LABS // ALL_DATA_FRAGMENTS_RESERVED</span>
          <span className="text-brand-secondary animate-pulse">UPLINK_READY</span>
        </div>
      </footer>
    </div>
  );
}

