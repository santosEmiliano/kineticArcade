import React, { createContext, useContext, useState, useEffect, useRef, ReactNode } from 'react';

type Landmark = { x: number; y: number; z: number };
type HandLandmarks = Landmark[];

// Data available for all the app
interface HandTrackingContextType {
  hands: HandLandmarks | null;
  cameraStatus: boolean;
  setCameraStatus: (status: boolean) => void;
  isPinching: boolean;
}

const HandTrackingContext = createContext<HandTrackingContextType | undefined>(undefined);

export function HandTrackingProvider({ children }: { children: ReactNode }) {
  const [hands, setHands] = useState<HandLandmarks | null>(null);
  const [cameraStatus, setCameraStatus] = useState(false);
  const [isPinching, setIsPinching] = useState(false);
  
  const scrollStartY = useRef<number | null>(null);

  const evaluatePinch = (landmarks: unknown) => {
    const indexTip = landmarks[8];
    const thumbTip = landmarks[4];
    const distance = Math.sqrt(
      Math.pow(indexTip.x - thumbTip.x, 2) + Math.pow(indexTip.y - thumbTip.y, 2)
    );

    setIsPinching(distance < 0.05)
  }

  useEffect(() => {
    if (!hands) return;

    const isFist = (
      hands[8].y > hands[6].y &&   
      hands[12].y > hands[10].y && 
      hands[16].y > hands[14].y && 
      hands[20].y > hands[18].y    
    );

    if (isFist) {
      if (scrollStartY.current === null) {
        scrollStartY.current = hands[9].y;
      } else {
        const deltaY = hands[9].y - scrollStartY.current;
        window.scrollBy(0, deltaY * -500);
        scrollStartY.current = hands[9].y;
      }
    } else {
      scrollStartY.current = null;
      evaluatePinch(hands);
    }
  }, [hands]);

  useEffect(() => {
    if (!cameraStatus) return;

    const socket = new WebSocket('ws://localhost:8000/ws');
    
    socket.addEventListener("open", () => {
      console.log("Conexión exitosa al servidor.");
    });

    socket.addEventListener("message", (event: MessageEvent) => {
      try{
        const message = JSON.parse(event.data);
        setHands(message);
      } catch (error) {
        console.error("Fallo al parsear las coordenadas de tus manos", error)
      }
    })

    return () => {
      socket.close();
      setHands(null)
    }
  }, [cameraStatus])

  return (
    <HandTrackingContext.Provider value={{ hands, cameraStatus, setCameraStatus, isPinching }}>
      {children}
    </HandTrackingContext.Provider>
  );
}

// Custom hook to make easier other files use this context
export function useHandTracking() {
  const context = useContext(HandTrackingContext);
  if (context === undefined) {
    throw new Error('useHandTracking debe usarse dentro de un HandTrackingProvider');
  }
  return context;
}