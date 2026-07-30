import { motion, AnimatePresence } from 'framer-motion';
import { useHandTracking } from '../../context/HandTrackingContext';

export default function DemoWarningModal() {
  const { backendConnected, cameraStatus, setCameraStatus } = useHandTracking();
  
  // El modal se muestra únicamente si intentamos prender la cámara pero no hay backend
  const showModal = backendConnected === false && cameraStatus === true;

  return (
    <AnimatePresence>
      {showModal && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setCameraStatus(false)}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative bg-[#1A1A1A] border-2 border-[#333] border-t-[#444] rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.9)] max-w-md w-full overflow-hidden"
          >
            {/* Top red stripe like a VHS tape */}
            <div className="w-full h-3 bg-red-600 border-b border-red-800" />
            
            <div className="p-6 flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mb-4 border border-red-500/20 shadow-[0_0_15px_rgba(239,68,68,0.2)]">
                <span className="text-3xl">🔌</span>
              </div>
              
              <h2 className="text-xl font-bold text-white mb-2 font-mono tracking-tight">
                MODO DEMO ACTIVO
              </h2>
              
              <p className="text-[#A0A0A0] text-sm mb-6 leading-relaxed">
                El backend de cámara no responde. Estás viendo la versión estática del sitio (GitHub Pages). 
                <br /><br />
                Para jugar con la cámara web y controlar el entorno con las manos, debes correr el proyecto localmente con Docker. Por ahora, ¡puedes interactuar con el teclado!
              </p>
              
              <button
                onClick={() => setCameraStatus(false)}
                className="w-full py-3 bg-[#2A2A2A] hover:bg-[#333] active:bg-[#222] border border-[#444] text-white font-mono text-xs tracking-widest font-bold rounded shadow-md transition-colors"
              >
                ENTENDIDO
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
