import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import type { PanInfo } from 'framer-motion';
import Shelf from '../components/gallery/Shelf';
import Cartridge from '../components/gallery/Cartridge';
import VHSPlayer from '../components/gallery/VHSPlayer';
import { playInsertSound } from '../components/common/utils'

// Get all available game engine files
const enginePaths = Object.keys(import.meta.glob('../games/*Engine.tsx'));
const availableGameIds = enginePaths.map(path => {
  const match = path.match(/\/games\/(.+)Engine\.tsx$/);
  return match ? match[1].replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase() : '';
});

// Get all available experience engine files
const experiencePaths = Object.keys(import.meta.glob('../experiences/*Experience.tsx'));
const availableExperienceIds = experiencePaths.map(path => {
  const match = path.match(/\/experiences\/(.+)Experience\.tsx$/);
  return match ? match[1].replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase() : '';
});

const ALL_GAMES_METADATA = [
  { id: 'pong', title: 'Pong', subtitle: 'el clásico', icon: <span className="text-4xl text-cozy-900">⬛</span>, type: 'game' as const },
  { id: 'space-invaders', title: 'Space Invaders', subtitle: 'apunta y dispara', icon: <span className="text-4xl text-[#6D8A68]">👾</span>, type: 'game' as const },
];

const ALL_EXPERIENCES_METADATA = [
  { id: 'whiteboard', title: 'Whiteboard', subtitle: 'dibuja en el aire', icon: <span className="text-4xl text-cozy-900">🎨</span>, type: 'experience' as const },
];

const GAMES = ALL_GAMES_METADATA.filter(game => availableGameIds.includes(game.id));
const EXPERIENCES = ALL_EXPERIENCES_METADATA.filter(exp => availableExperienceIds.includes(exp.id));
const ALL_ITEMS = [...GAMES, ...EXPERIENCES];

export default function Home() {
  const navigate = useNavigate();
  const [insertingId, setInsertingId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'game' | 'experience'>('game');
  
  const [currentPage, setCurrentPage] = useState(0);
  const itemsPerPage = 3;
  const currentItems = activeTab === 'game' ? GAMES : EXPERIENCES;
  const totalPages = Math.max(1, Math.ceil(currentItems.length / itemsPerPage));

  const displayedItems = currentItems.slice(currentPage * itemsPerPage, (currentPage + 1) * itemsPerPage);

  const handleTabChange = () => {
    setActiveTab(activeTab === 'game' ? 'experience' : 'game');
    setCurrentPage(0);
  };

  const nextPage = () => {
    if (currentPage < totalPages - 1) setCurrentPage(p => p + 1);
  };
  const prevPage = () => {
    if (currentPage > 0) setCurrentPage(p => p - 1);
  };

  const handleDragEnd = (_e: MouseEvent | TouchEvent | PointerEvent, info: PanInfo, itemId: string, type: 'game' | 'experience') => {
    // Obtenemos las coordenadas exactas del mouse/dedo al soltar
    const { x, y } = info.point;
    const dropzone = document.getElementById('vhs-dropzone');
    
    if (dropzone) {
      const rect = dropzone.getBoundingClientRect();
      // Matemáticamente comprobamos si el puntero cayó dentro de la ranura
      if (x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom) {
        
        playInsertSound();
        setInsertingId(itemId);
        
        // Esperamos 1 segundo para que la animación termine, y navegamos al juego o experiencia
        setTimeout(() => {
          navigate(`/${type}/${itemId}`);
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
      <div className="flex-1 flex flex-col justify-center max-w-7xl mx-auto w-full mt-12">

        {/* Transparent Shelf Container with Pagination */}
        <div className="mx-8 relative z-30 flex items-center justify-center gap-8 mt-4">
          
          <button  
             onClick={prevPage}
             disabled={currentPage === 0}
             className="w-12 h-12 shrink-0 bg-[#2B231D] text-cozy-200 rounded-full shadow-[0_5px_15px_rgba(0,0,0,0.5)] flex items-center justify-center text-xl font-bold disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#3B3028] transition-colors border-2 border-[#4A3B2F] z-50"
          >
             {'<'}
          </button>

          <div className="flex-1 overflow-hidden p-6 -m-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ x: activeTab === 'game' ? -400 : 400, opacity: 0, rotateY: activeTab === 'game' ? -15 : 15 }}
                animate={{ x: 0, opacity: 1, rotateY: 0 }}
                exit={{ x: activeTab === 'game' ? 400 : -400, opacity: 0, rotateY: activeTab === 'game' ? 15 : -15 }}
                transition={{ type: 'spring', stiffness: 200, damping: 25, mass: 1.2 }}
                style={{ perspective: 1000 }}
              >
                <Shelf 
                  currentPage={currentPage} 
                  totalPages={totalPages}
                  activeTab={activeTab}
                  onToggleTab={handleTabChange}
                >
                  {displayedItems.map((item) => (
                    <div key={item.id} style={{ opacity: insertingId === item.id ? 0 : 1 }} className="transition-opacity duration-300">
                      <Cartridge
                        title={item.title}
                        icon={item.icon}
                        onDragEnd={(_e, info) => handleDragEnd(_e as MouseEvent | TouchEvent | PointerEvent, info as PanInfo, item.id, item.type)}
                      />
                    </div>
                  ))}
                </Shelf>
              </motion.div>
            </AnimatePresence>
          </div>

          <button 
             onClick={nextPage}
             disabled={currentPage >= totalPages - 1}
             className="w-12 h-12 shrink-0 bg-[#2B231D] text-cozy-200 rounded-full shadow-[0_5px_15px_rgba(0,0,0,0.5)] flex items-center justify-center text-xl font-bold disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#3B3028] transition-colors border-2 border-[#4A3B2F] z-50"
          >
             {'>'}
          </button>
        </div>
      </div>

      {/* BOTTOM SECTION: CONSOLE */}
      <div className="mt-8 relative z-20">
        <VHSPlayer insertingGame={ALL_ITEMS.find(i => i.id === insertingId)} />
      </div>
      
    </motion.main>
  );
}