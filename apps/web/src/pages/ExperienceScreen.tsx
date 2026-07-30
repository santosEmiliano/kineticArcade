import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { lazy, Suspense, useMemo } from 'react';

const NO_SIGNAL = { default: () => <div className="text-cozy-800 font-mono text-xl">EXPERIENCE NOT FOUND</div> };

// Dynamic loader dictionary
const experienceModules = import.meta.glob('../experiences/*Experience.tsx');

export default function ExperienceScreen() {
  const { experienceId } = useParams();
  const navigate = useNavigate();

  const Experience = useMemo(() => {
    if (!experienceId) return null;
    
    // Convert e.g. 'audio-mixer' to 'AudioMixer'
    const formattedName = experienceId.split('-').map(p => p.charAt(0).toUpperCase() + p.slice(1)).join('');
    const expectedPath = `../experiences/${formattedName}Experience.tsx`.toLowerCase();
    
    // Find the matching path in the glob dictionary
    const path = Object.keys(experienceModules).find(p => p.toLowerCase() === expectedPath);
    
    if (path) {
      return lazy(() => (experienceModules[path] as () => Promise<any>)().catch(() => NO_SIGNAL));
    }
    return lazy(() => Promise.resolve(NO_SIGNAL));
  }, [experienceId]);

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95, filter: "blur(5px)" }}
      animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
      exit={{ opacity: 0, scale: 1.05, filter: "blur(5px)" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="flex-1 flex flex-col items-center justify-center p-8 relative w-full"
    >
      
      {/* Back Button */}
      <button
        onClick={() => navigate('/')}
        className="absolute top-6 left-12 px-6 py-2 bg-white/50 backdrop-blur-md border-2 border-cozy-300 text-cozy-800 font-mono text-sm tracking-widest font-bold rounded-full shadow-sm hover:bg-white active:scale-95 transition-all flex items-center gap-2 z-50"
      >
        <span>←</span> Go back
      </button>
      
      {/* Clean Wrapper for the Experience */}
      <div className="w-full max-w-6xl flex-1 flex flex-col items-center justify-center relative">
         <Suspense fallback={<div className="text-cozy-800 font-mono text-xl animate-pulse">Loading...</div>}>
           {Experience && <Experience />}
         </Suspense>
      </div>

    </motion.div>
  );
}
