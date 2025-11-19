import React from 'react';

interface ScoreLabelProps {
  score: number;
}

export const ScoreLabel: React.FC<ScoreLabelProps> = ({ score }) => {
  return (
    <div className="flex items-center bg-slate-900 px-4 py-2 rounded-lg border border-slate-700 shadow-inner">
      <span className="text-slate-400 mr-2 font-medium uppercase tracking-wider text-sm">Score:</span>
      <span className="text-2xl font-mono font-bold text-white">{score}</span>
    </div>
  );
};