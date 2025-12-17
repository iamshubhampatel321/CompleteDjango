import React, { useState } from 'react';
import { ChevronRight, ChevronDown } from 'lucide-react';
import { SubtopicSection } from './SubtopicSection';
import { Topic } from '../data/djangoData';

interface TopicCardProps {
  topic: Topic;
  levelColor: string;
}

export function TopicCard({ topic, levelColor }: TopicCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors duration-300">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full px-5 py-3 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
      >
        <h3 className="flex items-center gap-2 dark:text-white">
          <span className="w-1 h-6 rounded" style={{ backgroundColor: levelColor }}></span>
          {topic.title}
        </h3>
        {isExpanded ? <ChevronDown className="w-5 h-5 dark:text-slate-300" /> : <ChevronRight className="w-5 h-5 dark:text-slate-300" />}
      </button>
      
      {isExpanded && (
        <div className="px-5 py-4 border-t border-slate-200 dark:border-slate-700 space-y-4 transition-colors duration-300">
          {topic.subtopics.map((subtopic, index) => (
            <SubtopicSection key={index} subtopic={subtopic} />
          ))}
        </div>
      )}
    </div>
  );
}