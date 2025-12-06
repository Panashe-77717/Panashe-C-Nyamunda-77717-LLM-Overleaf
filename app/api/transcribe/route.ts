import { NextRequest, NextResponse } from 'next/server';
import { transcribeAudio } from '@/lib/huggingface';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const audioFile = formData.get('audio') as File | null;

    if (!audioFile) {
      return NextResponse.json(
        { error: 'No audio file provided' },
        { status: 400 }
      );
    }

    const arrayBuffer = await audioFile.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const transcription = await transcribeAudio(buffer);

    return NextResponse.json({ 
      success: true, 
      text: transcription 
    });

  } catch (error) {
    console.error('Transcription error:', error);
    const message = error instanceof Error ? error.message : 'Transcription failed';
    return NextResponse.json(
      { error: message },
      { status: 500 }
    );
  }
}
