const HF_ROUTER_URL = 'https://router.huggingface.co/v1';
const HF_INFERENCE_URL = 'https://router.huggingface.co/hf-inference/models';
const TEXT_MODEL = 'mistralai/Mistral-7B-Instruct-v0.2';
const WHISPER_MODEL = 'openai/whisper-large-v3';

export async function queryTextModel(prompt: string): Promise<string> {
  const apiKey = process.env.HUGGINGFACE_API_KEY;
  
  if (!apiKey) {
    throw new Error('HUGGINGFACE_API_KEY is not configured');
  }

  const response = await fetch(`${HF_ROUTER_URL}/chat/completions`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: TEXT_MODEL,
      messages: [
        {
          role: 'user',
          content: prompt
        }
      ],
      max_tokens: 2048,
      temperature: 0.3,
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Hugging Face API error: ${response.status} - ${error}`);
  }

  const result = await response.json();
  
  if (result.choices && result.choices[0]?.message?.content) {
    return result.choices[0].message.content;
  }
  
  throw new Error('Unexpected response format from Hugging Face API');
}

export async function transcribeAudio(audioBuffer: Buffer): Promise<string> {
  const apiKey = process.env.HUGGINGFACE_API_KEY;
  
  if (!apiKey) {
    throw new Error('HUGGINGFACE_API_KEY is not configured');
  }

  const uint8Array = new Uint8Array(audioBuffer);
  
  const response = await fetch(`${HF_INFERENCE_URL}/${WHISPER_MODEL}`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'audio/wav',
    },
    body: uint8Array,
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Whisper API error: ${response.status} - ${error}`);
  }

  const result = await response.json();
  
  if (result.text) {
    return result.text;
  }
  
  throw new Error('Unexpected response format from Whisper API');
}

export function extractJSON(text: string): string {
  const jsonMatch = text.match(/\{[\s\S]*\}/);
  if (jsonMatch) {
    return jsonMatch[0];
  }
  throw new Error('No valid JSON found in response');
}
