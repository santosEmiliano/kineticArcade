import Header from './components/Header';
import { HandOverlay } from './components/HandOverlay';
import { VirtualCursor } from './components/VirtualCursor';
import Home from './pages/Home'
import GameScreen from './pages/GameScreen'

import { Routes, Route } from 'react-router-dom'
import { useHandTracking } from './context/HandTrackingContext'

function App() {
  const { hands, cameraStatus, setCameraStatus, isPinching } = useHandTracking();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 font-sans selection:bg-indigo-500/30">
      <VirtualCursor x={hands?.[8]?.x} y={hands?.[8]?.y} isPinching={isPinching} />
      <HandOverlay landmarks={hands} />
      <Header cameraStatus={cameraStatus} setCameraStatus={setCameraStatus}/>
    
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/game/:gameId" element={<GameScreen />} />
      </Routes>
    </div>
  )
}

export default App
