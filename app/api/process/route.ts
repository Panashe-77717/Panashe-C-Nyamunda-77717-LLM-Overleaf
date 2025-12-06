import { NextRequest, NextResponse } from 'next/server';
import { queryTextModel, extractJSON } from '@/lib/huggingface';
import { buildAnalysisPrompt, buildDiagramPrompt } from '@/lib/prompts';
import type { AnalysisResult, DiagramResult } from '@/types';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { mode, text, requirements } = body;

    if (!mode || (mode !== 'analyze' && mode !== 'diagram')) {
      return NextResponse.json(
        { error: 'Invalid mode. Use "analyze" or "diagram".' },
        { status: 400 }
      );
    }

    if (mode === 'analyze') {
      if (!text || typeof text !== 'string') {
        return NextResponse.json(
          { error: 'Text is required for analysis mode.' },
          { status: 400 }
        );
      }

      const prompt = buildAnalysisPrompt(text);
      const response = await queryTextModel(prompt);
      const jsonStr = extractJSON(response);
      const result: AnalysisResult = JSON.parse(jsonStr);

      if (!result.summary || !result.functionalRequirements || !result.nonFunctionalRequirements || !result.ambiguities) {
        throw new Error('Invalid analysis response structure');
      }

      return NextResponse.json({ success: true, data: result });
    }

    if (mode === 'diagram') {
      if (!requirements || typeof requirements !== 'string') {
        return NextResponse.json(
          { error: 'Requirements are required for diagram mode.' },
          { status: 400 }
        );
      }

      const prompt = buildDiagramPrompt(requirements);
      const response = await queryTextModel(prompt);
      const jsonStr = extractJSON(response);
      const result: DiagramResult = JSON.parse(jsonStr);

      if (!result.useCaseDiagram || !result.activityDiagram || !result.classDiagram) {
        throw new Error('Invalid diagram response structure');
      }

      return NextResponse.json({ success: true, data: result });
    }

  } catch (error) {
    console.error('Process API error:', error);
    const message = error instanceof Error ? error.message : 'An unexpected error occurred';
    return NextResponse.json(
      { error: message },
      { status: 500 }
    );
  }
}
