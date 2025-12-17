import React from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { TopicCard } from './TopicCard';
import { Level } from '../data/djangoData';

interface LevelSectionProps {
  level: Level;
  isExpanded: boolean;
  onToggle: () => void;
}

export function LevelSection({ level, isExpanded, onToggle }: LevelSectionProps) {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg shadow-md overflow-hidden border-l-4 transition-colors duration-300" style={{ borderLeftColor: level.color }}>
      <button
        onClick={onToggle}
        className="w-full px-6 py-4 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
      >
        <div className="flex items-center gap-3">
          <span className="text-2xl">{level.emoji}</span>
          <div className="text-left">
            <h2 className="text-xl dark:text-white">{level.title}</h2>
            <p className="text-slate-600 dark:text-slate-300 text-sm mt-1">{level.description}</p>
          </div>
        </div>
        {isExpanded ? <ChevronUp className="w-5 h-5 dark:text-slate-300" /> : <ChevronDown className="w-5 h-5 dark:text-slate-300" />}
      </button>
      
      {isExpanded && (
        <div className="px-6 py-4 bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-700 transition-colors duration-300">
          <div className="space-y-6">
            {level.topics.map((topic, index) => (
              <TopicCard key={index} topic={topic} levelColor={level.color} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}