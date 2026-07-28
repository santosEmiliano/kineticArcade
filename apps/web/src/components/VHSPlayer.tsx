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
    <div className="w-full h-64 bg-[#634E3F] rounded-t-[3rem] shadow-2xl border-t-8 border-[#4A3B2F] flex flex-col items-center justify-center relative overflow-hidden">
      
      {/* Decorative details */}
      <div className="absolute top-8 left-20 w-3 h-3 rounded-full bg-cozy-accent/80 shadow-[0_0_10px_rgba(178,90,64,0.8)]" />
      
      <div className="absolute top-10 left-32 flex gap-2 opacity-30">
        <span className="text-white font-bold">~ ~</span>
      </div>
      <div className="absolute top-10 right-32 flex gap-2 opacity-30">
        <span className="text-white font-bold">~ ~</span>
      </div>

      <div className="absolute bottom-4 right-8 opacity-40">
        <span className="text-3xl">🪴</span>
      </div>

      {/* The Slot (Dropzone) */}
      <div 
        id="vhs-dropzone"
        className="w-96 h-16 bg-[#2B231D] rounded-lg shadow-inner border-t-4 border-black/50 flex flex-col items-center justify-center relative overflow-hidden"
      >
        {!isInserting && (
          <span className="text-cozy-300/80 text-xs tracking-[0.2em] uppercase font-bold mt-1">
            Inserta un cartucho
          </span>
        )}
        
        {/* Placeholder animation for when a cartridge is dropped in */}
        {isInserting && (
          <motion.div 
            initial={{ y: -60, opacity: 1 }}
            animate={{ y: 30, opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeIn" }}
            className="absolute w-72 h-14 bg-cozy-200 rounded-md border border-cozy-300 shadow-xl"
          />
        )}
      </div>
    </div>
  );
}
