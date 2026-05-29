// POST /api/upload
// Accepts a multipart form with a file field named "file".
// Returns { messages, stats } JSON.

import { NextResponse } from 'next/server';
import { parseChatGPTZip } from '@/lib/parsers/chatgpt';
import { parseClaudeJson } from '@/lib/parsers/claude';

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

  const buffer = await file.arrayBuffer();
  const name = file.name.toLowerCase();

  try {
    let result;

    if (name.endsWith('.zip')) {
      result = await parseChatGPTZip(buffer);
    } else if (name.endsWith('.json')) {
      const text = new TextDecoder().decode(buffer);
      result = parseClaudeJson(text);
    } else {
      return NextResponse.json(
        { error: 'Unsupported file type. Upload a .zip (ChatGPT) or .json (Claude).' },
        { status: 400 },
      );
    }

    if (result.messages.length === 0) {
      return NextResponse.json(
        { error: 'No user messages found in the export.' },
        { status: 422 },
      );
    }

    return NextResponse.json(result);
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Parse failed';
    return NextResponse.json({ error: msg }, { status: 422 });
  }
}
