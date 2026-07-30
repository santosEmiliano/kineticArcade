import React from 'react';
import { motion } from 'framer-motion';
import Cartridge from './Cartridge';

interface VHSPlayerProps {
  insertingGame?: any;
}

export function playInsertSound() {
  console.log("🔊 [Sound Effect]: VHS Cartridge Inserted (Kachunk!)");
  // new Audio('/insert.mp3').play()
}

export function playEjectSound() {
  console.log("🔊 [Sound Effect]: VHS Cartridge Ejected (Whirrr-pop!)");
  // new Audio('/eject.mp3').play()
}

export default function VHSPlayer({ insertingGame }: VHSPlayerProps) {
  return (
    <div className="w-full max-w-3xl mx-auto h-44 bg-[#181818] rounded-t-xl shadow-[0_30px_60px_rgba(0,0,0,0.8)] border-t border-[#333] border-l border-r flex flex-col items-center justify-start pt-10 relative overflow-hidden">
      
      {/* VCR Display Screen */}
      <div className="absolute top-5 left-8 flex items-center gap-3 bg-[#0A0A0A] px-4 py-2 rounded-sm border border-[#222] shadow-inner">
        <div className="w-1.5 h-1.5 rounded-full bg-red-500 shadow-[0_0_10px_rgba(239,68,68,1)] animate-pulse" />
        <span className="text-red-500 font-mono text-xs tracking-widest font-bold">12:00</span>
      </div>
      
      {/* Physical Buttons */}
      <div className="absolute top-6 right-8 flex gap-6">
        <div className="flex flex-col items-center gap-1.5 group cursor-pointer">
           <div className="w-12 h-3 bg-[#2A2A2A] rounded-sm border-b-[3px] border-[#111] shadow-[0_2px_4px_rgba(0,0,0,0.5)] group-active:border-b-0 group-active:translate-y-[3px] transition-all" />
           <span className="text-[#666] text-[8px] font-bold tracking-widest uppercase">Eject</span>
        </div>
        <div className="flex flex-col items-center gap-1.5 group cursor-pointer">
           <div className="w-8 h-3 bg-[#2A2A2A] rounded-full border-b-[3px] border-[#111] shadow-[0_2px_4px_rgba(0,0,0,0.5)] group-active:border-b-0 group-active:translate-y-[3px] transition-all" />
           <span className="text-[#666] text-[8px] font-bold tracking-widest uppercase">Power</span>
        </div>
      </div>

      <div className="absolute bottom-5 left-8 flex gap-1 opacity-30">
        <span className="text-white font-serif text-[9px] tracking-[0.4em] font-bold">KINETIC ARCADE VCR</span>
      </div>

      {/* The Slot (Dropzone) */}
      <div 
        id="vhs-dropzone"
        className="w-84 px-4 h-14 bg-[#0A0A0A] rounded-sm shadow-[inset_0_5px_15px_rgba(0,0,0,1)] border-t border-black border-b border-[#333] flex flex-col items-center justify-center relative mt-2 z-10"
      >
        {!insertingGame && (
          <span className="text-gray-600 text-[10px] tracking-[0.3em] uppercase font-bold">
            Inserta Cartucho
          </span>
        )}
        
        {/* Real cartridge inserting animation */}
        {insertingGame && (
          <motion.div 
            initial={{ y: -150, opacity: 1, scale: 0.8 }}
            animate={{ y: 20, opacity: 0 }}
            transition={{ duration: 1.0, ease: "easeInOut" }}
            className="absolute z-20 pointer-events-none"
          >
            <Cartridge isStatic {...insertingGame} />
          </motion.div>
        )}
      </div>

      {/* Front casing of the VCR (covers the cartridge as it goes down) */}
      <div className="absolute bottom-0 left-0 w-full h-[45px] bg-[#181818] border-t-4 border-[#111] z-30 pointer-events-none flex items-center justify-center">
         <div className="w-[350px] h-1.5 bg-[#0a0a0a] rounded-full opacity-50" />
      </div>
    </div>
  );
}
