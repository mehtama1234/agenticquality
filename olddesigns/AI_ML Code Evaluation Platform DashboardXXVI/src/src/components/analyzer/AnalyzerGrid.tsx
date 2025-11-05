import React from 'react';
import { SimpleAnalyzerCard } from './SimpleAnalyzerCard';

interface Analyzer {
  id: string;
  name: string;
  description: string;
  score: string | number;
}

interface AnalyzerGridProps {
  analyzers: Analyzer[];
}

export function AnalyzerGrid({ analyzers }: AnalyzerGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {analyzers.map(analyzer => (
        <SimpleAnalyzerCard
          key={analyzer.id}
          name={analyzer.name}
          description={analyzer.description}
          score={analyzer.score}
        />
      ))}
    </div>
  );
}

export default AnalyzerGrid;