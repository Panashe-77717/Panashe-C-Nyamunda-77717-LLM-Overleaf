'use client';

import MermaidDiagram from './MermaidDiagram';
import type { DiagramResult } from '@/types';

interface DiagramsDisplayProps {
  diagrams: DiagramResult;
}

export default function DiagramsDisplay({ diagrams }: DiagramsDisplayProps) {
  return (
    <div className="space-y-6">
      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <h3 className="font-semibold text-green-900">Generated UML Diagrams</h3>
        <p className="text-sm text-green-700 mt-1">
          The following diagrams were generated based on your approved requirements.
        </p>
      </div>

      <MermaidDiagram 
        code={diagrams.useCaseDiagram} 
        title="Use Case Diagram" 
      />
      
      <MermaidDiagram 
        code={diagrams.activityDiagram} 
        title="Activity Diagram" 
      />
      
      <MermaidDiagram 
        code={diagrams.classDiagram} 
        title="Class Diagram" 
      />
    </div>
  );
}
