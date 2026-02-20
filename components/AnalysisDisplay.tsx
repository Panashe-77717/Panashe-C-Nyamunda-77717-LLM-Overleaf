'use client';

import { CheckCircle, AlertTriangle, Target, Shield, Download } from 'lucide-react';
import type { AnalysisResult } from '@/types';

interface AnalysisDisplayProps {
  result: AnalysisResult;
}

export default function AnalysisDisplay({ result }: AnalysisDisplayProps) {
  const getPriorityColor = (priority?: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleDownload = () => {
    const dataStr = JSON.stringify(result, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `analysis_requirements_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-semibold text-blue-900">Summary</h3>
          <button
            onClick={handleDownload}
            className="flex items-center gap-1.5 text-xs font-medium text-blue-700 hover:text-blue-800 bg-blue-100 hover:bg-blue-200 px-3 py-1.5 rounded-md transition-colors"
            title="Download Analysis as JSON"
          >
            <Download className="w-3.5 h-3.5" />
            Download JSON
          </button>
        </div>
        <p className="text-blue-800">{result.summary}</p>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg p-4">
        <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
          <Target className="w-5 h-5 text-green-600" />
          Functional Requirements ({result.functionalRequirements.length})
        </h3>
        <div className="space-y-2">
          {result.functionalRequirements.map((req) => (
            <div key={req.id} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
              <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-mono text-gray-500">{req.id}</span>
                  {req.priority && (
                    <span className={`text-xs px-2 py-0.5 rounded-full ${getPriorityColor(req.priority)}`}>
                      {req.priority}
                    </span>
                  )}
                </div>
                <p className="text-sm text-gray-700">{req.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg p-4">
        <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
          <Shield className="w-5 h-5 text-purple-600" />
          Non-Functional Requirements ({result.nonFunctionalRequirements.length})
        </h3>
        <div className="space-y-2">
          {result.nonFunctionalRequirements.map((req) => (
            <div key={req.id} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
              <CheckCircle className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0" />
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-mono text-gray-500">{req.id}</span>
                  {req.priority && (
                    <span className={`text-xs px-2 py-0.5 rounded-full ${getPriorityColor(req.priority)}`}>
                      {req.priority}
                    </span>
                  )}
                </div>
                <p className="text-sm text-gray-700">{req.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {result.ambiguities.length > 0 && (
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
          <h3 className="font-semibold text-amber-900 mb-3 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-600" />
            Ambiguities & Issues ({result.ambiguities.length})
          </h3>
          <div className="space-y-3">
            {result.ambiguities.map((amb) => (
              <div key={amb.id} className="p-3 bg-white rounded-lg border border-amber-100">
                <span className="text-xs font-mono text-amber-600">{amb.id}</span>
                <p className="text-sm text-amber-900 mt-1">{amb.description}</p>
                {amb.suggestion && (
                  <p className="text-sm text-amber-700 mt-2 italic">
                    Suggestion: {amb.suggestion}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
