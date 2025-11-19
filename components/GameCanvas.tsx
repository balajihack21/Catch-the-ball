import React, { useState, useEffect, useRef, useCallback } from 'react';
import { BallSprite } from './BallSprite';
import { Position, Dimensions } from '../types';

interface GameCanvasProps {
  isGameRunning: boolean;
  onScore: () => void;
}

const BALL_SIZE = 50; // px, matches requirements
const TIMER_INTERVAL = 500; // ms, matches requirements

export const GameCanvas: React.FC<GameCanvasProps> = ({ isGameRunning, onScore }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [ballPos, setBallPos] = useState<Position>({ x: 50, y: 50 });
  const [canvasSize, setCanvasSize] = useState<Dimensions>({ width: 0, height: 0 });

  // Handle resizing of the canvas to ensure bounds are correct
  useEffect(() => {
    const updateSize = () => {
      if (containerRef.current) {
        const { clientWidth, clientHeight } = containerRef.current;
        setCanvasSize({ width: clientWidth, height: clientHeight });
      }
    };

    // Initial size
    updateSize();

    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  // Function to move ball to a random position
  const moveBall = useCallback(() => {
    if (canvasSize.width === 0 || canvasSize.height === 0) return;

    // Calculate max bounds (canvas size - ball size)
    const maxX = canvasSize.width - BALL_SIZE;
    const maxY = canvasSize.height - BALL_SIZE;

    // Random position
    const newX = Math.floor(Math.random() * maxX);
    const newY = Math.floor(Math.random() * maxY);

    // Ensure values are positive
    setBallPos({
      x: Math.max(0, newX),
      y: Math.max(0, newY),
    });
  }, [canvasSize]);

  // The "Clock" - Logic for the Timer Interval
  useEffect(() => {
    let intervalId: ReturnType<typeof setInterval> | null = null;

    if (isGameRunning) {
      // Move immediately on start/resume? Optional, but usually feels better.
      // moveBall(); 
      
      intervalId = setInterval(() => {
        moveBall();
      }, TIMER_INTERVAL);
    }

    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [isGameRunning, moveBall]);

  // Handler for clicking the canvas (miss)
  const handleCanvasClick = () => {
    // Could deduct points or play a 'miss' sound here
    console.log("Missed!");
  };

  return (
    <div 
      ref={containerRef}
      className="w-full h-full bg-slate-800/50 relative cursor-crosshair touch-none"
      onClick={handleCanvasClick}
    >
      {/* Grid Background Pattern for aesthetics */}
      <div 
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(#94a3b8 1px, transparent 1px), linear-gradient(90deg, #94a3b8 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }}
      ></div>

      <BallSprite 
        position={ballPos} 
        onClick={onScore} 
        size={BALL_SIZE}
      />

      {!isGameRunning && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm z-20">
          <div className="bg-white/10 p-6 rounded-xl border border-white/20 text-white font-bold text-2xl shadow-2xl backdrop-blur-md">
            PAUSED
          </div>
        </div>
      )}
    </div>
  );
};