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
    <div className="w-full h-[600px] bg-black/10 backdrop-blur-md rounded-2xl border-2 border-white/20 relative overflow-hidden flex flex-col items-center justify-center">
      <h2 className="text-3xl font-serif text-cozy-800 mb-4 pointer-events-none">Lienzo de Experiencia</h2>
      <p className="text-cozy-600 font-mono text-sm pointer-events-none">El componente envolvente es totalmente invisible.</p>
    </div>
  );
}
