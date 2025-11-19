import React, { useState, useCallback } from 'react';
import { ScoreLabel } from './components/ScoreLabel';
import { GameCanvas } from './components/GameCanvas';

export default function App() {
  const [score, setScore] = useState<number>(0);
  const [isGameRunning, setIsGameRunning] = useState<boolean>(true);

  const handleScore = useCallback(() => {
    setScore((prev) => prev + 1);
  }, []);

  const handleReset = useCallback(() => {
    setScore(0);
    setIsGameRunning(true);
  }, []);

  const togglePause = useCallback(() => {
    setIsGameRunning((prev) => !prev);
  }, []);

  return (
    <div className="flex flex-col h-screen w-screen bg-slate-900 text-white">
      {/* Header / HUD */}
      <header className="flex-none p-4 bg-slate-800 border-b border-slate-700 shadow-md z-10 flex justify-between items-center">
        <div className="flex items-center gap-4">
           <h1 className="text-xl font-bold text-emerald-400 hidden sm:block">CatchTheBall</h1>
           <ScoreLabel score={score} />
        </div>

        <div className="flex gap-2">
          <button
            onClick={togglePause}
            className={`px-4 py-2 rounded font-semibold transition-colors ${
              isGameRunning 
                ? 'bg-amber-600 hover:bg-amber-500 text-white' 
                : 'bg-emerald-600 hover:bg-emerald-500 text-white'
            }`}
          >
            {isGameRunning ? 'Pause' : 'Resume'}
          </button>
          <button
            onClick={handleReset}
            className="px-4 py-2 rounded bg-slate-700 hover:bg-slate-600 text-slate-200 font-semibold transition-colors"
          >
            Reset
          </button>
        </div>
      </header>

      {/* Main Game Area (Canvas) */}
      <main className="flex-1 relative overflow-hidden">
        <GameCanvas 
          isGameRunning={isGameRunning} 
          onScore={handleScore} 
        />
      </main>
      
      <footer className="flex-none p-2 text-center text-slate-500 text-xs bg-slate-900">
        Click the ball to score • Interval: 500ms
      </footer>
    </div>
  );
}