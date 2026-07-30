import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Shelf from '../components/Shelf';
import Cartridge from '../components/Cartridge';
import VHSPlayer, { playInsertSound } from '../components/VHSPlayer';

const GAMES = [
  { id: 'tetris', title: 'Tetris', subtitle: 'encajar piezas', icon: <span className="text-4xl text-[#B25A40]">🧩</span> },
  { id: 'pong', title: 'Pong', subtitle: 'el clásico', icon: <span className="text-4xl text-cozy-900">⬛</span> },
  { id: 'space-invaders', title: 'Space Invaders', subtitle: 'apunta y dispara', icon: <span className="text-4xl text-[#6D8A68]">👾</span> }
];

export default function Home() {
  const navigate = useNavigate();
  const [insertingId, setInsertingId] = useState<string | null>(null);

  const handleDragEnd = (e: any, info: any, gameId: string) => {
    // Obtenemos las coordenadas exactas del mouse/dedo al soltar
    const { x, y } = info.point;
    const dropzone = document.getElementById('vhs-dropzone');
    
    if (dropzone) {
      const rect = dropzone.getBoundingClientRect();
      // Matemáticamente comprobamos si el puntero cayó dentro de la ranura
      if (x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom) {
        
        playInsertSound();
        setInsertingId(gameId);
        
        // Esperamos 1 segundo para que la animación termine, y navegamos al juego
        setTimeout(() => {
          navigate(`/game/${gameId}`);
        }, 1000);
      }
    }
  };

  return (
    <motion.main 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
      className="w-full h-full flex flex-col justify-between pt-4"
    >
      
      {/* MID SECTION: SHELF */}
      <div className="flex-1 flex flex-col justify-center max-w-7xl mx-auto w-full mt-4">
        
        {/* Centered UI Tabs */}
        <div className="flex justify-center items-center gap-6 mb-8 mt-2 w-full">
          <button className="bg-[#2B231D] text-white px-6 py-2 rounded-full font-bold text-xs tracking-widest shadow-[0_4px_10px_rgba(0,0,0,0.2)] hover:bg-[#3B3028] transition-colors border border-[#4A3B2F]">
            🕹️ MODO ARCADE
          </button>
          <div className="bg-[#E6D8CA]/50 text-[#2B231D] px-5 py-2 rounded-full font-mono text-xs font-bold shadow-inner border border-[#C2B09F]/30 backdrop-blur-sm">
            PÁGINA 01 / 02
          </div>
          <div className="text-[#8B5A2B] text-xs font-bold tracking-widest uppercase bg-white/40 px-5 py-2 rounded-full shadow-sm backdrop-blur-sm border border-white/50">
            🖱️ Arrastra un cartucho al VHS
          </div>
        </div>

        {/* Transparent Shelf Container */}
        <div className="mx-8 relative z-30">
          <Shelf>
            {GAMES.map((game) => (
              <div key={game.id} style={{ opacity: insertingId === game.id ? 0 : 1 }} className="transition-opacity duration-300">
                <Cartridge
                  id={game.id}
                  title={game.title}
                  subtitle={game.subtitle}
                  icon={game.icon}
                  onDragEnd={(e, info) => handleDragEnd(e, info, game.id)}
                />
              </div>
            ))}
          </Shelf>
        </div>
      </div>

      {/* BOTTOM SECTION: CONSOLE */}
      <div className="mt-8 relative z-20">
        <VHSPlayer insertingGame={GAMES.find(g => g.id === insertingId)} />
      </div>
      
    </motion.main>
  );
}