import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Shelf from '../components/Shelf';
import Cartridge from '../components/Cartridge';
import VHSPlayer, { playInsertSound } from '../components/VHSPlayer';

// Get all available game engine files
const enginePaths = Object.keys(import.meta.glob('../games/*Engine.tsx'));
const availableIds = enginePaths.map(path => {
  const match = path.match(/\/games\/(.+)Engine\.tsx$/);
  return match ? match[1].replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase() : '';
});

const ALL_GAMES_METADATA = [
  { id: 'pong', title: 'Pong', subtitle: 'el clásico', icon: <span className="text-4xl text-cozy-900">⬛</span> },
  { id: 'space-invaders', title: 'Space Invaders', subtitle: 'apunta y dispara', icon: <span className="text-4xl text-[#6D8A68]">👾</span> },
];

const GAMES = ALL_GAMES_METADATA.filter(game => availableIds.includes(game.id));

export default function Home() {
  const navigate = useNavigate();
  const [insertingId, setInsertingId] = useState<string | null>(null);
  
  const [currentPage, setCurrentPage] = useState(0);
  const itemsPerPage = 3;
  const totalPages = Math.ceil(GAMES.length / itemsPerPage);

  const displayedGames = GAMES.slice(currentPage * itemsPerPage, (currentPage + 1) * itemsPerPage);

  const nextPage = () => {
    if (currentPage < totalPages - 1) setCurrentPage(p => p + 1);
  };
  const prevPage = () => {
    if (currentPage > 0) setCurrentPage(p => p - 1);
  };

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
            PÁGINA {String(currentPage + 1).padStart(2, '0')} / {String(Math.max(1, totalPages)).padStart(2, '0')}
          </div>
          <div className="text-[#8B5A2B] text-xs font-bold tracking-widest uppercase bg-white/40 px-5 py-2 rounded-full shadow-sm backdrop-blur-sm border border-white/50">
            🖱️ Arrastra un cartucho al VHS
          </div>
        </div>

        {/* Transparent Shelf Container with Pagination */}
        <div className="mx-8 relative z-30 flex items-center justify-center gap-8">
          
          <button 
             onClick={prevPage}
             disabled={currentPage === 0}
             className="w-12 h-12 flex-shrink-0 bg-[#2B231D] text-[#E6D8CA] rounded-full shadow-[0_5px_15px_rgba(0,0,0,0.5)] flex items-center justify-center text-xl font-bold disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#3B3028] transition-colors border-2 border-[#4A3B2F]"
          >
             {'<'}
          </button>

          <Shelf>
            {displayedGames.map((game) => (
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

          <button 
             onClick={nextPage}
             disabled={currentPage >= totalPages - 1}
             className="w-12 h-12 flex-shrink-0 bg-[#2B231D] text-[#E6D8CA] rounded-full shadow-[0_5px_15px_rgba(0,0,0,0.5)] flex items-center justify-center text-xl font-bold disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#3B3028] transition-colors border-2 border-[#4A3B2F]"
          >
             {'>'}
          </button>
        </div>
      </div>

      {/* BOTTOM SECTION: CONSOLE */}
      <div className="mt-8 relative z-20">
        <VHSPlayer insertingGame={GAMES.find(g => g.id === insertingId)} />
      </div>
      
    </motion.main>
  );
}