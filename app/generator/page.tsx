"use client";

import { useEffect, useMemo, useState } from 'react';

export default function GeneratorPage() {
  const [topic, setTopic] = useState('Heart health tips for working professionals');
  const [platform, setPlatform] = useState<'Instagram'|'Facebook'|'X'|'LinkedIn'>('Instagram');
  const [tone, setTone] = useState('Caring');
  const [length, setLength] = useState<'Short'|'Medium'|'Long'>('Medium');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any | null>(null);
  const brand = useMemo(() => {
    if (typeof window === 'undefined') return {} as any;
    return JSON.parse(localStorage.getItem('blc-brand') || '{}');
  }, []);

  async function generate() {
    setLoading(true);
    setResult(null);
    const res = await fetch('/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ topic, platform, tone, length, brand }),
    });
    const data = await res.json();
    setResult(data);
    setLoading(false);
  }

  function saveToQueue(withDate = false) {
    const posts = JSON.parse(localStorage.getItem('blc-posts') || '[]');
    const payload = {
      id: crypto.randomUUID(),
      platform,
      topic,
      content: result?.post || '',
      hashtags: result?.hashtags || [],
      imagePrompt: result?.imagePrompt || '',
      scheduledAt: withDate ? new Date().toISOString() : null,
      createdAt: new Date().toISOString(),
    };
    posts.push(payload);
    localStorage.setItem('blc-posts', JSON.stringify(posts));
    alert('Saved to queue');
  }

  useEffect(() => {
    if (!brand || !brand.name) {
      const preset = {
        name: 'Bharat Life Care',
        tone: 'Caring, Professional, Trustworthy',
        pillars: ['Preventive Care', 'Diagnostics', 'Wellness'],
        disclaimer: 'Information provided is educational and not a substitute for professional medical advice.'
      };
      localStorage.setItem('blc-brand', JSON.stringify(preset));
    }
  }, []);

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="card space-y-4">
        <h1 className="text-xl font-semibold">AI Content Generator</h1>
        <div className="space-y-3">
          <div>
            <label className="label">Topic</label>
            <input className="input" value={topic} onChange={e=>setTopic(e.target.value)} placeholder="e.g., 5 hydration habits in summer" />
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="label">Platform</label>
              <select className="select" value={platform} onChange={e=>setPlatform(e.target.value as any)}>
                <option>Instagram</option>
                <option>Facebook</option>
                <option>X</option>
                <option>LinkedIn</option>
              </select>
            </div>
            <div>
              <label className="label">Tone</label>
              <select className="select" value={tone} onChange={e=>setTone(e.target.value)}>
                <option>Caring</option>
                <option>Professional</option>
                <option>Friendly</option>
                <option>Inspiring</option>
              </select>
            </div>
            <div>
              <label className="label">Length</label>
              <select className="select" value={length} onChange={e=>setLength(e.target.value as any)}>
                <option>Short</option>
                <option>Medium</option>
                <option>Long</option>
              </select>
            </div>
          </div>
          <button className="btn" onClick={generate} disabled={loading}>
            {loading ? 'Generating?' : 'Generate'}
          </button>
        </div>
      </div>

      <div className="card space-y-3">
        <h2 className="font-medium">Output</h2>
        {result ? (
          <div className="space-y-4">
            <div>
              <div className="label mb-1">Post</div>
              <textarea className="textarea h-40" readOnly value={result.post} />
            </div>
            <div className="text-sm text-gray-300">
              <span className="text-white">Hashtags:</span> {result.hashtags.map((h:string)=>`#${h}`).join(' ')}
            </div>
            <div className="text-sm text-gray-300">
              <span className="text-white">Suggested Image Prompt:</span> {result.imagePrompt}
            </div>
            <div className="flex gap-2">
              <button className="btn" onClick={()=>saveToQueue(false)}>Save to Queue</button>
              <button className="btn" onClick={()=>saveToQueue(true)}>Quick Schedule (Now)</button>
            </div>
          </div>
        ) : (
          <div className="text-sm text-gray-400">Use the generator to produce a tailored post.</div>
        )}
      </div>
    </div>
  );
}
