export interface Requirement {
  id: string;
  type: 'functional' | 'non-functional';
  description: string;
  priority?: 'high' | 'medium' | 'low';
}

export interface Ambiguity {
  id: string;
  description: string;
  suggestion?: string;
}

export interface AnalysisResult {
  summary: string;
  functionalRequirements: Requirement[];
  nonFunctionalRequirements: Requirement[];
  ambiguities: Ambiguity[];
}

export interface DiagramResult {
  useCaseDiagram: string;
  activityDiagram: string;
  classDiagram: string;
}

export type WorkflowPhase = 'input' | 'analyzing' | 'validation' | 'generating' | 'complete';

export interface AppState {
  phase: WorkflowPhase;
  inputText: string;
  analysisResult: AnalysisResult | null;
  diagrams: DiagramResult | null;
  error: string | null;
  isLoading: boolean;
}
