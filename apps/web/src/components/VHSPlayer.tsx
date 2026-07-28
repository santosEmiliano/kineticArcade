import React from 'react';
import { motion } from 'framer-motion';

interface VHSPlayerProps {
  isInserting?: boolean;
}

export function playInsertSound() {
  console.log("🔊 [Sound Effect]: VHS Cartridge Inserted (Kachunk!)");
  // new Audio('/insert.mp3').play()
}

export function playEjectSound() {
  console.log("🔊 [Sound Effect]: VHS Cartridge Ejected (Whirrr-pop!)");
  // new Audio('/eject.mp3').play()
}

export default function VHSPlayer({ isInserting }: VHSPlayerProps) {
  return (
    <div className="w-full max-w-2xl mx-auto h-40 bg-[#1A1A1A] rounded-t-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] border-t border-[#333] border-l border-r flex flex-col items-center justify-center relative overflow-hidden">
      
      {/* VCR Details */}
      <div className="absolute top-4 left-6 flex items-center gap-3 bg-black px-3 py-1 rounded-sm border border-[#222]">
        <div className="w-1.5 h-1.5 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)]" />
        <span className="text-red-500 font-mono text-[10px] tracking-widest font-bold">12:00</span>
      </div>
      
      <div className="absolute top-4 right-6 flex gap-3">
        <div className="w-10 h-2.5 bg-[#222] rounded-sm border-b border-white/10 shadow-inner" />
        <div className="w-10 h-2.5 bg-[#222] rounded-sm border-b border-white/10 shadow-inner" />
      </div>

      <div className="absolute bottom-4 left-6 flex gap-1 opacity-20">
        <span className="text-white font-serif text-[10px] tracking-widest">KINETIC ARCADE</span>
      </div>

      {/* The Slot (Dropzone) */}
      <div 
        id="vhs-dropzone"
        className="w-80 h-14 bg-[#0A0A0A] rounded-sm shadow-[inset_0_5px_15px_rgba(0,0,0,1)] border-t border-black border-b border-[#333] flex flex-col items-center justify-center relative overflow-hidden mt-4"
      >
        {!isInserting && (
          <span className="text-gray-600 text-[10px] tracking-[0.3em] uppercase font-bold">
            Inserta Cartucho
          </span>
        )}
        
        {/* Placeholder animation for when a cartridge is dropped in */}
        {isInserting && (
          <motion.div 
            initial={{ y: -60, opacity: 1 }}
            animate={{ y: 30, opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeIn" }}
            className="absolute w-72 h-12 bg-gray-300 rounded-sm border border-gray-400 shadow-xl"
          />
        )}
      </div>
    </div>
  );
}
