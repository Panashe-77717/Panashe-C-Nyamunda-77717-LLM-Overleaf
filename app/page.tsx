'use client';

import { useState, useCallback } from 'react';
import { 
  Cpu, 
  ArrowRight, 
  RotateCcw, 
  CheckCircle, 
  Send,
  AlertCircle
} from 'lucide-react';
import TextInput from '@/components/TextInput';
import FileUpload from '@/components/FileUpload';
import AudioRecorder from '@/components/AudioRecorder';
import AnalysisDisplay from '@/components/AnalysisDisplay';
import DiagramsDisplay from '@/components/DiagramsDisplay';
import LoadingState from '@/components/LoadingState';
import type { AnalysisResult, DiagramResult, WorkflowPhase } from '@/types';

export default function Home() {
  const [phase, setPhase] = useState<WorkflowPhase>('input');
  const [inputText, setInputText] = useState('');
  const [refinementText, setRefinementText] = useState('');
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [diagrams, setDiagrams] = useState<DiagramResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleTextFromFile = useCallback((text: string) => {
    setInputText((prev) => prev ? `${prev}\n\n${text}` : text);
  }, []);

  const handleTranscription = useCallback((text: string) => {
    setInputText((prev) => prev ? `${prev}\n\n${text}` : text);
  }, []);

  const analyzeRequirements = async () => {
    if (!inputText.trim()) {
      setError('Please provide some input text to analyze.');
      return;
    }

    setPhase('analyzing');
    setError(null);

    try {
      const response = await fetch('/api/process', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode: 'analyze', text: inputText }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Analysis failed');
      }

      setAnalysisResult(result.data);
      setPhase('validation');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Analysis failed');
      setPhase('input');
    }
  };

  const refineRequirements = async () => {
    if (!refinementText.trim()) return;

    const combinedText = `${inputText}\n\nAdditional clarifications:\n${refinementText}`;
    setInputText(combinedText);
    setRefinementText('');
    
    setPhase('analyzing');
    setError(null);

    try {
      const response = await fetch('/api/process', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode: 'analyze', text: combinedText }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Analysis failed');
      }

      setAnalysisResult(result.data);
      setPhase('validation');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Refinement failed');
      setPhase('validation');
    }
  };

  const generateDiagrams = async () => {
    if (!analysisResult) return;

    setPhase('generating');
    setError(null);

    const requirementsText = [
      'Summary: ' + analysisResult.summary,
      '',
      'Functional Requirements:',
      ...analysisResult.functionalRequirements.map(r => `- ${r.description}`),
      '',
      'Non-Functional Requirements:',
      ...analysisResult.nonFunctionalRequirements.map(r => `- ${r.description}`),
    ].join('\n');

    try {
      const response = await fetch('/api/process', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode: 'diagram', requirements: requirementsText }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Diagram generation failed');
      }

      setDiagrams(result.data);
      setPhase('complete');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Diagram generation failed');
      setPhase('validation');
    }
  };

  const resetWorkflow = () => {
    setPhase('input');
    setInputText('');
    setRefinementText('');
    setAnalysisResult(null);
    setDiagrams(null);
    setError(null);
  };

  return (
    <main className="min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-3 bg-blue-600 rounded-xl">
              <Cpu className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900">
              AI Requirements Engineering Tool
            </h1>
          </div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Transform your unstructured ideas into formal requirements and UML diagrams. 
            Input text, upload documents, or record audio to get started.
          </p>
        </header>

        <div className="flex items-center justify-center gap-2 mb-8">
          {['input', 'analyzing', 'validation', 'generating', 'complete'].map((step, index) => (
            <div key={step} className="flex items-center">
              <div className={`
                w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium
                ${phase === step ? 'bg-blue-600 text-white' : 
                  ['input', 'analyzing', 'validation', 'generating', 'complete'].indexOf(phase) > index 
                    ? 'bg-green-500 text-white' 
                    : 'bg-gray-200 text-gray-600'}
              `}>
                {['input', 'analyzing', 'validation', 'generating', 'complete'].indexOf(phase) > index 
                  ? <CheckCircle className="w-4 h-4" /> 
                  : index + 1}
              </div>
              {index < 4 && (
                <div className={`w-12 h-1 ${
                  ['input', 'analyzing', 'validation', 'generating', 'complete'].indexOf(phase) > index 
                    ? 'bg-green-500' 
                    : 'bg-gray-200'
                }`} />
              )}
            </div>
          ))}
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-red-700 font-medium">Error</p>
              <p className="text-red-600 text-sm">{error}</p>
            </div>
          </div>
        )}

        <div className="bg-white rounded-xl shadow-lg p-6">
          {phase === 'input' && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-gray-900">
                Step 1: Provide Your Requirements
              </h2>
              
              <TextInput 
                value={inputText} 
                onChange={setInputText} 
              />
              
              <div className="grid md:grid-cols-2 gap-4">
                <FileUpload onTextExtracted={handleTextFromFile} />
                <AudioRecorder onTranscription={handleTranscription} />
              </div>

              <div className="flex justify-end">
                <button
                  onClick={analyzeRequirements}
                  disabled={!inputText.trim()}
                  className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white font-medium rounded-lg transition-colors disabled:cursor-not-allowed"
                >
                  Analyze Requirements
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}

          {phase === 'analyzing' && (
            <LoadingState phase="analyzing" />
          )}

          {phase === 'validation' && analysisResult && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-gray-900">
                Step 2: Review & Validate
              </h2>
              
              <AnalysisDisplay result={analysisResult} />

              <div className="border-t pt-6">
                <h3 className="font-medium text-gray-900 mb-3">Need to refine?</h3>
                <div className="flex gap-3">
                  <input
                    type="text"
                    value={refinementText}
                    onChange={(e) => setRefinementText(e.target.value)}
                    placeholder="Add clarifications or additional requirements..."
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <button
                    onClick={refineRequirements}
                    disabled={!refinementText.trim()}
                    className="flex items-center gap-2 px-4 py-2 bg-gray-600 hover:bg-gray-700 disabled:bg-gray-300 text-white font-medium rounded-lg transition-colors disabled:cursor-not-allowed"
                  >
                    <Send className="w-4 h-4" />
                    Refine
                  </button>
                </div>
              </div>

              <div className="flex justify-between pt-4">
                <button
                  onClick={resetWorkflow}
                  className="flex items-center gap-2 px-4 py-2 border border-gray-300 hover:bg-gray-50 text-gray-700 font-medium rounded-lg transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                  Start Over
                </button>
                <button
                  onClick={generateDiagrams}
                  className="flex items-center gap-2 px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition-colors"
                >
                  <CheckCircle className="w-5 h-5" />
                  Approve & Generate Diagrams
                </button>
              </div>
            </div>
          )}

          {phase === 'generating' && (
            <LoadingState phase="generating" />
          )}

          {phase === 'complete' && diagrams && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-gray-900">
                Step 3: Generated Diagrams
              </h2>
              
              {analysisResult && (
                <details className="bg-gray-50 rounded-lg p-4">
                  <summary className="font-medium text-gray-700 cursor-pointer">
                    View Approved Requirements
                  </summary>
                  <div className="mt-4">
                    <AnalysisDisplay result={analysisResult} />
                  </div>
                </details>
              )}
              
              <DiagramsDisplay diagrams={diagrams} />

              <div className="flex justify-center pt-4">
                <button
                  onClick={resetWorkflow}
                  className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
                >
                  <RotateCcw className="w-5 h-5" />
                  Start New Analysis
                </button>
              </div>
            </div>
          )}
        </div>

        <footer className="text-center mt-8 text-sm text-gray-500">
          Powered by Hugging Face AI models and Mermaid.js for diagram generation
        </footer>
      </div>
    </main>
  );
}
