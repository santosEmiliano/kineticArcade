import { useEffect, useRef } from 'react';

/**
 * Hook for running a Game Loop at constant 60 fps inside React.
 * @param callback The function that will be executed each frame. It receives 'deltaTime' (seconds since the last frame).
 * @param isRunning Boolean to pause or resume the game.
 */
export function useGameLoop(callback: (deltaTime: number) => void, isRunning: boolean = true) {
  const requestRef = useRef<number | undefined>(undefined);
  const previousTimeRef = useRef<number | undefined>(undefined);
  
  // We store the callback in a ref so that requestAnimationFrame 
  // always reads the most recent version of your variables without restarting the cycle
  const callbackRef = useRef(callback);

  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  useEffect(() => {
    const animate = (time: number) => {
      if (previousTimeRef.current !== undefined) {
        const deltaTime = (time - previousTimeRef.current) / 1000;
        callbackRef.current(deltaTime);
      }
      previousTimeRef.current = time;
      requestRef.current = requestAnimationFrame(animate);
    };

    if (isRunning) {
      requestRef.current = requestAnimationFrame(animate);
    } else {
      previousTimeRef.current = undefined;
    }

    return () => {
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
    };
  }, [isRunning]);
}
