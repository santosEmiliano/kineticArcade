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
      <div className="flex justify-center flex-wrap gap-8 pb-12 pt-8 px-8">
        {React.Children.map(children, (child, index) => (
          <div key={index}>
            {child}
          </div>
        ))}
      </div>
    </div>
  );
}
