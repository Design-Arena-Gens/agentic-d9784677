"use client";

import { useEffect, useState } from 'react';

export default function SettingsPage() {
  const [brand, setBrand] = useState<any>({
    name: 'Bharat Life Care',
    tone: 'Caring, Professional, Trustworthy',
    pillars: ['Preventive Care', 'Diagnostics', 'Wellness'],
    disclaimer: 'Information provided is educational and not a substitute for professional medical advice.'
  });

  useEffect(() => {
    const raw = localStorage.getItem('blc-brand');
    if (raw) setBrand(JSON.parse(raw));
  }, []);

  function save() {
    localStorage.setItem('blc-brand', JSON.stringify(brand));
    alert('Saved');
  }

  return (
    <div className="card space-y-4">
      <h1 className="text-xl font-semibold">Brand Settings</h1>
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="label">Brand Name</label>
          <input className="input" value={brand.name} onChange={e=>setBrand({...brand, name: e.target.value})} />
        </div>
        <div>
          <label className="label">Tone</label>
          <input className="input" value={brand.tone} onChange={e=>setBrand({...brand, tone: e.target.value})} />
        </div>
        <div className="md:col-span-2">
          <label className="label">Content Pillars (comma-separated)</label>
          <input className="input" value={brand.pillars.join(', ')} onChange={e=>setBrand({...brand, pillars: e.target.value.split(',').map(s=>s.trim()).filter(Boolean)})} />
        </div>
        <div className="md:col-span-2">
          <label className="label">Medical Disclaimer</label>
          <textarea className="textarea h-24" value={brand.disclaimer} onChange={e=>setBrand({...brand, disclaimer: e.target.value})} />
        </div>
      </div>
      <div className="flex gap-2">
        <button className="btn" onClick={save}>Save</button>
      </div>
    </div>
  );
}
