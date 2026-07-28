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
    <div className="h-screen w-screen overflow-hidden bg-cozy-100 bg-[url('/bg-cozy.jpg')] bg-cover bg-center bg-no-repeat font-cozy flex flex-col selection:bg-cozy-accent selection:text-white">
      <VirtualCursor x={hands?.[8]?.x} y={hands?.[8]?.y} isPinching={isPinching} />
      <HandOverlay landmarks={hands} />
      <Header cameraStatus={cameraStatus} setCameraStatus={setCameraStatus}/>
    
      <div className="flex-1 overflow-hidden flex flex-col relative">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/game/:gameId" element={<GameScreen />} />
        </Routes>
      </div>
    </div>
  )
}

export default App
