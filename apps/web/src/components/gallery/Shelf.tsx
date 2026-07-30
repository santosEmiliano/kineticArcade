import React from 'react';

interface ShelfProps {
  children: React.ReactNode;
  currentPage: number;
  totalPages: number;
  activeTab: 'game' | 'experience';
  onToggleTab: () => void;
}

export default function Shelf({ children, currentPage, totalPages, activeTab, onToggleTab }: ShelfProps) {
  return (
    <div className="w-full max-w-3xl mx-auto relative flex flex-col drop-shadow-xl z-30 mt-6">
      
      {/* Wooden Arcade Plaque (Clickable Toggle!) */}
      <button 
        onClick={onToggleTab}
        className="absolute -top-6 -left-4 z-50 bg-[#4D392C] pl-3 pr-4 py-2 rounded-md shadow-[0_4px_10px_rgba(0,0,0,0.5)] border-b-4 border-[#35251C] flex items-center gap-4 hover:brightness-125 active:translate-y-1 active:border-b-2 transition-all cursor-pointer group"
      >
         {/* Nail */}
         <div className="w-1.5 h-1.5 rounded-full bg-[#A39E99] shadow-[inset_0_1px_2px_rgba(0,0,0,0.5)]" />
         
         {/* Text */}
         <div className="flex items-center gap-2">
            <span className="text-xl leading-none group-hover:scale-110 transition-transform">
              {activeTab === 'game' ? '🕹️' : '🎨'}
            </span>
            <span className="text-cozy-200 font-bold tracking-widest text-sm pt-0.5">
              {activeTab === 'game' ? 'ARCADE' : 'EXPERIENCIAS'}
            </span>
            {/* Pequeño indicador de que es clickeable */}
            <span className="text-[#8B5A2B] text-[10px] ml-1 opacity-0 group-hover:opacity-100 transition-opacity">
              (CLICK)
            </span>
         </div>
         
         {/* Pagination Inset */}
         <div className="bg-[#35251C] text-cozy-200 px-3 py-1 rounded-sm font-mono text-xs font-bold tracking-widest shadow-[inset_0_2px_4px_rgba(0,0,0,0.5)] ml-2">
           {String(currentPage + 1).padStart(2, '0')} / {String(Math.max(1, totalPages)).padStart(2, '0')}
         </div>
      </button>

      {/* Top Wood Plank */}
      <div className="w-full h-6 bg-[#8B5A2B] border-t-4 border-t-[#A36D39] border-b-8 border-b-[#5C3A21] rounded-t-md shadow-[0_4px_10px_rgba(0,0,0,0.3)] z-20 relative" />
      
      {/* Main Shelf Body (Open back, thick wooden sides) */}
      <div className="w-[96%] mx-auto relative flex border-l-20 border-r-20 border-[#66411C] bg-black/5 min-h-50 shadow-inner">
        
        {/* The horizontal shelf floor */}
        <div className="absolute -bottom-2 -left-6 -right-6 h-8 bg-[#8B5A2B] border-t-2 border-t-[#A36D39] border-b-8 border-b-[#5C3A21] rounded-sm shadow-[0_10px_20px_rgba(0,0,0,0.4)] z-10" />
        
        {/* Cartridges Container */}
        <div className="w-full flex justify-center flex-wrap gap-8 px-6 pb-6 pt-10 relative z-30">
          {React.Children.map(children, (child, index) => (
            <div key={index} className="transform hover:-translate-y-2 transition-transform duration-300">
              {child}
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
