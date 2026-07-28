import { motion } from 'framer-motion';
import { Power } from 'lucide-react';
import React from 'react';

export interface CartridgeProps {
  id: string;
  title: string;
  subtitle: string;
  icon?: React.ReactNode;
  onDragEnd?: (event: any, info: any) => void;
}

export default function Cartridge({ id, title, subtitle, icon, onDragEnd }: CartridgeProps) {
  return (
    <motion.div
      drag
      dragSnapToOrigin
      dragElastic={0.2}
      whileHover={{ y: -5 }}
      whileTap={{ scale: 0.95, cursor: "grabbing" }}
      onDragEnd={onDragEnd}
      className="relative flex-shrink-0 w-48 h-56 bg-cozy-200 rounded-xl shadow-lg border border-cozy-300/50 flex flex-col justify-between overflow-hidden cursor-grab hover:shadow-xl transition-shadow"
      style={{ touchAction: "none" }}
    >
      {/* Artwork Area */}
      <div className="flex-1 flex items-center justify-center bg-gradient-to-b from-transparent to-cozy-800/5">
        {icon || <div className="w-16 h-16 bg-cozy-800 rounded-sm opacity-20" />}
      </div>
      
      {/* Label Area (Bottom white tag) */}
      <div className="h-20 bg-[#F9F6F0] border-t border-cozy-300/50 p-3 flex flex-col justify-center relative">
        <h3 className="text-cozy-900 font-bold text-lg leading-tight">{title}</h3>
        <p className="text-cozy-800/60 text-xs font-medium tracking-wider lowercase">{subtitle}</p>
        
        <div className="absolute bottom-3 right-3 w-5 h-5 rounded-full border border-cozy-800/30 flex items-center justify-center">
          <Power className="w-2.5 h-2.5 text-cozy-800/60" />
        </div>
      </div>
    </motion.div>
  );
}
