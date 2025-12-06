# AI Requirements Engineering Tool

## Overview
A Next.js 14+ application that transforms unstructured input (text, voice, DOCX files) into formal system requirements and UML diagrams using AI.

## Tech Stack
- **Framework:** Next.js 14 with App Router
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **AI/NLP:** Hugging Face Serverless Inference API
  - Text model: mistralai/Mistral-7B-Instruct-v0.2
  - Audio transcription: openai/whisper-large-v3
- **Diagrams:** Mermaid.js
- **File Parsing:** Mammoth (for .docx)

## Project Structure
```
├── app/
│   ├── api/
│   │   ├── process/route.ts    # Main LLM processing (analyze & diagram modes)
│   │   └── transcribe/route.ts # Audio transcription via Whisper
│   ├── globals.css             # Global styles with Tailwind
│   ├── layout.tsx              # Root layout
│   └── page.tsx                # Main application page
├── components/
│   ├── AnalysisDisplay.tsx     # Requirements display component
│   ├── AudioRecorder.tsx       # Voice recording component
│   ├── DiagramsDisplay.tsx     # Mermaid diagrams container
│   ├── FileUpload.tsx          # DOCX file upload with drag-drop
│   ├── LoadingState.tsx        # Loading indicators
│   ├── MermaidDiagram.tsx      # Individual diagram renderer
│   └── TextInput.tsx           # Text input component
├── lib/
│   ├── huggingface.ts          # Hugging Face API utilities
│   └── prompts.ts              # LLM prompt templates
├── types/
│   └── index.ts                # TypeScript type definitions
└── Configuration files (next.config.js, tailwind.config.js, etc.)
```

## Environment Variables
Required:
- `HUGGINGFACE_API_KEY` - Your Hugging Face API token

## Workflow
1. **Input Phase:** User provides text, uploads .docx, or records audio
2. **Analysis Phase:** LLM extracts requirements and identifies ambiguities
3. **Validation Phase:** User reviews and can refine requirements
4. **Generation Phase:** LLM generates Use Case, Activity, and Class diagrams

## Running the Application
```bash
npm run dev
```
The app runs on port 5000.
