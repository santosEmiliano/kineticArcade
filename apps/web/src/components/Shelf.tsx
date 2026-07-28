import React from 'react';

interface ShelfProps {
  children: React.ReactNode;
}

export default function Shelf({ children }: ShelfProps) {
  return (
    <div className="w-full max-w-3xl mx-auto relative flex flex-col drop-shadow-xl z-30">
      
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
