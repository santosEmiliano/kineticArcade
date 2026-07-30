import { motion } from 'framer-motion';
import { Power } from 'lucide-react';
import React from 'react';

export interface CartridgeProps {
  id: string;
  title: string;
  subtitle: string;
  icon?: React.ReactNode;
  onDragEnd?: (event: any, info: any) => void;
  isStatic?: boolean;
}

export default function Cartridge({ id, title, subtitle, icon, onDragEnd, isStatic }: CartridgeProps) {
  return (
    <motion.div
      drag={!isStatic}
      dragSnapToOrigin={!isStatic}
      dragElastic={0.2}
      whileHover={isStatic ? {} : { y: -8, scale: 1.02 }}
      whileTap={isStatic ? {} : { scale: 0.95, cursor: "grabbing" }}
      onDragEnd={onDragEnd}
      className={`relative flex-shrink-0 w-48 h-64 bg-[#262626] rounded-md shadow-[0_10px_20px_rgba(0,0,0,0.5)] border-t-2 border-[#4A4A4A] border-b-[6px] border-[#0A0A0A] border-l-2 border-r-2 border-[#1A1A1A] flex flex-col items-center p-3 overflow-hidden z-40 ${!isStatic ? 'cursor-grab group' : ''}`}
      style={{ touchAction: "none" }}
    >
      {/* Molded plastic ridges at the top */}
      <div className="w-[70%] flex justify-between px-2 mt-1">
         <div className="w-1.5 h-6 bg-[#111] rounded-full shadow-[inset_0_2px_4px_rgba(0,0,0,1)]" />
         <div className="w-1.5 h-6 bg-[#111] rounded-full shadow-[inset_0_2px_4px_rgba(0,0,0,1)]" />
         <div className="w-1.5 h-6 bg-[#111] rounded-full shadow-[inset_0_2px_4px_rgba(0,0,0,1)]" />
         <div className="w-1.5 h-6 bg-[#111] rounded-full shadow-[inset_0_2px_4px_rgba(0,0,0,1)]" />
         <div className="w-1.5 h-6 bg-[#111] rounded-full shadow-[inset_0_2px_4px_rgba(0,0,0,1)]" />
      </div>
      
      {/* VHS Tape Window */}
      <div className="w-full h-16 bg-[#0A0A0A] rounded-lg mt-4 relative border-t-2 border-black border-b border-[#3A3A3A] flex justify-between items-center px-4 overflow-hidden shadow-inner">
        {/* Left Reel */}
        <div className="w-12 h-12 rounded-full border-4 border-[#1A1A1A] flex items-center justify-center relative z-10 bg-[#111]">
           <div className="w-3 h-3 bg-[#444] rounded-full shadow-inner" />
        </div>
        {/* Center tape bridge */}
        <div className="absolute top-1/2 left-0 w-full h-6 bg-[#111] -translate-y-1/2 flex flex-col justify-between py-1">
          <div className="w-full h-[1px] bg-white/5" />
          <div className="w-full h-[1px] bg-white/5" />
        </div>
        {/* Right Reel */}
        <div className="w-12 h-12 rounded-full border-4 border-[#1A1A1A] flex items-center justify-center relative z-10 bg-[#111]">
           <div className="w-3 h-3 bg-[#444] rounded-full shadow-inner" />
        </div>
      </div>
      
      {/* Front Sticker Label */}
      <div className="w-full h-24 bg-[#F3EBE1] rounded-sm mt-4 relative shadow-[0_2px_5px_rgba(0,0,0,0.8)] border-b border-r border-[#D3C9BC] flex flex-col items-center justify-center overflow-hidden">
        
        {/* Classic red VHS stripe */}
        <div className="absolute top-0 left-0 w-full h-3 bg-[#B25A40] opacity-90 border-b border-[#8A422D]" />
        
        {/* Icon & Details */}
        <div className="mt-3 flex gap-3 items-center w-full px-4">
          <div className="scale-75 drop-shadow-sm bg-white/50 p-1 rounded-md">
             {icon}
          </div>
          <div className="flex flex-col items-start w-full">
            <h3 className="text-[#2B231D] font-black text-sm leading-tight uppercase tracking-widest">{title}</h3>
            <p className="text-[#8C7A6B] text-[8px] font-bold tracking-widest uppercase mt-0.5">{subtitle}</p>
          </div>
        </div>
        
        {/* Side label details */}
        <div className="absolute bottom-1 right-2 text-[6px] font-mono font-bold text-gray-400">
          SP / EP / LP
        </div>
        <div className="absolute bottom-1 left-2 text-[6px] font-mono font-bold text-gray-400">
          T-120
        </div>
      </div>

    </motion.div>
  );
}
