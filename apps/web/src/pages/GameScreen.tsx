import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { lazy, Suspense } from 'react';

const NO_SIGNAL = { default: () => <div className="text-white font-mono text-xl">NO SIGNAL</div> };

const ENGINES: Record<string, React.LazyExoticComponent<React.ComponentType<unknown>>> = {
  'pong': lazy(() => import('../games/PongEngine.tsx').catch(() => NO_SIGNAL)),
  'space-invaders': lazy(() => import('../games/SpaceInvadersEngine.tsx').catch(() => NO_SIGNAL)),
};

export default function GameScreen() {
  const { gameId } = useParams();
  const navigate = useNavigate();

  const Engine = gameId ? ENGINES[gameId] : null;

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.8, filter: "blur(10px)" }}
      animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
      exit={{ opacity: 0, y: 50, filter: "blur(10px)" }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="flex-1 flex flex-col items-center justify-start pt-8"
    >
      
      {/* CRT TV Container */}
      <div className="relative bg-[#222] p-6 rounded-[2.5rem] shadow-[0_30px_60px_rgba(0,0,0,0.8)] border-4 border-[#333] border-b-[24px] border-b-[#111] border-l-[10px] border-l-[#1a1a1a] max-w-4xl w-[90%] flex flex-col items-center">
        
        {/* Brand */}
        <div className="absolute bottom-2 left-10 text-[#777] font-serif tracking-[0.4em] text-[8px] font-bold">
           KINETIC VISION
        </div>

        {/* Physical EJECT BUTTON on the TV */}
        <button
          onClick={() => navigate('/')}
          className="absolute -bottom-3 right-12 px-5 py-1.5 bg-[#2A2A2A] border-b-[4px] border-[#111] text-red-500 font-mono text-[10px] tracking-widest font-bold rounded-sm shadow-[0_4px_10px_rgba(0,0,0,0.5)] hover:bg-[#333] hover:text-red-400 active:border-b-0 active:translate-y-1 transition-all flex items-center gap-2 z-50"
        >
          <span className="text-sm">⏏</span> EJECT
        </button>
        
        {/* TV Screen Wrapper (Curve + Effects) */}
        <div className="w-full bg-[#0a0a0a] rounded-3xl border-[12px] border-[#0F0F0F] shadow-[inset_0_0_30px_rgba(0,0,0,1)] relative overflow-hidden flex flex-col items-center justify-center">
           
           {/* Scanlines Effect */}
           <div className="absolute inset-0 pointer-events-none bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPjxyZWN0IHdpZHRoPSI0IiBoZWlnaHQ9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L3N2Zz4=')] z-50 opacity-60 mix-blend-overlay" />
           
           {/* Screen Glare */}
           <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/10 to-transparent pointer-events-none z-40 rounded-t-[2rem]" />
           
           {/* CRT Vignette */}
           <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_120px_rgba(0,0,0,0.9)] z-40" />
           
           {/* Actual Game Content */}
           <div className="relative z-30 w-full flex flex-col items-center p-4">
             
             {/* Retro TV Overlay Text */}
             <div className="absolute top-4 left-6 font-mono text-green-500/70 text-lg font-bold tracking-widest">
                AV-1
             </div>
             <div className="absolute top-4 right-6 font-mono text-green-500/70 text-lg font-bold tracking-widest uppercase">
                {gameId}
             </div>
             
             {/* Game Engine */}
             <div className="mt-8 w-full flex justify-center items-center">
               <div className="origin-top" style={{ transform: 'scale(0.75)', height: '450px' }}>
                 <Suspense fallback={<div className="text-white font-mono text-xl animate-pulse mt-32">LOADING TAPE...</div>}>
                   {Engine && <Engine />}
                 </Suspense>
               </div>
             </div>
           </div>

        </div>
      </div>
    </motion.div>
  );
}