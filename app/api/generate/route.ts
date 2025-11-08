import { NextResponse } from 'next/server';
import { generateContent } from '@/lib/ai';

export async function POST(req: Request) {
  const body = await req.json();
  const { topic, platform, tone, length, brand } = body || {};
  if (!topic || !platform || !tone || !length) {
    return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
  }
  const data = await generateContent({ topic, platform, tone, length, brand });
  return NextResponse.json(data);
}
