import { useRef, useEffect } from 'react';
import { useGameLoop } from '../hooks/useGameLoop';
import { useHandTracking } from '../context/HandTrackingContext';

export default function PongEngine() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { hands, cameraStatus, isPinching } = useHandTracking();

  // The game state must live in useRef to be faster, not in useState
  const gameState = useRef({
    playerY: 50,
    cpuY: 50,
    playerScore: 0,
    cpuScore: 0,
    ballX: 50,
    ballY: 50,
    ballVX: Math.random() > 0.5 ? 200 : -200,
    ballVY: Math.random() > 0.5 ? 200 : -200,
    playing: true,
    paddleWidth: 15,
    paddleHeight: 80,
    ballSize: 10,
    cpuSpeed: 100
  });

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

      if (gameState.current.playerY < 0) gameState.current.playerY = 0;
      if ((gameState.current.playerY + 80) > canvasRef.current.height) gameState.current.playerY = canvasRef.current.height - 80;

      if(isPinching) {
        gameState.current.playing = true;
      }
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
      if (e.key === 'w' || e.key == 'ArrowUp') {
        gameState.current.playerY -= 50;
      }
      if (e.key === 's' || e.key == 'ArrowDown') {
        gameState.current.playerY += 50;
      }
      if (e.key == ' ' || e.key == 'Enter') {
        gameState.current.playing = true;
      }
    };

    window.addEventListener('keydown', handleKeydown);

    return () => {
      window.removeEventListener('keydown', handleKeydown);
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