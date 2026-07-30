import { useEffect, useRef } from 'react';
import { useHandTracking } from '../context/HandTrackingContext';

export default function WhiteboardExperience() {
  const { hands, isPinching } = useHandTracking();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Todo: Implement continuous drawing logic using Canvas API
  useEffect(() => {
    // Placeholder effect
  }, [hands, isPinching]);

  return (
    <div className="w-full h-[600px] bg-white rounded-2xl shadow-xl border-4 border-cozy-200 relative overflow-hidden flex flex-col items-center justify-center">
      <h2 className="text-3xl font-serif text-cozy-300 mb-4 pointer-events-none">Virtual Whiteboard</h2>
      <p className="text-cozy-400 font-mono text-sm pointer-events-none">Proximamente...</p>
      
      {/* The actual drawing canvas */}
      <canvas 
        ref={canvasRef}
        className="absolute inset-0 w-full h-full cursor-crosshair z-10"
        width={1000}
        height={600}
      />
    </div>
  );
}
