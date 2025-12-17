import React from 'react';
import { CodeBlock } from './CodeBlock';
import { Subtopic } from '../data/djangoData';
import { BookOpen } from 'lucide-react';

interface SubtopicSectionProps {
  subtopic: Subtopic;
}

export function SubtopicSection({ subtopic }: SubtopicSectionProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-start gap-2">
        <BookOpen className="w-4 h-4 mt-1 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
        <div className="flex-1">
          <h4 className="text-emerald-700 dark:text-emerald-400">{subtopic.name}</h4>
          <p className="text-slate-700 dark:text-slate-300 mt-1 leading-relaxed">{subtopic.definition}</p>
        </div>
      </div>
      
      {subtopic.code && (
        <CodeBlock code={subtopic.code} language={subtopic.language || 'python'} />
      )}
    </div>
  );
}