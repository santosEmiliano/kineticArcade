import React from 'react';

interface ShelfProps {
  children: React.ReactNode;
  currentPage: number;
  totalPages: number;
}

export default function Shelf({ children, currentPage, totalPages }: ShelfProps) {
  return (
    <div className="w-full max-w-3xl mx-auto relative flex flex-col drop-shadow-xl z-30 mt-6">
      
      {/* Wooden Arcade Plaque (Perfectly pinned to the top-left of the shelf) */}
      <div className="absolute -top-6 -left-4 z-50 bg-[#4D392C] pl-3 pr-4 py-2 rounded-md shadow-[0_4px_10px_rgba(0,0,0,0.5)] border-b-[4px] border-[#35251C] flex items-center gap-4">
         {/* Nail */}
         <div className="w-1.5 h-1.5 rounded-full bg-[#A39E99] shadow-[inset_0_1px_2px_rgba(0,0,0,0.5)]" />
         
         {/* Text */}
         <div className="flex items-center gap-2">
            <span className="text-xl leading-none">🕹️</span>
            <span className="text-[#E6D8CA] font-bold tracking-widest text-sm pt-0.5">ARCADE</span>
         </div>
         
         {/* Pagination Inset */}
         <div className="bg-[#35251C] text-[#E6D8CA] px-3 py-1 rounded-sm font-mono text-xs font-bold tracking-widest shadow-[inset_0_2px_4px_rgba(0,0,0,0.5)]">
           {String(currentPage + 1).padStart(2, '0')} / {String(Math.max(1, totalPages)).padStart(2, '0')}
         </div>
      </div>

      {/* Top Wood Plank */}
      <div className="w-full h-6 bg-[#8B5A2B] border-t-4 border-[#A36D39] border-b-8 border-[#5C3A21] rounded-t-md shadow-[0_4px_10px_rgba(0,0,0,0.3)] z-20 relative" />
      
      {/* Main Shelf Body (Open back, thick wooden sides) */}
      <div className="w-[96%] mx-auto relative flex border-l-[20px] border-r-[20px] border-[#66411C] bg-black/5 min-h-[200px] shadow-inner">
        
        {/* The horizontal shelf floor */}
        <div className="absolute -bottom-2 -left-6 -right-6 h-8 bg-[#8B5A2B] border-t-2 border-[#A36D39] border-b-8 border-[#5C3A21] rounded-sm shadow-[0_10px_20px_rgba(0,0,0,0.4)] z-10" />
        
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
