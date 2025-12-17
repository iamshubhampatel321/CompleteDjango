import React, { useState } from 'react';
import { LevelSection } from './LevelSection';
import { djangoData } from '../data/djangoData';

export function DjangoLevels() {
  const [expandedLevel, setExpandedLevel] = useState<string | null>('level1');

  return (
    <div className="space-y-4">
      {djangoData.map((level) => (
        <LevelSection
          key={level.id}
          level={level}
          isExpanded={expandedLevel === level.id}
          onToggle={() => setExpandedLevel(expandedLevel === level.id ? null : level.id)}
        />
      ))}
    </div>
  );
}
