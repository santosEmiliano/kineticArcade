interface HeaderProps {
  cameraStatus: boolean;
  setCameraStatus: (status: boolean) => void;
}

export default function Header({ cameraStatus, setCameraStatus }: HeaderProps) {

  const toggleCameraStatus = () => {
    setCameraStatus(!cameraStatus);
  }

  return (
    <header className="w-full px-12 py-6 flex justify-between items-center bg-[#E6D8CA]/30 border-b border-[#C2B09F]/30 backdrop-blur-md z-50">
      <h1 className="text-3xl font-black text-cozy-900 tracking-tighter font-serif italic">
        Kinetic<span className="text-cozy-accent">Arcade</span>
      </h1>
      
      <button 
        onClick={toggleCameraStatus}
        className="bg-white/80 px-5 py-2 rounded-full border border-cozy-300 shadow-sm flex items-center gap-3 cursor-pointer hover:bg-white transition-colors"
      >
        <span className="relative flex h-2.5 w-2.5">
          {cameraStatus && (
            <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75 animate-ping"></span>
          )}
          <span className={`relative inline-flex rounded-full h-2.5 w-2.5 shadow-[0_0_8px_rgba(0,0,0,0.5)] ${cameraStatus ? 'bg-green-500 shadow-green-500/80' : 'bg-red-500 shadow-red-500/80'}`}></span>
        </span>
        <span className="text-xs font-bold text-cozy-800 tracking-wider">
          {cameraStatus ? 'CÁMARA ENCENDIDA' : 'CÁMARA APAGADA'}
        </span>
      </button>
    </header>
  )
}
