import React, { useState } from 'react';
import { Position } from '../types';

interface BallSpriteProps {
  position: Position;
  onClick: () => void;
  size?: number;
}

export const BallSprite: React.FC<BallSpriteProps> = ({ position, onClick, size = 50 }) => {
  const [isClicked, setIsClicked] = useState(false);

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent canvas click
    setIsClicked(true);
    onClick();
    
    // Reset animation state quickly
    setTimeout(() => setIsClicked(false), 100);
  };

  return (
    <div
      onClick={handleClick}
      className={`absolute cursor-pointer transform transition-transform select-none ${isClicked ? 'scale-90 brightness-125' : 'scale-100 hover:scale-105'}`}
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
        width: `${size}px`,
        height: `${size}px`,
        // Hardware acceleration for smoother movement
        willChange: 'top, left', 
        transition: 'top 0.4s ease-out, left 0.4s ease-out' 
      }}
    >
      {/* Visual Representation of the Ball */}
      <div className="w-full h-full rounded-full bg-gradient-to-br from-rose-400 to-rose-700 shadow-[0_4px_12px_rgba(225,29,72,0.5)] border-2 border-rose-300 flex items-center justify-center relative overflow-hidden">
         {/* Shine effect */}
         <div className="absolute top-1 left-2 w-1/3 h-1/3 bg-white opacity-30 rounded-full blur-[2px]"></div>
         
         {/* Inner shadow for depth */}
         <div className="absolute inset-0 rounded-full shadow-[inset_-4px_-4px_8px_rgba(0,0,0,0.3)]"></div>
      </div>
    </div>
  );
};