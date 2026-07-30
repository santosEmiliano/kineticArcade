import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Cartridge from './Cartridge';
import { useHandTracking } from '../context/HandTrackingContext';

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
  const { cameraStatus } = useHandTracking();
  const [time, setTime] = useState(new Date());
  const [showColon, setShowColon] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
      setShowColon((prev) => !prev);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const hours = String(time.getHours()).padStart(2, '0');
  const minutes = String(time.getMinutes()).padStart(2, '0');

  return (
    <div className="w-full max-w-3xl mx-auto h-44 bg-[#1F1F1F] rounded-t-lg shadow-[0_30px_60px_rgba(0,0,0,0.8)] border-t border-[#444] border-l border-r border-[#111] flex flex-col items-center justify-start pt-10 relative overflow-hidden">
      
      {/* Top Glossy Bezel */}
      <div className="absolute top-0 left-0 w-full h-12 bg-gradient-to-b from-white/10 to-transparent pointer-events-none" />

      {/* VCR Display Screen */}
      <div className="absolute top-5 left-8 flex items-center gap-3 bg-[#0A0A0A] px-4 py-2 rounded-sm border border-[#222] shadow-[inset_0_0_10px_rgba(0,0,0,1)] z-40">
        <div className={`w-1.5 h-1.5 rounded-full transition-colors ${cameraStatus ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,1)]' : 'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,1)]'}`} />
        <span className="text-red-500 font-mono text-xs tracking-widest font-bold">
          {hours}<span className={showColon ? 'opacity-100' : 'opacity-0'}>:</span>{minutes}
        </span>
      </div>
      
      {/* Physical Buttons */}
      <div className="absolute top-6 right-8 flex gap-6 z-40">
        <div className="flex flex-col items-center gap-1.5 group cursor-pointer">
           <div className="w-12 h-3 bg-[#2A2A2A] rounded-sm border-b-[3px] border-[#111] shadow-[0_2px_4px_rgba(0,0,0,0.5)] group-active:border-b-0 group-active:translate-y-[3px] transition-all relative">
             <div className={`absolute top-0.5 right-1.5 w-1.5 h-1.5 rounded-full ${cameraStatus && showColon ? 'bg-red-500 shadow-[0_0_6px_rgba(239,68,68,1)]' : 'bg-[#111]'}`} />
           </div>
           <span className="text-[#666] text-[8px] font-bold tracking-widest uppercase">REC</span>
        </div>
        <div className="flex flex-col items-center gap-1.5 group cursor-pointer">
           <div className="w-8 h-3 bg-[#2A2A2A] rounded-full border-b-[3px] border-[#111] shadow-[0_2px_4px_rgba(0,0,0,0.5)] group-active:border-b-0 group-active:translate-y-[3px] transition-all relative">
             <div className={`absolute top-0.5 right-1.5 w-1.5 h-1.5 rounded-full ${cameraStatus ? 'bg-green-500 shadow-[0_0_6px_rgba(34,197,94,1)]' : 'bg-[#111]'}`} />
           </div>
           <span className="text-[#666] text-[8px] font-bold tracking-widest uppercase">Power</span>
        </div>
      </div>

      <div className="absolute bottom-5 left-8 flex gap-1 opacity-30 z-40">
        <span className="text-white font-serif text-[9px] tracking-[0.4em] font-bold">KINETIC ARCADE VCR</span>
      </div>

      {/* The Slot (Dropzone) */}
      <div 
        id="vhs-dropzone"
        className="w-84 px-4 h-14 bg-[#0A0A0A] rounded-sm shadow-[inset_0_5px_15px_rgba(0,0,0,1)] border-t border-black border-b border-[#333] flex flex-col items-center justify-center relative mt-2 z-10"
      >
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

      {/* Dynamic Helper Text */}
      <div className="mt-3 z-40">
        <span className="text-[#888] text-[9px] tracking-[0.2em] font-bold uppercase">
          {cameraStatus ? "Cierra el puño y arrastra un cartucho aquí" : "Inserta un cartucho aquí"}
        </span>
      </div>

      {/* Front casing of the VCR (covers the cartridge as it goes down) */}
      <div className="absolute bottom-0 left-0 w-full h-[50px] bg-[#181818] border-t-2 border-[#111] z-30 pointer-events-none flex items-center justify-between px-10 shadow-[0_-5px_15px_rgba(0,0,0,0.5)]">
         {/* Silver Feet */}
         <div className="absolute -bottom-2 left-8 w-16 h-4 bg-gradient-to-b from-gray-300 to-gray-500 rounded-b-md shadow-md" />
         <div className="absolute -bottom-2 right-8 w-16 h-4 bg-gradient-to-b from-gray-300 to-gray-500 rounded-b-md shadow-md" />
         
         <div className="w-[300px] h-2 bg-[#0a0a0a] rounded-full opacity-50 mx-auto shadow-inner" />
      </div>
    </div>
  );
}
