// POST /api/upload
// Accepts a multipart form with a file field named "file" (ChatGPT export ZIP).
// Parses it, samples server-side, and returns ONLY the sample + corpus stats so
// the client never holds (or re-uploads) the full corpus.

import { NextResponse } from 'next/server';
import { parseChatGPTZip } from '@/lib/parsers/chatgpt';
import { selectSample } from '@/lib/sample';

export const runtime = 'nodejs';
export const maxDuration = 30;

export async function POST(req: Request) {
  let formData: FormData;
  try {
    formData = await req.formData();
  } catch {
    return NextResponse.json({ error: 'Invalid form data' }, { status: 400 });
  }

  const file = formData.get('file') as File | null;
  if (!file) {
    return NextResponse.json({ error: 'No file uploaded' }, { status: 400 });
  }

  const name = file.name.toLowerCase();
  if (!name.endsWith('.zip')) {
    return NextResponse.json(
      { error: 'Upload your ChatGPT export — the .zip file from Settings → Data Controls → Export.' },
      { status: 400 },
    );
  }

  try {
    const buffer = await file.arrayBuffer();
    const { messages, stats } = await parseChatGPTZip(buffer);

    if (messages.length === 0) {
      return NextResponse.json(
        { error: 'No user messages found. Make sure this is a ChatGPT export ZIP.' },
        { status: 422 },
      );
    }

    // Sample down to what the model will actually read. Client only ever sees this.
    const sample = selectSample(messages);

    return NextResponse.json({ messages: sample, stats });
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Parse failed';
    return NextResponse.json({ error: msg }, { status: 422 });
  }
}
