'use client';

import { Loader2, Brain, Sparkles } from 'lucide-react';

interface LoadingStateProps {
  phase: 'analyzing' | 'generating';
}

export default function LoadingState({ phase }: LoadingStateProps) {
  const config = {
    analyzing: {
      icon: Brain,
      title: 'Analyzing Requirements',
      messages: [
        'Parsing input text...',
        'Identifying requirements...',
        'Detecting ambiguities...',
        'Categorizing requirements...',
      ],
    },
    generating: {
      icon: Sparkles,
      title: 'Generating Diagrams',
      messages: [
        'Creating Use Case diagram...',
        'Building Activity diagram...',
        'Designing Class diagram...',
        'Finalizing Mermaid code...',
      ],
    },
  };

  const { icon: Icon, title, messages } = config[phase];

  return (
    <div className="flex flex-col items-center justify-center py-12">
      <div className="relative">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-20 h-20 border-4 border-blue-200 rounded-full animate-pulse"></div>
        </div>
        <div className="relative flex items-center justify-center w-20 h-20">
          <Icon className="w-10 h-10 text-blue-600" />
        </div>
      </div>
      
      <h3 className="text-xl font-semibold text-gray-900 mt-6">{title}</h3>
      
      <div className="flex items-center gap-2 mt-4">
        <Loader2 className="w-5 h-5 text-blue-500 animate-spin" />
        <span className="text-sm text-gray-600">
          This may take a moment...
        </span>
      </div>
      
      <div className="mt-6 space-y-2">
        {messages.map((message, index) => (
          <div 
            key={index}
            className="flex items-center gap-2 text-sm text-gray-500"
            style={{ animationDelay: `${index * 0.5}s` }}
          >
            <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse"></div>
            {message}
          </div>
        ))}
      </div>
    </div>
  );
}
