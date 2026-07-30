import Header from './components/common/Header';
import { HandOverlay } from './components/common/HandOverlay';
import { VirtualCursor } from './components/common/VirtualCursor';
import DemoWarningModal from './components/common/DemoWarningModal';
import Home from './pages/Home'
import GameScreen from './pages/GameScreen'
import ExperienceScreen from './pages/ExperienceScreen'

import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { useHandTracking } from './context/HandTrackingContext'

function App() {
  const { hands, cameraStatus, setCameraStatus, isPinching } = useHandTracking();
  const location = useLocation();

  return (
    <div className="h-screen w-screen overflow-hidden bg-cozy-100 bg-[url('/bg-cozy.jpeg')] bg-cover bg-center bg-no-repeat font-cozy flex flex-col selection:bg-cozy-accent selection:text-white">
      {hands && <VirtualCursor x={hands[8].x} y={hands[8].y} isPinching={isPinching} />}
      {hands && <HandOverlay landmarks={hands} />}
      <Header cameraStatus={cameraStatus} setCameraStatus={setCameraStatus}/>
    
      <div className="flex-1 overflow-hidden flex flex-col relative">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/game/:gameId" element={<GameScreen />} />
            <Route path="/experience/:experienceId" element={<ExperienceScreen />} />
          </Routes>
        </AnimatePresence>
      </div>

      <DemoWarningModal />
    </div>
  )
}

export default App
