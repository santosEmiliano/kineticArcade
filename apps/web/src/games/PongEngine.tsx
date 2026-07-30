import { useRef, useEffect } from 'react';
import { useGameLoop } from '../hooks/useGameLoop';
import { useHandTracking } from '../context/HandTrackingContext';

export default function PongEngine() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { hands, cameraStatus, isPinching } = useHandTracking();

  // Lazy initialization of useRef to avoid calling Math.random() on every render
  const gameState = useRef<{
    playerY: number; cpuY: number; playerScore: number; cpuScore: number;
    ballX: number; ballY: number; ballVX: number; ballVY: number;
    playing: boolean; paddleWidth: number; paddleHeight: number;
    ballSize: number; cpuSpeed: number; keys: Record<string, boolean>;
  } | null>(null);

  if (gameState.current === null) {
    gameState.current = {
      playerY: 50,
      cpuY: 50,
      playerScore: 0,
      cpuScore: 0,
      ballX: 50,
      ballY: 50,
      // eslint-disable-next-line react-hooks/purity
      ballVX: Math.random() > 0.5 ? 200 : -200,
      // eslint-disable-next-line react-hooks/purity
      ballVY: Math.random() > 0.5 ? 200 : -200,
      playing: true,
      paddleWidth: 15,
      paddleHeight: 80,
      ballSize: 10,
      cpuSpeed: 250,
      keys: {}
    };
  }

  // Physics and collision logic
  useGameLoop((deltaTime) => {
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx || !canvasRef.current) return;

    // Clear canvas
    ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);

    // Update positions
    // If the camera is on and there is a hand, we overwrite the player's Y position
    if (cameraStatus && hands) {
      gameState.current.playerY = hands[8].y * canvasRef.current.height;

      if (gameState.current === null) return;

      if (gameState.current.playerY < 0) gameState.current.playerY = 0;
      if ((gameState.current.playerY + 80) > canvasRef.current.height) gameState.current.playerY = canvasRef.current.height - 80;

      if(isPinching) {
        gameState.current.playing = true;
      }
    } else {
      // Smooth keyboard movement (400 pixels per second)
      if (gameState.current.keys['w'] || gameState.current.keys['ArrowUp']) {
        gameState.current.playerY -= 400 * deltaTime;
      }
      if (gameState.current.keys['s'] || gameState.current.keys['ArrowDown']) {
        gameState.current.playerY += 400 * deltaTime;
      }
      // Apply boundaries to keyboard movement too
      if (gameState.current.playerY < 0) gameState.current.playerY = 0;
      if ((gameState.current.playerY + gameState.current.paddleHeight) > canvasRef.current.height) gameState.current.playerY = canvasRef.current.height - gameState.current.paddleHeight;
    }

    if (gameState.current.playing) {
      // Bounce palettes (Player)
      if (gameState.current.ballX <= 25 && gameState.current.ballVX < 0 && gameState.current.ballY + 10 > gameState.current.playerY && gameState.current.ballY < gameState.current.playerY + gameState.current.paddleHeight) {
        gameState.current.ballVX = -(gameState.current.ballVX - 40); 

        const paddleCenter = gameState.current.playerY + (gameState.current.paddleHeight / 2);
        const hitDistance = (gameState.current.ballY + 5) - paddleCenter;
        gameState.current.ballVY = hitDistance * 10;
      }

      // Bounce palettes (CPU)
      if (gameState.current.ballX >= canvasRef.current.width - 35 && gameState.current.ballVX > 0 && gameState.current.ballY + 10 > gameState.current.cpuY && gameState.current.ballY < gameState.current.cpuY + gameState.current.paddleHeight) {
        gameState.current.ballVX = -(gameState.current.ballVX + 40);

        const paddleCenter = gameState.current.cpuY + (gameState.current.paddleHeight / 2);
        const hitDistance = (gameState.current.ballY + 5) - paddleCenter;
        gameState.current.ballVY = hitDistance * 10;
      }
      // Bounce top/bottom
      if ((gameState.current.ballY <= 0 && gameState.current.ballVY < 0) || (gameState.current.ballY >= canvasRef.current.height - 10 && gameState.current.ballVY > 0)) {
        gameState.current.ballVY = -gameState.current.ballVY;
      }

      const centerCpuPaddle = gameState.current.cpuY + (gameState.current.paddleHeight / 2);
      const moveAmount = gameState.current.cpuSpeed * deltaTime;

      // Evitamos el temblor comprobando si la distancia es menor a lo que se va a mover
      if (Math.abs(gameState.current.ballY - centerCpuPaddle) < moveAmount) {
        gameState.current.cpuY = gameState.current.ballY - (gameState.current.paddleHeight / 2);
      } else if (gameState.current.ballY < centerCpuPaddle) {
        gameState.current.cpuY -= moveAmount;
      } else if (gameState.current.ballY > centerCpuPaddle) {
        gameState.current.cpuY += moveAmount;
      }

      if (gameState.current.cpuY < 0) gameState.current.cpuY = 0;
      if ((gameState.current.cpuY + 80) > canvasRef.current.height) gameState.current.cpuY = canvasRef.current.height - 80;
      
      // Apply movement
      gameState.current.ballX += gameState.current.ballVX * deltaTime;
      gameState.current.ballY += gameState.current.ballVY * deltaTime;
    }

    if (gameState.current.ballX >= canvasRef.current.width){
      gameState.current.playerScore += 1;
      gameState.current.playing = false;
      // Reset ball to center
      gameState.current.ballX = canvasRef.current.width / 2;
      gameState.current.ballY = canvasRef.current.height / 2;
      
      gameState.current.ballVX = Math.random() > 0.5 ? 200 : -200
      gameState.current.ballVY = Math.random() > 0.5 ? 200 : -200
    }

    if (gameState.current.ballX <= 0){
      gameState.current.cpuScore += 1;
      gameState.current.playing = false;
      // Reset ball to center
      gameState.current.ballX = canvasRef.current.width / 2;
      gameState.current.ballY = canvasRef.current.height / 2;

      gameState.current.ballVX = Math.random() > 0.5 ? 200 : -200
      gameState.current.ballVY = Math.random() > 0.5 ? 200 : -200
    }
    // Draw everything
    ctx.fillStyle = 'white';
    // Draw player
    ctx.fillRect(10, gameState.current.playerY, 15, 80); 
    ctx.fillRect(canvasRef.current.width - 25, gameState.current.cpuY, 15, 80); 
    // Draw ball
    ctx.fillRect(gameState.current.ballX, gameState.current.ballY, 10, 10);
    // Player's score
    ctx.font = "48px monospace";
    ctx.fillText(String(gameState.current.playerScore), 200, 50);
    ctx.fillText(String(gameState.current.cpuScore), 600, 50);
  });

  useEffect(() => {
    if (cameraStatus) return;

    // Add keyboard listener
    const handleKeydown = (e: KeyboardEvent) => {
      gameState.current.keys[e.key] = true;
      if (e.key == ' ' || e.key == 'Enter') {
        gameState.current.playing = true;
      }
    };

    const handleKeyup = (e: KeyboardEvent) => {
      gameState.current.keys[e.key] = false;
    };

    window.addEventListener('keydown', handleKeydown);
    window.addEventListener('keyup', handleKeyup);

    return () => {
      window.removeEventListener('keydown', handleKeydown);
      window.removeEventListener('keyup', handleKeyup);
    };
  }, [cameraStatus])

  return (
    <canvas 
      ref={canvasRef} 
      width={800} 
      height={600} 
      className="bg-slate-900 rounded-2xl shadow-2xl"
    />
  );
}