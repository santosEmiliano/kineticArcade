import { useRef, useState, useEffect } from 'react';
import { useHandTracking } from '../context/HandTrackingContext';

// Premium curated colors for the drawing palette
const COLORS = [
  { id: 'ink', value: '#2B231D' },
  { id: 'cherry', value: '#D24A43' },
  { id: 'forest', value: '#5B7B7A' },
  { id: 'honey', value: '#E3B505' },
];

const SIZES = [
  { id: 'fine', size: 2 },
  { id: 'medium', size: 6 },
  { id: 'thick', size: 12 },
];

export default function WhiteboardExperience() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isDrawing = useRef(false)
  
  // Visual states controlled by the UI
  const [activeColor, setActiveColor] = useState(COLORS[0].value);
  const [activeSize, setActiveSize] = useState(SIZES[1].size);

  const { hands, cameraStatus, isPinching } = useHandTracking();

  const handleClear = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  const iniciarDibujo = (event: unknown) => {
    isDrawing.current = true;

    const rect = canvasRef.current.getBoundingClientRect();
    const scaleX = canvasRef.current.width / rect.width; 
    const scaleY = canvasRef.current.height / rect.height;  

    const x = event.nativeEvent.offsetX * scaleX;
    const y = event.nativeEvent.offsetY * scaleY;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.beginPath();
    ctx.lineWidth = activeSize;
    ctx.strokeStyle = activeColor;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.moveTo(x, y);
  }

  const dibujar = (event: unknown) => {
    if (!isDrawing.current) return;

    const rect = canvasRef.current.getBoundingClientRect();
    const scaleX = canvasRef.current.width / rect.width; 
    const scaleY = canvasRef.current.height / rect.height;  

    const x = event.nativeEvent.offsetX * scaleX;
    const y = event.nativeEvent.offsetY * scaleY;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.lineTo(x, y);
    ctx.stroke();
  }

  const detenerDibujo = (event: unknown) => {
    isDrawing.current = false;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.closePath();
  }

  useEffect(() => {
    if(!hands || !cameraStatus) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();

    const screenX = hands[8].x * window.innerWidth;
    const screenY = hands[8].y * window.innerHeight;

    const canvasX = screenX - rect.left;
    const canvasY = screenY - rect.top;

    const mockEvent = { nativeEvent: { offsetX: canvasX, offsetY: canvasY } };

    if(isPinching) {
      if (!isDrawing.current) {
        iniciarDibujo(mockEvent);
      } else {
        dibujar(mockEvent);
      }
    } else {
      if (isDrawing.current) {
        detenerDibujo(mockEvent);
      }
    }
  }, [hands, cameraStatus, isPinching]);

  return (
    <div className="w-full h-[600px] bg-white rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.15)] border border-cozy-200 relative overflow-hidden flex flex-col items-center justify-center">
      
      {/* Floating Glassmorphism Toolbar */}
      <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-white/70 backdrop-blur-xl px-8 py-3 rounded-full border border-white/50 shadow-[0_8px_30px_rgba(0,0,0,0.08)] flex items-center gap-8 z-20">
        
        {/* Color Tools */}
        <div className="flex items-center gap-3">
          {COLORS.map(color => (
            <button
              key={color.id}
              onClick={() => setActiveColor(color.value)}
              className={`w-7 h-7 rounded-full transition-all duration-300 ${
                activeColor === color.value 
                  ? 'scale-125 shadow-md ring-2 ring-offset-2 ring-cozy-300' 
                  : 'hover:scale-110 opacity-70 hover:opacity-100'
              }`}
              style={{ backgroundColor: color.value }}
              title={`Color ${color.id}`}
            />
          ))}
        </div>

        {/* Separator */}
        <div className="w-px h-8 bg-cozy-200/50 rounded-full" />

        {/* Brush Size Tools */}
        <div className="flex items-center gap-4">
          {SIZES.map(preset => (
            <button
              key={preset.id}
              onClick={() => setActiveSize(preset.size)}
              className="flex items-center justify-center w-8 h-8 rounded-full hover:bg-black/5 transition-colors group"
              title={`Grosor ${preset.size}px`}
            >
              <div 
                className={`rounded-full transition-all duration-300 ${
                  activeSize === preset.size 
                    ? 'scale-110 shadow-sm' 
                    : 'opacity-30 group-hover:opacity-60'
                }`}
                style={{ 
                  width: preset.size + 4, 
                  height: preset.size + 4, 
                  backgroundColor: activeColor 
                }}
              />
            </button>
          ))}
        </div>

        {/* Separator */}
        <div className="w-px h-8 bg-cozy-200/50 rounded-full" />

        {/* Clear Button */}
        <button 
          onClick={handleClear}
          className="flex items-center gap-2 text-xs font-bold tracking-[0.15em] text-cozy-500 hover:text-[#D24A43] hover:bg-red-50 px-4 py-2 rounded-full transition-all active:scale-95"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 6h18"></path><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
          </svg>
          LIMPIAR
        </button>

      </div>

      {/* Optional Background Grid for drawing guidance */}
      <div 
        className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none" 
        style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #000 1px, transparent 0)', backgroundSize: '24px 24px' }}
      />
      
      <canvas 
        ref={canvasRef}
        className="absolute inset-0 w-full h-full z-10 cursor-crosshair touch-none"
        width={1000}
        height={600}
        onMouseDown={iniciarDibujo}
        onMouseMove={dibujar}
        onMouseUp={detenerDibujo}
        onMouseLeave={detenerDibujo}
      />
      
    </div>
  );
}
