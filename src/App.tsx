/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, RotateCcw, Volume2, VolumeX } from 'lucide-react';

type Scene = 'idle' | 'strips' | 'kidding' | 'six_seven' | 'screaming' | 'explosion';

export default function App() {
  const [scene, setScene] = useState<Scene>('idle');
  const [isMuted, setIsMuted] = useState(false);

  const startMeme = useCallback(() => {
    setScene('strips');
  }, []);

  const reset = () => {
    setScene('idle');
  };

  useEffect(() => {
    if (scene === 'strips') {
      const timer = setTimeout(() => setScene('kidding'), 2000);
      return () => clearTimeout(timer);
    }
    if (scene === 'kidding') {
      const timer = setTimeout(() => setScene('six_seven'), 1000);
      return () => clearTimeout(timer);
    }
    if (scene === 'six_seven') {
      const timer = setTimeout(() => setScene('screaming'), 1000);
      return () => clearTimeout(timer);
    }
    if (scene === 'screaming') {
      const timer = setTimeout(() => setScene('explosion'), 1500);
      return () => clearTimeout(timer);
    }
  }, [scene]);

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center overflow-hidden font-sans uppercase tracking-tighter">
      {/* Background/Vignette */}
      <div className="fixed inset-0 bg-radial-[circle_at_center,_var(--tw-gradient-stops)] from-zinc-900 via-black to-black opacity-50 pointer-events-none" />

      {/* VHS Noise Overlay */}
      <div className="fixed inset-0 pointer-events-none opacity-10 mix-blend-screen bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

      <AnimatePresence mode="wait">
        {scene === 'idle' && (
          <motion.div
            key="idle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="z-10 flex flex-col items-center gap-8 text-center px-4"
          >
             <div className="relative group cursor-pointer" onClick={startMeme}>
                <div className="absolute -inset-1 bg-gradient-to-r from-red-600 to-orange-600 rounded-full blur opacity-25 group-hover:opacity-75 transition duration-1000"></div>
                <button className="relative px-8 py-8 bg-zinc-900 rounded-full flex items-center justify-center hover:scale-110 transition-transform">
                  <Play size={48} className="fill-current text-orange-500 ml-2" />
                </button>
             </div>
             <h1 className="text-3xl md:text-5xl font-black italic text-zinc-400">Press to Witness</h1>
             <p className="text-zinc-600 text-sm italic">Warning: Loud and Explosive</p>
          </motion.div>
        )}

        {scene === 'strips' && (
          <motion.div
            key="strips"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ opacity: 0 }}
            className="z-10 text-center flex flex-col gap-4"
          >
            <div className="w-64 h-64 md:w-96 md:h-96 bg-zinc-800 rounded-2xl border-4 border-zinc-700 flex items-center justify-center overflow-hidden shadow-2xl relative">
               <div className="absolute top-2 left-2 text-[10px] text-zinc-500 font-mono">REC ● 00:00:01</div>
               <div className="text-8xl">👦</div>
            </div>
            <motion.h2 
              initial={{ y: 20 }}
              animate={{ y: 0 }}
              className="text-2xl md:text-4xl font-bold bg-black/50 px-4 py-2"
            >
              "I don't want chicken starts anymore..."
            </motion.h2>
          </motion.div>
        )}

        {scene === 'kidding' && (
          <motion.div
            key="kidding"
            initial={{ scale: 1.2, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="z-10 text-center"
          >
            <div className="text-8xl md:text-9xl font-black text-white italic drop-shadow-[0_0_20px_rgba(255,255,255,0.5)]">
               JUST KIDDING!!
            </div>
          </motion.div>
        )}

        {scene === 'six_seven' && (
          <motion.div
            key="six_seven"
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="z-10 text-center flex flex-col gap-2"
          >
            <div className="text-9xl font-black text-orange-500 italic strike">SIX</div>
            <motion.div 
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-9xl font-black text-red-600 italic"
            >
              SEVEN!
            </motion.div>
          </motion.div>
        )}

        {scene === 'screaming' && (
          <motion.div
            key="screaming"
            animate={{ 
              x: [0, -10, 10, -10, 10, 0],
              y: [0, 5, -5, 5, -5, 0],
              scale: [1, 1.1, 1.2, 1.1, 1.5],
              rotate: [0, -2, 2, -2, 2, 0]
            }}
            transition={{ duration: 0.1, repeat: 15 }}
            className="z-10 text-center"
          >
             <div className="text-[12rem] md:text-[20rem] font-black text-white mix-blend-difference drop-shadow-[0_0_50px_rgba(255,0,0,0.8)]">
                AAGGHH!!
             </div>
          </motion.div>
        )}

        {scene === 'explosion' && (
          <motion.div
            key="explosion"
            className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
          >
            {/* White Flash */}
            <motion.div 
              initial={{ opacity: 1 }}
              animate={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0 bg-white z-[60]"
            />
            
            {/* House Icon exploding */}
            <motion.div
              initial={{ scale: 1, rotate: 0 }}
              animate={{ scale: 0, rotate: 720 }}
              transition={{ duration: 0.2 }}
              className="text-[10rem] z-50"
            >
              🏠
            </motion.div>

            {/* Fire and Particles */}
            <div className="absolute inset-0 z-40 bg-orange-600/20" />
            
            {[...Array(50)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ x: 0, y: 0, scale: 1 }}
                animate={{ 
                  x: (Math.random() - 0.5) * window.innerWidth * 1.5,
                  y: (Math.random() - 0.5) * window.innerHeight * 1.5,
                  rotate: Math.random() * 360,
                  scale: 0
                }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="absolute w-8 h-8 rounded-full blur-sm"
                style={{
                  backgroundColor: ['#f97316', '#ef4444', '#f59e0b', '#fbbf24'][Math.floor(Math.random() * 4)]
                }}
              />
            ))}

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="z-[70] flex flex-col items-center gap-6"
            >
               <h3 className="text-4xl font-black italic text-zinc-400">GONE. REDUCED TO ATOMS.</h3>
               <button 
                 onClick={reset}
                 className="flex items-center gap-2 px-6 py-3 bg-zinc-900 border border-zinc-800 rounded-full hover:bg-zinc-800 transition-colors"
               >
                 <RotateCcw size={20} />
                 RUN IT BACK
               </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Controls */}
      <div className="fixed bottom-8 left-8 flex gap-4 z-20">
        <button 
          onClick={() => setIsMuted(!isMuted)}
          className="p-3 bg-zinc-900/50 rounded-full hover:bg-zinc-800/50 transition-colors border border-zinc-800"
        >
          {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
        </button>
      </div>

      <div className="fixed bottom-8 right-8 text-[10px] text-zinc-700 font-mono tracking-widest z-20">
        CHICKEN_STARTS_V3.MP4
      </div>
    </div>
  );
}
