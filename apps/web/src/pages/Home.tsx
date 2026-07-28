import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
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
    <main className="w-full h-full flex flex-col justify-between pt-4">
      
      {/* MID SECTION: SHELF */}
      <div className="flex-1 flex flex-col justify-center max-w-7xl mx-auto w-full mt-4">
        
        {/* Mockup Tabs */}
        <div className="flex gap-4 px-8 mb-4">
          <button className="bg-cozy-800 text-white px-6 py-2 rounded-md font-bold text-sm shadow-md hover:bg-cozy-900 transition-colors">
            🕹️ ARCADE
          </button>
          <div className="bg-[#2B231D] text-[#C2B09F] px-4 py-2 rounded-md font-mono text-sm shadow-inner">
            01 / 02
          </div>
          <div className="ml-auto text-cozy-800/50 text-sm font-medium tracking-wide self-end pb-2">
            🖱️ Arrastra un cartucho hasta la consola
          </div>
        </div>

        {/* Shelf Background Asset (Placeholder) */}
        <div className="bg-[#F3EBE1] border-[3px] border-[#634E3F] rounded-[2rem] mx-8 shadow-inner relative z-30">
          <Shelf>
            {GAMES.map((game) => (
              <Cartridge
                key={game.id}
                id={game.id}
                title={game.title}
                subtitle={game.subtitle}
                icon={game.icon}
                onDragEnd={(e, info) => handleDragEnd(e, info, game.id)}
              />
            ))}
          </Shelf>
        </div>
      </div>

      {/* BOTTOM SECTION: CONSOLE */}
      <div className="mt-8 relative z-20">
        <VHSPlayer isInserting={insertingId !== null} />
      </div>
      
    </main>
  );
}