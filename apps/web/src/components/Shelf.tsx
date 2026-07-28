import React from 'react';

interface ShelfProps {
  children: React.ReactNode;
}

export default function Shelf({ children }: ShelfProps) {
  return (
    <div className="w-full relative py-8">
      {/* Central line of the shelf (based on the mockup) */}
      <div className="absolute top-[60%] left-0 right-0 h-[2px] bg-cozy-800/20 -z-10" />
      
      {/* Scrollable container for the cartridges */}
      <div className="flex gap-8 overflow-x-auto pb-12 pt-8 px-8 snap-x snap-mandatory hide-scrollbar">
        {React.Children.map(children, (child, index) => (
          <div key={index} className="snap-center">
            {child}
          </div>
        ))}
      </div>
    </div>
  );
}
